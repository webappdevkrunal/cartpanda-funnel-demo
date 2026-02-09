import type { AppHeaderProps } from "../funnelTypes";

export const AppHeader = ({ onExportClick, onOpenImport }: AppHeaderProps) => (
  <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
    <div className="mx-auto flex items-center justify-between gap-4 px-4 py-3">
      <div>
        <h1 className="text-base font-semibold text-slate-50 sm:text-lg">
          Cartpanda Upsell Funnel Builder
        </h1>
        <p className="mt-0.5 text-xs text-slate-400 sm:text-[13px]">
          Drag pages onto the canvas, connect them with arrows, and validate
          your upsell flow.
        </p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onExportClick}
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-50 shadow-sm hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Export JSON
        </button>
        <button
          type="button"
          onClick={onOpenImport}
          className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-emerald-950 shadow-sm hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Import JSON
        </button>
      </div>
    </div>
  </header>
);
