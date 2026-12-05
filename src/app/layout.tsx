import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Gardenias · Boutique Villas & Stays, Amritsar",
  description:
    "Private villas and short stays in a quiet corner of Amritsar, ten minutes from the Golden Temple.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
