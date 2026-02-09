import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import type { FunnelNodeData } from "./funnelTypes";
import "reactflow/dist/style.css";
import { AppHeader } from "./components/AppHeader";
import { JsonDialog } from "./components/JsonDialog";
import { useFunnelState } from "./useFunnelState";
import { FunnelNode } from "./components/FunnelNode";
import { FunnelPalette } from "./components/FunnelPalette";

const nodeTypes = {
  funnelNode: FunnelNode,
};

export const FunnelBuilder = () => {
  const {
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
  } = useFunnelState();

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <AppHeader
        onExportClick={handleExportClick}
        onOpenImport={openImportDialog}
      />

      <div className="mx-auto flex w-full flex-1 gap-4 px-4 py-3 pb-4">
        <FunnelPalette />

        <section
          ref={reactFlowWrapperRef}
          className="relative flex min-h-105 flex-1 rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-slate-950/40"
          aria-label="Funnel canvas"
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.3 }}
            panOnScroll
            panOnDrag
            zoomOnScroll
            zoomOnPinch
            minZoom={0.3}
            maxZoom={1.6}
            onDrop={onDrop}
            onDragOver={onDragOver}
            snapToGrid
            snapGrid={[16, 16]}
          >
            <Background gap={24} color="#1f2937" size={1} />
            <MiniMap
              className="bg-slate-900/90! border! border-slate-800!"
              nodeColor={(node) => {
                const kind = (node.data as FunnelNodeData | undefined)?.kind;
                switch (kind) {
                  case "sales":
                    return "#34d399";
                  case "order":
                    return "#38bdf8";
                  case "upsell":
                    return "#fbbf24";
                  case "downsell":
                    return "#fb7185";
                  case "thankYou":
                    return "#818cf8";
                  default:
                    return "#64748b";
                }
              }}
            />
            <Controls className="bg-slate-900/90! border! border-slate-800!" />
          </ReactFlow>

          {transientMessage ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-4">
              <div className="pointer-events-auto max-w-md rounded-lg bg-slate-900/95 px-3 py-2 text-xs text-slate-50 shadow-lg shadow-slate-950/50 ring-1 ring-rose-500/70">
                {transientMessage}
              </div>
            </div>
          ) : null}
        </section>
      </div>

      <JsonDialog
        isExportOpen={exportOpen}
        isImportOpen={importOpen}
        exportText={exportText}
        importText={importText}
        onClose={closeDialogs}
        onChangeImportText={setImportText}
        onCopyExport={() => {
          if (!navigator.clipboard) return;
          navigator.clipboard.writeText(exportText).catch(() => {});
        }}
        onApplyImport={handleImportApply}
      />
    </div>
  );
};
