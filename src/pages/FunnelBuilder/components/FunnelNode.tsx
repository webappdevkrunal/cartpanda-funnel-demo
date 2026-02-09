import { Handle, Position } from "reactflow";
import {
  FRIENDLY_NODE_LABELS,
  type FunnelNodeKind,
  type FunnelNodeProps,
} from "../funnelTypes";

const colorByKind: Record<FunnelNodeKind, string> = {
  sales: "from-emerald-500 to-emerald-600",
  order: "from-sky-500 to-sky-600",
  upsell: "from-amber-500 to-amber-600",
  downsell: "from-rose-500 to-rose-600",
  thankYou: "from-indigo-500 to-indigo-600",
};

export const FunnelNode = ({ data }: FunnelNodeProps) => (
  <div
    className="relative rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 shadow-lg shadow-slate-950/40 text-left"
    role="group"
    aria-label={`${FRIENDLY_NODE_LABELS[data.kind]} node`}
  >
    <Handle
      type="target"
      position={Position.Left}
      className="w-3! h-3! bg-slate-400!"
    />
    <Handle
      type="source"
      position={Position.Right}
      className="w-3! h-3! bg-slate-400!"
    />

    <div className="flex items-start gap-3">
      <div
        className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br ${colorByKind[data.kind]} text-xs font-semibold text-white shadow-md shadow-black/40`}
        aria-hidden="true"
      >
        {FRIENDLY_NODE_LABELS[data.kind]
          .split(" ")
          .map((word) => word[0])
          .join("")}
      </div>
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {FRIENDLY_NODE_LABELS[data.kind]}
        </p>
        <p className="text-sm font-medium text-slate-50">{data.label}</p>
        <p className="mt-1 inline-flex rounded-full bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-slate-700/70">
          Primary action:{" "}
          <span className="ml-1 truncate font-semibold text-slate-50">
            {data.primaryActionLabel}
          </span>
        </p>
      </div>
    </div>
  </div>
);
