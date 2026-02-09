import type { JsonDialogProps } from "../funnelTypes";

export const JsonDialog = ({
  isExportOpen,
  isImportOpen,
  exportText,
  importText,
  onClose,
  onChangeImportText,
  onCopyExport,
  onApplyImport,
}: JsonDialogProps) => {
  if (!isExportOpen && !isImportOpen) return null;

  const isExport = isExportOpen;

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 shadow-2xl shadow-black/60">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-50">
            {isExport ? "Export funnel JSON" : "Import funnel JSON"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-xs text-slate-300 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            aria-label="Close JSON dialog"
          >
            ×
          </button>
        </div>
        <p className="mb-2 text-xs text-slate-400">
          {isExport
            ? "Copy this JSON and store it anywhere. You can import it back later."
            : "Paste a previously exported JSON representation of your funnel and click Import."}
        </p>
        <textarea
          className="mt-1 h-56 w-full resize-none rounded-md border border-slate-800 bg-slate-900/80 p-2 text-xs font-mono text-slate-100 shadow-inner shadow-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          value={isExport ? exportText : importText}
          readOnly={isExport}
          onChange={(event) =>
            !isExport && onChangeImportText(event.target.value)
          }
          spellCheck={false}
        />
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-[11px] text-slate-500">
            Structure:
            <code className="font-mono text-slate-300">
              {"{ nodes, edges }"}
            </code>
          </p>
          {isExport ? (
            <button
              type="button"
              onClick={onCopyExport}
              className="inline-flex items-center justify-center rounded-lg bg-slate-800 px-3 py-1.5 text-[11px] font-medium text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Copy to clipboard
            </button>
          ) : (
            <button
              type="button"
              onClick={onApplyImport}
              className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-emerald-950 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Import
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
