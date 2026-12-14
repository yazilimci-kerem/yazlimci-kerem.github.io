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
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const { lang, toggle } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    onResize();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "0.5rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled || menuOpen ? "rgba(245,240,235,0.97)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrolled && !menuOpen ? "1px solid rgba(107,127,94,0.12)" : "none",
        transition: "background 0.3s, backdrop-filter 0.3s",
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", zIndex: 201 }}>
          <Image
            src="/yazlimci-kerem.github.io/logo.jpg"
            alt="KD"
            width={200} height={200}
            style={{ borderRadius: 10, width: 48, height: 48, objectFit: "cover" }}
            unoptimized
          />
        </Link>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {NAV[lang].map((link) => (
              <Link key={link.href} href={link.href} style={{
                color: pathname === link.href ? "#6B7F5E" : "#7A7A7A",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontFamily: "sans-serif",
                fontWeight: pathname === link.href ? 600 : 400,
                letterSpacing: "0.03em",
                borderBottom: pathname === link.href ? "2px solid #6B7F5E" : "2px solid transparent",
                paddingBottom: "2px",
                transition: "color 0.2s",
              }}>
                {link.label}
              </Link>
            ))}
            <button onClick={toggle} style={{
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
            }}>
              {lang === "tr" ? "EN" : "TR"}
            </button>
          </div>
        )}

        {/* Mobile right: lang + hamburger */}
        {isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <button onClick={toggle} style={{
              background: "rgba(107,127,94,0.1)",
              border: "1.5px solid rgba(107,127,94,0.25)",
              borderRadius: 20,
              padding: "0.3rem 0.7rem",
              fontFamily: "sans-serif",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#6B7F5E",
              cursor: "pointer",
            }}>
              {lang === "tr" ? "EN" : "TR"}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.3rem",
                color: "#2C2C2C",
                display: "flex",
                alignItems: "center",
              }}
              aria-label="Menü"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        )}
      </nav>

      {/* Mobile full-screen overlay menu */}
      {isMobile && menuOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "rgba(245,240,235,0.98)",
          backdropFilter: "blur(20px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
        }}>
          {NAV[lang].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: pathname === link.href ? "#6B7F5E" : "#2C2C2C",
                textDecoration: "none",
                fontSize: "1.5rem",
                fontFamily: "sans-serif",
                fontWeight: pathname === link.href ? 600 : 400,
                padding: "0.75rem 2rem",
                borderRadius: 12,
                background: pathname === link.href ? "rgba(107,127,94,0.08)" : "transparent",
                width: "80%",
                textAlign: "center",
                transition: "background 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
