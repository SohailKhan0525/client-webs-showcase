export const projects = [
  {
    slug: "daybreak",
    name: "Daybreak",
    kind: "Coffee shop",
    tier: "Simple",
    price: "₹999",
    scope: "A single page for a local shop, freelancer or new business.",
    includes: ["Up to four sections", "You supply text and photos", "Services and contact link"],
    idea: "a one-page site",
    action: "Build your café order",
  },
  {
    slug: "meridian",
    name: "Méridien",
    kind: "Luxury watches",
    tier: "Premium",
    price: "₹3,999",
    scope: "A brand website to showcase your services or products.",
    includes: ["Up to three pages", "Custom layouts and artwork", "An animated product gallery"],
    idea: "a brand website",
    action: "Compare two watch finishes",
  },
  {
    slug: "phase",
    name: "Phase",
    kind: "Interactive audio",
    tier: "Immersive",
    price: "₹9,999",
    scope: "An interactive site that lets visitors try your product.",
    includes: ["Up to three pages", "A custom motion sequence", "One agreed interactive feature"],
    idea: "an interactive website",
    action: "Make a loop and download your track",
  },
] as const;

export const mini = {
  slug: "mini",
  tier: "Mini",
  price: "₹499",
  idea: "a mini site",
} as const;

export const packages = [mini, ...projects] as const;
