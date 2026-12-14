import Image from "next/image";
import Link from "next/link";
import { Mail, GitBranch, Share2, ExternalLink, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#111111", color: "rgba(255,255,255,0.55)", paddingTop: "5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        {/* Top grid */}
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", paddingBottom: "4rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={64} height={64} style={{ borderRadius: 14 }} unoptimized />
              <div>
                <div style={{ color: "white", fontFamily: "sans-serif", fontWeight: 700, fontSize: "1rem" }}>Kerem Demir</div>
                <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)" }}>Yazılımcı · 12 Yaşında</div>
              </div>
            </div>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", lineHeight: 1.75, maxWidth: 300, marginBottom: "1.5rem" }}>
              2014 doğumluyum. Kod yazarak, projeler geliştirerek ve sağlıklı yaşamı yaygınlaştırarak dijital dünyada iz bırakıyorum.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { href: "mailto:keremdemir.krmdmr@gmail.com", icon: <Mail size={16} />, label: "E-posta" },
                { href: "https://www.instagram.com/kereminsagliklidunyasi", icon: <Share2 size={16} />, label: "Instagram" },
                { href: "https://github.com/yazilimci-kerem", icon: <GitBranch size={16} />, label: "GitHub" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  style={{ width: 38, height: 38, background: "rgba(255,255,255,0.06)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "background 0.2s" }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Sayfalar */}
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 700, marginBottom: "1.25rem" }}>Sayfalar</div>
            {[{ href: "/", l: "Ana Sayfa" }, { href: "/hakkimda", l: "Hakkımda" }, { href: "/projeler", l: "Projeler" }, { href: "/blog", l: "Blog" }, { href: "/iletisim", l: "İletişim" }].map((item) => (
              <div key={item.href} style={{ marginBottom: "0.6rem" }}>
                <Link href={item.href} style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", transition: "color 0.2s" }}>{item.l}</Link>
              </div>
            ))}
          </div>

          {/* Projeler */}
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 700, marginBottom: "1.25rem" }}>Projeler</div>
            {[
              { href: "/projeler/drmvolkan", l: "Uzm. Dr. Mustafa Volkan Demir" },
              { href: "/projeler/saglikli-instagram", l: "Kerem'in Sağlıklı Dünyası Instagram Hesabı" },
              { href: "/projeler/saglikli-web", l: "Kerem'in Sağlıklı Dünyası Web Sitesi" },
            ].map((item) => (
              <div key={item.href} style={{ marginBottom: "0.6rem" }}>
                <Link href={item.href} style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem" }}>{item.l}</Link>
              </div>
            ))}
          </div>

          {/* İletişim */}
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 700, marginBottom: "1.25rem" }}>İletişim</div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
              <a href="mailto:keremdemir.krmdmr@gmail.com" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem" }}>keremdemir.krmdmr@gmail.com</a>
              <a href="https://www.instagram.com/kereminsagliklidunyasi" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                @kereminsagliklidunyasi <ExternalLink size={11} />
              </a>
              <span style={{ fontFamily: "sans-serif", fontSize: "0.82rem" }}>İstanbul, Türkiye</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0 2rem" }}>
          <span style={{ fontFamily: "sans-serif", fontSize: "0.78rem" }}>© 2026 Kerem Demir. Tüm hakları saklıdır.</span>
          <span style={{ fontFamily: "sans-serif", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
            Sevgiyle yapıldı <Heart size={12} style={{ color: "#6B7F5E" }} />
          </span>
        </div>
      </div>
    </footer>
  );
}
