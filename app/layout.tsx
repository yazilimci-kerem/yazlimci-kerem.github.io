import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/components/LangContext";

export const metadata: Metadata = {
  title: "Kerem Demir — Developer / Yazılımcı",
  description: "Kerem Demir personal portfolio. 12-year-old developer from Istanbul. Projects, blog and contact.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
