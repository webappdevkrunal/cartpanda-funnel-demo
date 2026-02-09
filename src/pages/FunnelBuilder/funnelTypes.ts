import type { Edge, Node } from "reactflow";

export type FunnelNodeKind =
  | "sales"
  | "order"
  | "upsell"
  | "downsell"
  | "thankYou";

export interface FunnelNodeData {
  label: string;
  kind: FunnelNodeKind;
  primaryActionLabel: string;
}

export interface FunnelExportShape {
  nodes: unknown;
  edges: unknown;
}

export interface AppHeaderProps {
  onExportClick: () => void;
  onOpenImport: () => void;
}

export interface FunnelNodeProps {
  data: FunnelNodeData;
}

export interface JsonDialogProps {
  isExportOpen: boolean;
  isImportOpen: boolean;
  exportText: string;
  importText: string;
  onClose: () => void;
  onChangeImportText: (value: string) => void;
  onCopyExport: () => void;
  onApplyImport: () => void;
}

export interface PersistedFunnelState {
  nodes: Node[];
  edges: Edge[];
}

export const FRIENDLY_NODE_LABELS: Record<FunnelNodeKind, string> = {
  sales: "Sales Page",
  order: "Order Page",
  upsell: "Upsell",
  downsell: "Downsell",
  thankYou: "Thank You",
};

