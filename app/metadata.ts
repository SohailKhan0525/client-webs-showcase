import type { Metadata } from "next";

export function sharePage(
  slug: "home" | "daybreak" | "meridian" | "phase",
  title: string,
  description: string,
  alt: string,
): Metadata {
  const url = slug === "home" ? "/" : "/" + slug;
  const image = { url: "/social/" + slug + ".png?v=5", width: 1200, height: 630, alt };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Mohd Zaheer Uddin — Web Design & Development",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
