import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bayane Miguel Singcol — Développeur IA & Automatisation",
  description:
    "Développeur Python expert en automatisation intelligente. Agents IA, LLMs, web scraping, pipelines de données. Freelance remote.",
  keywords: ["IA", "LangChain", "OpenAI", "Claude", "Python", "Automatisation", "Freelance", "Agents"],
  authors: [{ name: "Bayane Miguel Singcol" }],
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
