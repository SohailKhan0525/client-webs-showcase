import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "zaheer-websites.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(`https://${site}`),
  title: "Zaheer — Web Designer & Developer",
  description:
    "Explore three live websites by Mohd Zaheer Uddin, compare project prices, and start a conversation on LinkedIn.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
