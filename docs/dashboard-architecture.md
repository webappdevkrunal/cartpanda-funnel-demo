# Modern Dashboard Architecture — Cartpanda

## Overview

If I were joining Cartpanda to build a modern admin dashboard (funnels, orders, customers, subscriptions, analytics, disputes, settings, permissions), my focus would be on two things:

1. Making it easy for engineers to ship safely and consistently
2. Avoiding architectural decisions that force a rewrite 12–18 months later

Admin dashboards tend to grow quickly and accumulate complexity. So I'd prioritize clear boundaries, shared UI patterns, and predictable data handling from day one — without over-engineering.

---

## 1. Architecture

### Feature-Based Structure

I would organize the codebase by domain (feature modules), not by file type.

Instead of:

```
components/
hooks/
pages/
utils/
```

I prefer something like:

```
src/
 ├── app/                 # routing, providers, layouts
 ├── shared/              # reusable UI + utilities
 ├── features/
 │    ├── funnels/
 │    ├── orders/
 │    ├── customers/
 │    ├── subscriptions/
 │    ├── analytics/
 │    ├── disputes/
 │    ├── settings/
```

Each feature owns:

- Its routes
- Its API queries and mutations
- Its UI components
- Its types
- Its tests

This makes it possible for multiple engineers to work in parallel without stepping on each other's code.

Features should not directly depend on each other. Shared logic lives in `shared/`, which acts as the stable foundation.

### Routing

I'd use route-based code splitting (for example, with Next.js App Router or React Router).

Each domain has its own entry points:

- `/funnels`
- `/funnels/:id`
- `/orders`
- `/orders/:id`

Heavier areas like analytics would be lazy-loaded to avoid increasing the initial bundle size.

This keeps the dashboard fast even as more features are added.

---

## 2. Design System

Consistency is critical in an admin dashboard. Inconsistent buttons, spacing, and behavior create long-term friction.

### Build vs Buy

I would build a small internal design system on top of accessible primitives (e.g., Radix UI or Headless UI). The goal isn't to build a huge component library — just a reliable foundation:

- Button
- Input
- Select
- Modal
- Table
- Badge
- Toast
- Layout primitives

Styling can be done with Tailwind or CSS variables, but everything should use centralized design tokens.

### Design Tokens

I'd define tokens for:

- Colors
- Typography scale
- Spacing system
- Border radius
- Elevation
- Breakpoints

These tokens become the single source of truth. No random spacing values or one-off color codes.

### Preventing UI Drift

To avoid visual inconsistency over time:

- All features must use shared UI components.
- No ad-hoc custom button styling inside features.
- Changes to design tokens require review.

I would document components in Storybook to make usage clear and reduce guesswork for new engineers.

---

## 3. Data Fetching & State Management

A dashboard like this deals with a lot of server state. It's important to separate server state from UI state.

### Server State

I would use TanStack Query for:

- Fetching
- Caching
- Background refetching
- Optimistic updates
- Mutation handling

This avoids writing repetitive loading and caching logic manually and keeps behavior consistent across features.

### UI State

For UI-only state (modals, filters, sidebar visibility), I'd use:

- Local React state when possible
- A lightweight store like Zustand if shared across components

I would avoid mixing server and UI state in the same store.

### Runtime Validation

To avoid silent failures if backend contracts change, I'd use Zod to validate API responses at runtime. This adds a safety layer without adding too much complexity.

### Tables (Filters, Sorting, Pagination)

Tables are usually the core of dashboards.

I'd build a reusable table abstraction that supports:

- Server-driven pagination
- Sorting
- Filters synced with URL query parameters
- Debounced search
- Consistent loading, empty, and error states

This ensures orders, customers, and subscriptions all behave predictably.

---

## 4. Performance

Performance problems in dashboards often appear gradually.

### Code Splitting

- Route-level code splitting
- Lazy-load analytics charts and heavy libraries

### Virtualization

For large datasets (orders, customers), I'd use virtualization to render only visible rows.

### Avoiding Unnecessary Re-renders

- Stable props
- Memoization where necessary
- Avoid large global state updates

### Measuring Performance

If someone says "the dashboard feels slow," I want data.

I would:

- Track Web Vitals
- Monitor API latency
- Add performance marks around heavy pages
- Use an error monitoring tool like Sentry

Performance should be measurable, not subjective.

---

## 5. Developer Experience & Scaling to a Team

As more engineers join, consistency matters more than clever code.

### Enforced Conventions

- Strict TypeScript
- ESLint + Prettier
- Import boundary rules (features can't depend on each other directly)
- Clear naming conventions

### Documentation

I would maintain:

- An architecture guide in `/docs`
- A feature module template
- A PR checklist

Example PR checklist:

- Are loading and error states handled?
- Are accessibility concerns addressed?
- Are shared components used?
- Are types properly defined?

This reduces review friction and prevents one-off implementations.

---

## 6. Testing Strategy

Testing should focus on critical flows, not trivial UI snapshots.

### Unit Tests

- Utility functions
- Validation logic
- Custom hooks

### Integration Tests

- Feature flows (create funnel, refund order, update subscription)

### End-to-End Tests

- Critical revenue paths
- Permission handling
- High-risk admin actions

The goal is confidence in core flows, not 100% coverage.

---

## 7. Release & Quality Strategy

### Feature Flags

I would use feature flags for:

- Large UI changes
- Experimental features
- Gradual rollouts

This allows safe iteration without blocking the entire team.

### Monitoring

- Error monitoring (e.g., Sentry)
- Logging critical admin actions
- Performance dashboards

This supports a "ship fast but safe" mindset.

### Pragmatic Tradeoffs

I would intentionally avoid:

- Over-abstracting too early
- Building micro-frontends prematurely
- Creating a complex state architecture before it's needed


