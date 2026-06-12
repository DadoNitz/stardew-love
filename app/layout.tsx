import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nossa Fazenda — Feliz Dia dos Namorados ♥",
  description: "Uma aventura de amor que nunca vai acabar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
