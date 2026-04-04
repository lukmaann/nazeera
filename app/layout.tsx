import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Nazeera",
  description: "A romantic mobile-friendly storytelling website made with love.",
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
