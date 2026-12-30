import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOOR AI",
  description: "Personal AI Intelligence Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta">
      <body>{children}</body>
    </html>
  );
}