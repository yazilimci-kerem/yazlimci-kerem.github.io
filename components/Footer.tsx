import Image from "next/image";
import Link from "next/link";
import { Mail, Heart } from "lucide-react";

// Real SVG icons
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="3"/>
    <path d="m2 7 10 7 10-7"/>
  </svg>
);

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
                { href: "mailto:keremdemir.krmdmr@gmail.com", icon: <MailIcon />, label: "E-posta", hoverBg: "#6B7F5E" },
                { href: "https://www.instagram.com/kereminsagliklidunyasi", icon: <InstagramIcon />, label: "Instagram", hoverBg: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" },
                { href: "https://github.com/yazilimci-kerem", icon: <GitHubIcon />, label: "GitHub", hoverBg: "#333" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  style={{ width: 40, height: 40, background: "rgba(255,255,255,0.07)", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.6)", textDecoration: "none", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = s.hoverBg; el.style.color = "white"; el.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(255,255,255,0.07)"; el.style.color = "rgba(255,255,255,0.6)"; el.style.transform = ""; }}
                >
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
                <Link href={item.href} style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", transition: "color 0.2s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#6B7F5E"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}
                >{item.l}</Link>
              </div>
            ))}
          </div>

          {/* Projeler */}
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 700, marginBottom: "1.25rem" }}>Projeler</div>
            {[
              { href: "/projeler/drmvolkan", l: "Dr. Volkan Demir" },
              { href: "/projeler/saglikli-instagram", l: "Sağlıklı Dünya Instagram" },
              { href: "/projeler/saglikli-web", l: "Sağlıklı Dünya Web" },
            ].map((item) => (
              <div key={item.href} style={{ marginBottom: "0.6rem" }}>
                <Link href={item.href} style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#6B7F5E"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}
                >{item.l}</Link>
              </div>
            ))}
          </div>

          {/* İletişim */}
          <div>
            <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 700, marginBottom: "1.25rem" }}>İletişim</div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
              <a href="mailto:keremdemir.krmdmr@gmail.com" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem" }}>keremdemir.krmdmr@gmail.com</a>
              <a href="https://www.instagram.com/kereminsagliklidunyasi" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <InstagramIcon /> @kereminsagliklidunyasi
              </a>
              <span style={{ fontFamily: "sans-serif", fontSize: "0.82rem" }}>İstanbul, Türkiye</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0 2rem", flexWrap: "wrap" as const, gap: "0.5rem" }}>
          <span style={{ fontFamily: "sans-serif", fontSize: "0.78rem" }}>© 2026 Kerem Demir. Tüm hakları saklıdır.</span>
          <span style={{ fontFamily: "sans-serif", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
            Sevgiyle yapıldı <Heart size={12} style={{ color: "#6B7F5E" }} />
          </span>
        </div>
      </div>
    </footer>
  );
}
