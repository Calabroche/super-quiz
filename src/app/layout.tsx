import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Super Quiz",
  description: "Le quiz qui rend la culture générale addictive.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
