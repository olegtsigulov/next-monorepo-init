import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Performo",
  description: "High-performance productivity platform",
};

/**
 * Root layout for all routes.
 */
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
