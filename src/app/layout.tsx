import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASCSS Alumni — Ajaokuta Staff Comprehensive Secondary School",
  description:
    "The official alumni network of Ajaokuta Staff Comprehensive Secondary School, Kogi State, Nigeria",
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
