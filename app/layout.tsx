import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kerem Demir — Yazılımcı",
  description: "Kerem Demir'in kişisel portföy sitesi. Projeler, blog yazıları ve daha fazlası.",
  keywords: ["Kerem Demir", "yazılımcı", "web geliştirme", "portföy"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
