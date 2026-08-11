import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sasidu Rashmika | System Engineer & DevOps",
  description:
    "Portfolio of Sasidu Rashmika — System Engineer, DevOps and Cybersecurity professional.",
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