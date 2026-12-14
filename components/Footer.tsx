import Image from "next/image";
import Link from "next/link";
import { Mail, GitBranch, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#1E1E1E",
        color: "rgba(255,255,255,0.6)",
        padding: "3rem 2rem 2rem",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <Image src="/logo.jpg" alt="KD" width={36} height={36} style={{ borderRadius: 8 }} unoptimized />
              <span style={{ color: "white", fontFamily: "sans-serif", fontWeight: 600 }}>Kerem Demir</span>
            </div>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.8rem", lineHeight: 1.7 }}>
              12 yaşında yazılımcı. Kod yazarak, projeler geliştirerek iz bırakan genç bir geliştirici.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#6B7F5E", marginBottom: "1rem" }}>
              Sayfalar
            </div>
            {[
              { href: "/", label: "Ana Sayfa" },
              { href: "/hakkimda", label: "Hakkımda" },
              { href: "/projeler", label: "Projeler" },
              { href: "/blog", label: "Blog" },
              { href: "/iletisim", label: "İletişim" },
            ].map((l) => (
              <div key={l.href} style={{ marginBottom: "0.4rem" }}>
                <Link href={l.href} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
                  {l.label}
                </Link>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#6B7F5E", marginBottom: "1rem" }}>
              İletişim
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { icon: <Mail size={14} />, label: "keremdemir.krmdmr@gmail.com", href: "mailto:keremdemir.krmdmr@gmail.com" },
                { icon: <Share2 size={14} />, label: "@kereminsagliklidunyasi", href: "https://www.instagram.com/kereminsagliklidunyasi" },
                { icon: <GitBranch size={14} />, label: "yazilimci-kerem", href: "https://github.com/yazilimci-kerem" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
                  {s.icon} {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", textAlign: "center", fontFamily: "sans-serif", fontSize: "0.75rem" }}>
          © 2026 Kerem Demir. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
