"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Code2, ExternalLink } from "lucide-react";
import GitHubStats from "@/components/GitHubStats";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";

export default function HomePage() {
  const [visible, setVisible] = useState(false);
  const { lang } = useLang();
  const isEN = lang === "en";
  const mob = useIsMobile();
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />

      {/* HERO */}
      <section style={{ position: "relative" as const, minHeight: "100vh", overflow: "hidden" }}>
        {/* Background video */}
        <video
          autoPlay muted loop playsInline
          style={{ position: "absolute" as const, inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.18, zIndex: 0 }}
        >
          <source src="/yazlimci-kerem.github.io/videos/kerem-intro.mp4" type="video/mp4" />
        </video>
        {/* Overlay gradient */}
        <div style={{ position: "absolute" as const, inset: 0, background: "linear-gradient(135deg, rgba(245,240,235,0.92) 55%, rgba(245,240,235,0.75) 100%)", zIndex: 1 }} />
        {/* Content */}
        <div className="hero-grid" style={{ position: "relative" as const, zIndex: 2, display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", alignItems: "center", maxWidth: 1100, margin: "0 auto", padding: mob ? "5.5rem 1.25rem 3rem" : "7rem 2rem 4rem", gap: mob ? "2rem" : "4rem", minHeight: "100vh" }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all 0.8s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "1.5rem" }}>
            <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
{isEN ? 'Developer · Age 12 · Istanbul' : 'Yazılımcı · 12 Yaşında · İstanbul'}
          </div>
          <h1 style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)", fontWeight: 400, lineHeight: 1.08, marginBottom: "1.5rem", color: "#1A1A1A" }}>
{isEN ? <>{"Hello, I'm"}<br /><span style={{ color: '#6B7F5E' }}>Kerem Demir.</span></> : <>Merhaba, ben<br /><span style={{ color: '#6B7F5E' }}>Kerem Demir.</span></>}
          </h1>
          <p style={{ fontFamily: "sans-serif", fontSize: "1.05rem", lineHeight: 1.75, color: "#6A6A6A", marginBottom: "2.5rem", maxWidth: 440 }}>
{isEN ? 'Born in 2014. I love writing code, solving problems and building digital products. Here to do big things at a young age.' : '2014 doğumluyum. Kod yazmayı, problem çözmeyi ve dijital ürünler geliştirmeyi seviyorum. Küçük yaşta büyük işler çıkarmak için buradayım.'}
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" as const }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#6B7F5E", color: "white", padding: "0.8rem 1.75rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>
{isEN ? 'Projects' : 'Projelerim'} <ArrowRight size={16} />
            </Link>
            <Link href="/hakkimda" style={{ display: "inline-flex", alignItems: "center", border: "1.5px solid #6B7F5E", color: "#6B7F5E", padding: "0.8rem 1.75rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.9rem", fontWeight: 500 }}>
{isEN ? 'About Me' : 'Hakkımda'}
            </Link>
          </div>
          <GitHubStats />
        </div>

        <div style={{ display: mob ? "none" : "flex", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all 0.8s ease 0.2s", justifyContent: "center", position: "relative" as const }}>
          <div style={{ position: "relative" as const, width: 380, height: 460 }}>
            <div style={{ position: "absolute" as const, inset: -16, background: "rgba(107,127,94,0.08)", borderRadius: 32, transform: "rotate(3deg)" }} />
            <div style={{ position: "absolute" as const, inset: -8, border: "2px solid rgba(107,127,94,0.2)", borderRadius: 28, transform: "rotate(-1deg)" }} />
            <div style={{ position: "relative" as const, width: "100%", height: "100%", borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.12)" }}>
              <Image src="/yazlimci-kerem.github.io/kerem.webp" alt="Kerem Demir" fill style={{ objectFit: "cover", objectPosition: "top center" }} unoptimized priority />
            </div>
            <div style={{ position: "absolute" as const, bottom: 24, left: -24, background: "white", borderRadius: 16, padding: "0.75rem 1rem", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Code2 size={18} style={{ color: "#6B7F5E" }} />
              <div>
                <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#2C2C2C" }}>TypeScript</div>
                <div style={{ fontFamily: "sans-serif", fontSize: "0.65rem", color: "#7A7A7A" }}>Favori Dil</div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* REFERENCES TICKER */}
      <section style={{ padding: "2.5rem 0", background: "white", borderTop: "1px solid rgba(107,127,94,0.1)", borderBottom: "1px solid rgba(107,127,94,0.1)", overflow: "hidden" }}>
        <style>{`
          @keyframes kd-ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .kd-ticker-track {
            display: flex;
            align-items: center;
            width: max-content;
            animation: kd-ticker 12s linear infinite;
            will-change: transform;
          }
          .kd-ticker-track:hover { animation-play-state: paused; }
          .kd-ticker-item { display: flex; align-items: center; padding: 0 2.5rem; border-right: 1px solid rgba(107,127,94,0.15); }
        `}</style>
        <div className="kd-ticker-track">
          {[0, 1, 2, 3].map((pass) => (
            <div key={pass} style={{ display: "contents" }}>
              <div className="kd-ticker-item">
                <Image src="/yazlimci-kerem.github.io/logos/drmvolkan-logo.png" alt="Dr. Volkan Demir" width={150} height={56} style={{ objectFit: "contain", opacity: 0.82 }} unoptimized />
              </div>
              <div className="kd-ticker-item" style={{ padding: "0 2rem" }}>
                <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={40} height={40} style={{ objectFit: "contain", borderRadius: "50%", opacity: 0.5 }} unoptimized />
              </div>
              <div className="kd-ticker-item">
                <Image src="/yazlimci-kerem.github.io/logos/saglikli-logo.png" alt="Kerem&#39;in Saglıklı Dunyası" width={150} height={56} style={{ objectFit: "contain", opacity: 0.82 }} unoptimized />
              </div>
              <div className="kd-ticker-item" style={{ padding: "0 2rem" }}>
                <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={40} height={40} style={{ objectFit: "contain", borderRadius: "50%", opacity: 0.5 }} unoptimized />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK PROJECTS */}
      <section style={{ padding: "5rem 2rem", background: "rgba(107,127,94,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
  <h2 style={{ fontSize: "2rem", fontWeight: 400 }}>{isEN ? "Featured Projects" : "Öne Çıkan Projeler"}</h2>
            <Link href="/projeler" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem" }}>
{isEN ? 'See All' : 'Tümünü Gör'} <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(3,1fr)", gap: "1.5rem" }}>
            {[
              { title: "Uzm. Dr. Mustafa Volkan Demir", desc: "Profesyonel sağlık web sitesi", url: "https://drmvolkandemir.com", tag: "Web" },
              { title: "Kerem'in Sağlıklı Dünyası Instagram Hesabı", desc: "142 takipçili sağlıklı yaşam içerikleri", url: "https://www.instagram.com/kereminsagliklidunyasi", tag: "İçerik" },
              { title: "Kerem'in Sağlıklı Dünyası Web Sitesi", desc: "Sağlık & wellness web uygulaması", url: "https://kereminsagliklidunyasi.vercel.app", tag: "Vercel" },
            ].map((p) => (
              <a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer"
                style={{ background: "white", borderRadius: 16, padding: "1.5rem", textDecoration: "none", color: "inherit", display: "block", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.1)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1rem" }}>
                  <span style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.2rem 0.6rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{p.tag}</span>
                  <ExternalLink size={14} style={{ color: "#7A7A7A" }} />
                </div>
                <h3 style={{ fontFamily: "sans-serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.4rem" }}>{p.title}</h3>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "#7A7A7A", lineHeight: 1.5 }}>{p.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* ABOUT MINI */}
      <section style={{ padding: mob ? "4rem 1.25rem" : "6rem 2rem", background: "#F5F0EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? "2.5rem" : "5rem", alignItems: "center" }}>
          {/* Left text */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "1.5rem" }}>
              <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
              {isEN ? "About Me" : "Hakkımda"}
            </div>
            <h2 style={{ fontSize: mob ? "1.8rem" : "2.4rem", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.25rem", color: "#1A1A1A" }}>
              {isEN ? <>12 yaşında, İstanbul&apos;dan <span style={{ color: "#6B7F5E" }}>genç bir yazılımcı.</span></> : <>12 yaşında, İstanbul&apos;dan <span style={{ color: "#6B7F5E" }}>genç bir yazılımcı.</span></>}
            </h2>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.95rem", lineHeight: 1.8, color: "#6A6A6A", marginBottom: "1.5rem" }}>
              {isEN
                ? "I started coding in 2025. In one year I built a healthcare website, a wellness app and this portfolio — all with TypeScript and Next.js. I believe age is just a number."
                : "2025'te kodlamaya başladım. Bir yılda bir sağlık sitesi, wellness uygulaması ve bu portfolyoyu TypeScript ve Next.js ile geliştirdim. Yaş sadece bir rakam."}
            </p>
            <Link href="/hakkimda" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#6B7F5E", textDecoration: "none", fontFamily: "sans-serif", fontWeight: 600, fontSize: "0.9rem", borderBottom: "1.5px solid rgba(107,127,94,0.3)", paddingBottom: "2px" }}>
              {isEN ? "Full story" : "Tüm hikayem"} <ArrowRight size={15} />
            </Link>
          </div>
          {/* Right cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { num: "12", label: isEN ? "Years old" : "Yaşında" },
              { num: "1+", label: isEN ? "Year coding" : "Yıl kodlama" },
              { num: "3", label: isEN ? "Live projects" : "Canlı proje" },
              { num: "6", label: isEN ? "Languages" : "Teknoloji" },
            ].map((s) => (
              <div key={s.label} style={{ background: "white", borderRadius: 16, padding: "1.5rem 1.25rem", textAlign: "center" as const, boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: "2.2rem", fontWeight: 700, color: "#6B7F5E", marginBottom: "0.3rem" }}>{s.num}</div>
                <div style={{ fontFamily: "sans-serif", fontSize: "0.78rem", color: "#7A7A7A" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ padding: mob ? "4rem 1.25rem" : "5.5rem 2rem", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center" as const, marginBottom: "3rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "1rem" }}>
              <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
              {isEN ? "Tech Stack" : "Teknoloji"}
            </div>
            <h2 style={{ fontSize: mob ? "1.8rem" : "2.2rem", fontWeight: 400, color: "#1A1A1A" }}>
              {isEN ? <>Tools I <span style={{ color: "#6B7F5E" }}>use & love</span></> : <>Kullandığım <span style={{ color: "#6B7F5E" }}>araçlar</span></>}
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "repeat(2,1fr)" : "repeat(6,1fr)", gap: "1rem" }}>
            {[
              { name: "HTML & CSS", bg: "#E34F26", icon: "🌐" },
              { name: "JavaScript", bg: "#F7DF1E", icon: "⚡" },
              { name: "TypeScript", bg: "#3178C6", icon: "🔷" },
              { name: "React", bg: "#61DAFB", icon: "⚛️" },
              { name: "Next.js", bg: "#000000", icon: "▲" },
              { name: "Git", bg: "#F05032", icon: "🌿" },
            ].map((t) => (
              <Link key={t.name} href="/yazilim-dilleri" style={{ textDecoration: "none" }}>
                <div style={{ background: "#F5F0EB", borderRadius: 14, padding: "1.4rem 1rem", textAlign: "center" as const, transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)"; el.style.background = "white"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = ""; el.style.background = "#F5F0EB"; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: t.bg === "#000000" ? "#2a2a2a" : t.bg + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", margin: "0 auto 0.75rem" }}>{t.icon}</div>
                  <div style={{ fontFamily: "sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "#2C2C2C" }}>{t.name}</div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center" as const, marginTop: "2rem" }}>
            <Link href="/yazilim-dilleri" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              {isEN ? "See all skills" : "Tüm beceriler"} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section style={{ padding: mob ? "4rem 1.25rem" : "5.5rem 2rem", background: "rgba(107,127,94,0.03)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem", flexWrap: "wrap" as const, gap: "1rem" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" }}>
                <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
                {isEN ? "Blog" : "Yazılar"}
              </div>
              <h2 style={{ fontSize: mob ? "1.8rem" : "2.2rem", fontWeight: 400, color: "#1A1A1A" }}>
                {isEN ? <>Son <span style={{ color: "#6B7F5E" }}>yazılarım</span></> : <>Son <span style={{ color: "#6B7F5E" }}>yazılarım</span></>}
              </h2>
            </div>
            <Link href="/blog" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              {isEN ? "All posts" : "Tüm yazılar"} <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(2,1fr)", gap: "1.25rem" }}>
            {[
              { slug: "typescript-neden", date: "Ara 2026", readTime: "4 dk", title: isEN ? "Why I Love TypeScript" : "Neden TypeScript Seviyorum", excerpt: isEN ? "TypeScript gave me superpowers at 12. Here's why I switched and never looked back." : "TypeScript bana 12 yaşında süper güçler verdi. Neden geçtiğimi ve geri dönmediğimi anlattım.", tag: "TypeScript" },
              { slug: "genc-yazilimci", date: "Kas 2026", readTime: "3 dk", title: isEN ? "Life as a 12-Year-Old Developer" : "12 Yaşında Yazılımcı Olmak", excerpt: isEN ? "School, friends, code — balancing it all in Istanbul. My story so far." : "Okul, arkadaşlar, kod — İstanbul'da hepsini dengelemek. Şimdiye kadarki hikayem.", tag: isEN ? "Life" : "Hayat" },
            ].map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{ background: "white", borderRadius: 16, padding: "1.75rem", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.09)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.2rem 0.6rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{post.tag}</span>
                    <span style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#9A9A9A" }}>{post.date} · {post.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: "sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem", color: "#1A1A1A" }}>{post.title}</h3>
                  <p style={{ fontFamily: "sans-serif", fontSize: "0.83rem", color: "#7A7A7A", lineHeight: 1.65 }}>{post.excerpt}</p>
                  <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "0.4rem", color: "#6B7F5E", fontFamily: "sans-serif", fontSize: "0.82rem", fontWeight: 600 }}>
                    {isEN ? "Read more" : "Devamını oku"} <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 2rem", textAlign: "center" as const }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
<h2 style={{ fontSize: "2.2rem", fontWeight: 400, marginBottom: "1rem" }}>{isEN ? <>Let&apos;s build something <span style={{ color: "#6B7F5E" }}>together.</span></> : <>Birlikte bir şeyler <span style={{ color: "#6B7F5E" }}>üretelim.</span></>}</h2>
<p style={{ fontFamily: "sans-serif", color: "#7A7A7A", lineHeight: 1.7, marginBottom: "2rem" }}>{isEN ? "Have a project idea or collaboration offer? Get in touch." : "Proje fikirlerin veya işbirliği tekliflerin için benimle iletişime geç."}</p>
          <Link href="/iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#6B7F5E", color: "white", padding: "0.9rem 2rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontWeight: 600, fontSize: "0.95rem" }}>
            İletişime Geç <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
