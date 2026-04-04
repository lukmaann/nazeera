import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Folded Paper Card",
  description: "A mobile-friendly 3D folded paper card built with Three.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
