"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LangContext";
import { X, Menu } from "lucide-react";

const NAV = {
  tr: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/hakkimda", label: "Hakkımda" },
    { href: "/projeler", label: "Projeler" },
    { href: "/yazilim-dilleri", label: "Yazılım Dilleri" },
    { href: "/blog", label: "Blog" },
    { href: "/iletisim", label: "İletişim" },
  ],
  en: [
    { href: "/", label: "Home" },
    { href: "/hakkimda", label: "About" },
    { href: "/projeler", label: "Projects" },
    { href: "/yazilim-dilleri", label: "Languages" },
    { href: "/blog", label: "Blog" },
    { href: "/iletisim", label: "Contact" },
  ],
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggle } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <nav
      className={menuOpen ? "nav-open" : ""}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "0.5rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled || menuOpen ? "rgba(245,240,235,0.96)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(107,127,94,0.12)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", zIndex: 201 }}>
        <Image
          src="/yazlimci-kerem.github.io/logo.jpg"
          alt="KD"
          width={200}
          height={200}
          style={{ borderRadius: 20, width: 200, height: 200, objectFit: "cover" }}
          unoptimized
        />
      </Link>

      {/* Desktop nav links */}
      <div className="nav-links" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {NAV[lang].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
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

      {/* Mobile: lang toggle + hamburger */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", zIndex: 201 }}>
        <button
          onClick={toggle}
          className="nav-menu-btn"
          style={{
            display: "none",
            background: "rgba(107,127,94,0.1)",
            border: "1.5px solid rgba(107,127,94,0.25)",
            borderRadius: 20,
            padding: "0.3rem 0.75rem",
            fontFamily: "sans-serif",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "#6B7F5E",
            cursor: "pointer",
          }}
        >
          {lang === "tr" ? "EN" : "TR"}
        </button>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="nav-menu-btn"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.4rem",
            color: "#4A4A4A",
          }}
          aria-label="Menü"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </nav>
  );
}
