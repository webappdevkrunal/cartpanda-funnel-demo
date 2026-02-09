import { PALETTE } from "../constants";

export function FunnelPalette() {
  return (
    <aside
      className="hidden w-60 shrink-0 flex-col rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-sm text-slate-200 shadow-lg shadow-slate-950/40 sm:flex"
      aria-label="Node palette"
    >
      <div className="mb-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Palette
        </h2>
        <p className="mt-1 text-[11px] text-slate-400">
          Drag a page type into the canvas to create a node.
        </p>
      </div>
      <div className="mt-1 space-y-2">
        {PALETTE.map((item) => (
          <button
            key={item.kind}
            type="button"
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData("application/reactflow", item.kind);
              event.dataTransfer.effectAllowed = "move";
            }}
            className="w-full rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-left text-xs hover:border-emerald-400/80 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {item.title}
            </p>
            <p className="mt-1 text-[11px] text-slate-300">
              {item.description}
            </p>
          </button>
        ))}
      </div>
    </aside>
  );
}
