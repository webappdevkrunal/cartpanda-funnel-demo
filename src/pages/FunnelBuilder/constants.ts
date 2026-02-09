import type { FunnelNodeKind } from "./funnelTypes";

export const PALETTE: Array<{
  kind: FunnelNodeKind;
  title: string;
  description: string;
  primaryActionLabel: string;
}> = [
  {
    kind: "sales",
    title: "Sales Page",
    description: "Entry point of the funnel.",
    primaryActionLabel: "Go to checkout",
  },
  {
    kind: "order",
    title: "Order Page",
    description: "Collect payment details.",
    primaryActionLabel: "Complete order",
  },
  {
    kind: "upsell",
    title: "Upsell",
    description: "Offer an additional product.",
    primaryActionLabel: "Add to order",
  },
  {
    kind: "downsell",
    title: "Downsell",
    description: "Fallback offer after a decline.",
    primaryActionLabel: "Claim offer",
  },
  {
    kind: "thankYou",
    title: "Thank You",
    description: "Final confirmation page.",
    primaryActionLabel: "Back to store",
  },
];

