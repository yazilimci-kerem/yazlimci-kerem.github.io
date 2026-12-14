import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kerem Demir — Yazılımcı",
  description: "Kerem Demir'in kişisel portföy sitesi. 12 yaşında yazılımcı, projeler ve blog.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
