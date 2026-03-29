import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Nazeera",
  description: "A sweet apology website for Nazeera.",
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
