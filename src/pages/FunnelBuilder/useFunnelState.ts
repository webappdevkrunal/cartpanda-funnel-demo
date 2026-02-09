import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MarkerType,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "reactflow";
import type { Connection, Edge, Node } from "reactflow";
import { FRIENDLY_NODE_LABELS } from "./funnelTypes";
import type { FunnelNodeData, FunnelNodeKind } from "./funnelTypes";
import { PALETTE } from "./constants";

const STORAGE_KEY = "cartpanda-funnel-state-v1";

const loadFunnelState = (): { nodes: Node[]; edges: Edge[] } | null => {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as { nodes: Node[]; edges: Edge[] };

    if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) {
      return null;
    }

    const nodes = parsed.nodes.map((node) => ({
      type: "funnelNode",
      ...node,
    }));

    return { nodes, edges: parsed.edges };
  } catch {
    return null;
  }
};

const saveFunnelState = (nodes: Node[], edges: Edge[]) => {
  if (typeof window === "undefined") return;

  try {
    const payload = { nodes, edges };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {}
};

const parseImportedFunnel = (
  jsonText: string,
): { nodes: Node[]; edges: Edge[] } | null => {
  try {
    const parsed = JSON.parse(jsonText) as { nodes?: unknown; edges?: unknown };

    if (
      !parsed ||
      !Array.isArray(parsed.nodes) ||
      !Array.isArray(parsed.edges)
    ) {
      return null;
    }

    const nodes = parsed.nodes.map((node) => ({
      type: "funnelNode",
      ...node,
    }));

    return { nodes, edges: parsed.edges as Edge[] };
  } catch {
    return null;
  }
};

const createNodeId = (kind: FunnelNodeKind, index: number) =>
  `${kind}-${index}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const nextIndexForKind = (
  kind: FunnelNodeKind,
  nodes: Node<FunnelNodeData>[],
) => {
  const count = nodes.filter((n) => n.data.kind === kind).length;
  return count + 1;
};

const buildInitialNodesAndEdges = (): {
  nodes: Node<FunnelNodeData>[];
  edges: Edge[];
} => {
  const salesId = createNodeId("sales", 1);
  const orderId = createNodeId("order", 1);
  const upsellId = createNodeId("upsell", 1);
  const thankYouId = createNodeId("thankYou", 1);

  const nodes: Node<FunnelNodeData>[] = [
    {
      id: salesId,
      type: "funnelNode",
      position: { x: 0, y: 0 },
      data: {
        kind: "sales",
        label: FRIENDLY_NODE_LABELS.sales,
        primaryActionLabel: "Go to checkout",
      },
    },
    {
      id: orderId,
      type: "funnelNode",
      position: { x: 260, y: 0 },
      data: {
        kind: "order",
        label: FRIENDLY_NODE_LABELS.order,
        primaryActionLabel: "Complete order",
      },
    },
    {
      id: upsellId,
      type: "funnelNode",
      position: { x: 520, y: 0 },
      data: {
        kind: "upsell",
        label: "Upsell 1",
        primaryActionLabel: "Add to order",
      },
    },
    {
      id: thankYouId,
      type: "funnelNode",
      position: { x: 780, y: 0 },
      data: {
        kind: "thankYou",
        label: FRIENDLY_NODE_LABELS.thankYou,
        primaryActionLabel: "Back to store",
      },
    },
  ];

  const edges: Edge[] = [
    {
      id: "e-sales-order",
      source: salesId,
      target: orderId,
      type: "smoothstep",
      markerEnd: {
        type: MarkerType.ArrowClosed,
      },
    },
    {
      id: "e-order-upsell",
      source: orderId,
      target: upsellId,
      type: "smoothstep",
      markerEnd: {
        type: MarkerType.ArrowClosed,
      },
    },
    {
      id: "e-upsell-thankyou",
      source: upsellId,
      target: thankYouId,
      type: "smoothstep",
      markerEnd: {
        type: MarkerType.ArrowClosed,
      },
    },
  ];

  return { nodes, edges };
};

export const useFunnelState = () => {
  const reactFlowWrapperRef = useRef<HTMLDivElement | null>(null);
  const { project } = useReactFlow();

  const initial = useMemo(
    () => loadFunnelState() ?? buildInitialNodesAndEdges(),
    [],
  );

  const [nodes, setNodes, onNodesChange] = useNodesState<FunnelNodeData>(
    initial.nodes,
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(initial.edges);

  const [exportOpen, setExportOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportText, setExportText] = useState("");
  const [importText, setImportText] = useState("");
  const [transientMessage, setTransientMessage] = useState<string | null>(null);

  useEffect(() => {
    saveFunnelState(nodes, edges);
  }, [nodes, edges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;

      const sourceNode = nodes.find((n) => n.id === connection.source);
      if (!sourceNode) return;

      if (sourceNode.data.kind === "thankYou") {
        setTransientMessage(
          "Thank You pages cannot have outgoing connections.",
        );
        return;
      }

      if (sourceNode.data.kind === "sales") {
        const existingOutgoing = edges.filter(
          (edge) => edge.source === sourceNode.id,
        );

        if (existingOutgoing.length > 0) {
          setTransientMessage(
            "Sales Page can only have one outgoing connection to an Order Page.",
          );
          return;
        }

        const targetNode = nodes.find((node) => node.id === connection.target);
        if (!targetNode || targetNode.data.kind !== "order") {
          setTransientMessage(
            "Sales Page must connect to an Order Page as the next step.",
          );
          return;
        }
      }

      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: "smoothstep",
            markerEnd: { type: MarkerType.ArrowClosed },
          },
          eds,
        ),
      );
    },
    [nodes, edges, setEdges],
  );

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const kind = event.dataTransfer.getData("application/reactflow") as
        | FunnelNodeKind
        | "";
      if (!kind) return;

      const bounds = reactFlowWrapperRef.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const index = nextIndexForKind(kind, nodes);
      const labelBase = FRIENDLY_NODE_LABELS[kind];
      const label =
        kind === "upsell" || kind === "downsell"
          ? `${labelBase} ${index}`
          : labelBase;

      const newNode: Node<FunnelNodeData> = {
        id: createNodeId(kind, index),
        type: "funnelNode",
        position,
        data: {
          kind,
          label,
          primaryActionLabel:
            PALETTE.find((p) => p.kind === kind)?.primaryActionLabel ??
            "Continue",
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [nodes, project, setNodes],
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const handleExportClick = useCallback(() => {
    const payload = {
      nodes,
      edges,
    };
    setExportText(JSON.stringify(payload, null, 2));
    setExportOpen(true);
  }, [nodes, edges]);

  const handleImportApply = useCallback(() => {
    const parsed = parseImportedFunnel(importText);
    if (!parsed) {
      setTransientMessage(
        "Could not import JSON. Please check the structure and try again.",
      );
      return;
    }

    setNodes(parsed.nodes as Node<FunnelNodeData>[]);
    setEdges(parsed.edges);
    setImportOpen(false);
    setImportText("");
  }, [importText, setEdges, setNodes]);

  const closeDialogs = useCallback(() => {
    setExportOpen(false);
    setImportOpen(false);
  }, []);

  const openImportDialog = useCallback(() => {
    setImportOpen(true);
  }, []);

  useEffect(() => {
    if (!transientMessage) return;
    const timeout = window.setTimeout(() => setTransientMessage(null), 3500);
    return () => window.clearTimeout(timeout);
  }, [transientMessage]);

  return {
    reactFlowWrapperRef,
    nodes,
    edges,
    exportOpen,
    importOpen,
    exportText,
    importText,
    transientMessage,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDrop,
    onDragOver,
    openImportDialog,
    closeDialogs,
    handleExportClick,
    handleImportApply,
    setImportText,
  };
};
