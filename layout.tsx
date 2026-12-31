import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMH TWEET",
  description: "Connect. Share. Express. Inspire.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
