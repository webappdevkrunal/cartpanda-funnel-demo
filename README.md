## Cartpanda – Upsell Funnel Builder (Front-end Practical)

## How to run locally

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install & start

```bash
npm install
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

--------------------

## Main architecture decisions

### Tech stack

- **React + TypeScript + Vite**: simple, fast dev workflow with type safety.
- **React Flow**: handles canvas, nodes, edges, pan/zoom, minimap, and snapping.
- **Tailwind CSS v4**: utility-first styling for fast iteration and consistent spacing/typography.

### Folder structure

- `src/App.tsx`
  - Wraps the app with `ReactFlowProvider` and renders the funnel builder page.
- `src/pages/FunnelBuilder/`
  - `index.tsx`: page-level `FunnelBuilder` component that wires React Flow to the hook and UI.
  - `useFunnelState.ts`: all funnel **state + behavior**:
    - Node/edge state via `useNodesState` / `useEdgesState`.
    - Drag/drop handling from the palette.
    - Connection rules (Thank You, Sales → Order).
    - Persistence via `localStorage`.
    - Export/import JSON logic.
  - `funnelTypes.ts`: **shared types + labels** for this feature:
    - `FunnelNodeKind`, `FunnelNodeData`, `FunnelExportShape`, `FRIENDLY_NODE_LABELS`.
    - UI props types for feature components.
  - `constants.ts`: static config such as `PALETTE` (palette definitions).
  - `components/`
    - `AppHeader.tsx`: top bar with title + Export/Import buttons.
    - `FunnelPalette.tsx`: left sidebar with draggable node types.
    - `FunnelNode.tsx`: custom node renderer (labels, icon, primary button label).
    - `JsonDialog.tsx`: modal for export/import JSON.

This is a **feature-folder** approach: everything for the funnel builder (types, state, components, constants) lives under `pages/FunnelBuilder`


## Core features and requirements

### Node types & palette

- Node templates:
  - Sales Page
  - Order Page
  - Upsell
  - Downsell
  - Thank You
- Palette on the left:
  - Each type is draggable; dropping into the canvas creates a new node.
  - Upsell/Downsell labels auto-increment: `Upsell 1`, `Upsell 2`, etc.

### Connections & rules

- Visual connections with arrows (smoothstep edges + `MarkerType.ArrowClosed`).
- **Thank You**:
  - No outgoing edges allowed; attempts are blocked and a toast explains why.
- **Sales Page**:
  - Must have at most one outgoing edge.
  - That edge must point to an **Order Page**.
  - Invalid connections (multiple edges or wrong target) are blocked and a toast explains why.

### Persistence & JSON import/export

- On every change to nodes/edges, `useFunnelState` saves `{ nodes, edges }` to `localStorage` under a fixed key.
- On load, it tries to restore from `localStorage`; if no valid state exists, it falls back to:
  - Sales → Order → Upsell 1 → Thank You.
- **Export JSON**:
  - Header button opens a modal showing pretty-printed `{ nodes, edges }`.
  - “Copy to clipboard” button for convenience.
- **Import JSON**:
  - Header button opens the same modal in “import” mode.
  - Paste `{ nodes, edges }` JSON; invalid structure shows a toast error and leaves the current graph unchanged.

--------------------

## Tradeoffs & future improvements

- **Single feature hook**:
  - `useFunnelState` currently owns canvas state, persistence, validation, and export/import logic.
  - For a larger app, this could be split into smaller hooks (e.g. `useFunnelPersistence`, `useFunnelValidation`) to further separate concerns.
- **Tailwind in components**:
  - Tailwind classes are applied directly for speed.
  - With more time, I’d extract shared layout primitives and design tokens for spacing, radius, and typography.


