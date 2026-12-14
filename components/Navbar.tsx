"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LangContext";

const NAV = {
  tr: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/hakkimda", label: "Hakkımda" },
    { href: "/projeler", label: "Projeler" },
    { href: "/blog", label: "Blog" },
    { href: "/iletisim", label: "İletişim" },
  ],
  en: [
    { href: "/", label: "Home" },
    { href: "/hakkimda", label: "About" },
    { href: "/projeler", label: "Projects" },
    { href: "/blog", label: "Blog" },
    { href: "/iletisim", label: "Contact" },
  ],
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, toggle } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(245,240,235,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(107,127,94,0.12)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none" }}>
        <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={36} height={36} style={{ borderRadius: 8 }} unoptimized />
        <span style={{ fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "#6B7F5E", letterSpacing: "0.05em" }}>KD</span>
      </Link>

      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {NAV[lang].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              color: pathname === link.href ? "#6B7F5E" : "#7A7A7A",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontFamily: "sans-serif",
              fontWeight: pathname === link.href ? 600 : 400,
              letterSpacing: "0.03em",
              borderBottom: pathname === link.href ? "2px solid #6B7F5E" : "2px solid transparent",
              paddingBottom: "2px",
              transition: "all 0.2s",
            }}
          >
            {link.label}
          </Link>
        ))}

        {/* Language toggle */}
        <button
          onClick={toggle}
          style={{
            background: "rgba(107,127,94,0.1)",
            border: "1.5px solid rgba(107,127,94,0.25)",
            borderRadius: 20,
            padding: "0.3rem 0.75rem",
            fontFamily: "sans-serif",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "#6B7F5E",
            cursor: "pointer",
            letterSpacing: "0.08em",
          }}
        >
          {lang === "tr" ? "EN" : "TR"}
        </button>
      </div>
    </nav>
  );
}
