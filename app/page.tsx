"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Code2, ExternalLink, Star, Zap, Heart } from "lucide-react";
import GitHubStats from "@/components/GitHubStats";
import HeroMascot from "@/components/HeroMascot";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, vis };
}

function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const { ref, vis } = useReveal();
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(36px)", transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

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
      <section style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
        <video autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.14, zIndex: 0 }}>
          <source src="/yazlimci-kerem.github.io/videos/kerem-intro.mp4" type="video/mp4" />
        </video>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(245,240,235,0.94) 55%,rgba(245,240,235,0.78) 100%)", zIndex: 1 }} />
        <div style={{ position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", alignItems: "center", maxWidth: 1100, margin: "0 auto", padding: mob ? "5.5rem 1.25rem 3rem" : "7rem 2rem 4rem", gap: mob ? "2rem" : "4rem", minHeight: "100vh" }}>
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: "all 0.9s ease" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
              {isEN ? "Developer · Age 12 · Istanbul" : "Yazılımcı · 12 Yaşında · İstanbul"}
            </div>
            <h1 style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)", fontWeight: 400, lineHeight: 1.08, marginBottom: "1.5rem", color: "#1A1A1A" }}>
              {isEN ? <>{"Hello, I'm"}<br /><span style={{ color: "#6B7F5E" }}>Kerem Demir.</span></> : <>Merhaba, ben<br /><span style={{ color: "#6B7F5E" }}>Kerem Demir.</span></>}
            </h1>
            <p style={{ fontFamily: "sans-serif", fontSize: "1.05rem", lineHeight: 1.75, color: "#6A6A6A", marginBottom: "2.5rem", maxWidth: 440 }}>
              {isEN ? "Born in 2014. I love writing code, solving problems and building digital products. Here to do big things at a young age." : "2014 doğumluyum. Kod yazmayı, problem çözmeyi ve dijital ürünler geliştirmeyi seviyorum. Küçük yaşta büyük işler çıkarmak için buradayım."}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#6B7F5E", color: "white", padding: "0.8rem 1.75rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>
                {isEN ? "Projects" : "Projelerim"} <ArrowRight size={16} />
              </Link>
              <Link href="/hakkimda" style={{ display: "inline-flex", alignItems: "center", border: "1.5px solid #6B7F5E", color: "#6B7F5E", padding: "0.8rem 1.75rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.9rem", fontWeight: 500 }}>
                {isEN ? "About Me" : "Hakkımda"}
              </Link>
            </div>
            <GitHubStats />
          </div>

          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: "all 0.9s ease 0.3s", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "2rem" }}>
            {!mob && (
              <div style={{ position: "relative", width: 320, height: 390 }}>
                <div style={{ position: "absolute", inset: -16, background: "rgba(107,127,94,0.08)", borderRadius: 32, transform: "rotate(3deg)" }} />
                <div style={{ position: "absolute", inset: -8, border: "2px solid rgba(107,127,94,0.2)", borderRadius: 28, transform: "rotate(-1deg)" }} />
                <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.12)" }}>
                  <Image src="/yazlimci-kerem.github.io/kerem.webp" alt="Kerem Demir" fill style={{ objectFit: "cover", objectPosition: "top center" }} unoptimized priority />
                </div>
                <div style={{ position: "absolute", bottom: 20, left: -24, background: "white", borderRadius: 16, padding: "0.75rem 1rem", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Code2 size={18} style={{ color: "#6B7F5E" }} />
                  <div>
                    <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#2C2C2C" }}>TypeScript</div>
                    <div style={{ fontFamily: "sans-serif", fontSize: "0.65rem", color: "#7A7A7A" }}>Favori Dil</div>
                  </div>
                </div>
              </div>
            )}
            <HeroMascot />
          </div>
        </div>
      </section>

      {/* TICKER */}
      <section style={{ padding: "2.5rem 0", background: "white", borderTop: "1px solid rgba(107,127,94,0.1)", borderBottom: "1px solid rgba(107,127,94,0.1)", overflow: "hidden" }}>
        <style>{`
          @keyframes kd-ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
          .kd-ticker-track { display:flex; align-items:center; width:max-content; animation:kd-ticker 12s linear infinite; will-change:transform; }
          .kd-ticker-track:hover { animation-play-state:paused; }
          .kd-ticker-item { display:flex; align-items:center; padding:0 2.5rem; border-right:1px solid rgba(107,127,94,0.15); }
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
                <Image src="/yazlimci-kerem.github.io/logos/saglikli-logo.png" alt="Saglikli Dunya" width={150} height={56} style={{ objectFit: "contain", opacity: 0.82 }} unoptimized />
              </div>
              <div className="kd-ticker-item" style={{ padding: "0 2rem" }}>
                <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={40} height={40} style={{ objectFit: "contain", borderRadius: "50%", opacity: 0.5 }} unoptimized />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT MINI */}
      <section style={{ padding: mob ? "5rem 1.25rem" : "7rem 2rem", background: "#F5F0EB" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? "3rem" : "5rem", alignItems: "center" }}>
          <Reveal>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
              {isEN ? "About Me" : "Hakkımda"}
            </div>
            <h2 style={{ fontSize: mob ? "1.9rem" : "2.6rem", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.25rem", color: "#1A1A1A" }}>
              {isEN ? <>12 years old, a young developer <span style={{ color: "#6B7F5E" }}>from Istanbul.</span></> : <>12 yaşında, İstanbul&apos;dan <span style={{ color: "#6B7F5E" }}>genç bir yazılımcı.</span></>}
            </h2>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.97rem", lineHeight: 1.85, color: "#6A6A6A", marginBottom: "0.9rem" }}>
              {isEN ? "I started coding in 2025. In one year I launched a healthcare website, a wellness Instagram and a web app — all built with TypeScript and Next.js." : "2025'te kodlamaya başladım. Bir yıl içinde bir sağlık web sitesi, bir wellness Instagram hesabı ve bir web uygulaması geliştirdim. Hepsini TypeScript ve Next.js ile."}
            </p>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.97rem", lineHeight: 1.85, color: "#6A6A6A", marginBottom: "2rem" }}>
              {isEN ? "I believe the best time to start is now. Age is just a number — results are what matter." : "Başlamak için en iyi zaman şimdi. Yaş sadece bir rakam — önemli olan sonuçlar."}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/hakkimda" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#6B7F5E", textDecoration: "none", fontFamily: "sans-serif", fontWeight: 600, fontSize: "0.9rem", borderBottom: "1.5px solid rgba(107,127,94,0.3)", paddingBottom: "2px" }}>
                {isEN ? "Full story" : "Tüm hikayem"} <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { num: "12", label: isEN ? "Years old" : "Yaşında", icon: <Star size={18} style={{ color: "#6B7F5E" }} />, delay: 0 },
              { num: "1+", label: isEN ? "Year coding" : "Yıl kodlama", icon: <Code2 size={18} style={{ color: "#6B7F5E" }} />, delay: 100 },
              { num: "3", label: isEN ? "Live projects" : "Canlı proje", icon: <Zap size={18} style={{ color: "#6B7F5E" }} />, delay: 200 },
              { num: "6", label: isEN ? "Technologies" : "Teknoloji", icon: <Heart size={18} style={{ color: "#6B7F5E" }} />, delay: 300 },
            ].map((s) => (
              <Reveal key={s.label} delay={s.delay}>
                <div style={{ background: "white", borderRadius: 20, padding: "1.75rem 1.25rem", textAlign: "center", boxShadow: "0 2px 20px rgba(0,0,0,0.05)", border: "1px solid rgba(107,127,94,0.08)" }}>
                  <div style={{ marginBottom: "0.5rem" }}>{s.icon}</div>
                  <div style={{ fontSize: "2.4rem", fontWeight: 700, color: "#6B7F5E", marginBottom: "0.3rem", lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontFamily: "sans-serif", fontSize: "0.78rem", color: "#7A7A7A" }}>{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section style={{ padding: mob ? "4rem 1.25rem" : "6rem 2rem", background: "rgba(107,127,94,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                  <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
                  {isEN ? "Work" : "Çalışmalar"}
                </div>
                <h2 style={{ fontSize: mob ? "1.9rem" : "2.4rem", fontWeight: 400, color: "#1A1A1A" }}>
                  {isEN ? <>Featured <span style={{ color: "#6B7F5E" }}>Projects</span></> : <>Öne Çıkan <span style={{ color: "#6B7F5E" }}>Projeler</span></>}
                </h2>
              </div>
              <Link href="/projeler" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                {isEN ? "See All" : "Tümünü Gör"} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(3,1fr)", gap: "1.5rem" }}>
            {[
              { title: "Uzm. Dr. Mustafa Volkan Demir", desc: isEN ? "Professional healthcare website with modern design and SEO." : "Modern tasarımlı ve SEO'lu profesyonel sağlık web sitesi.", url: "https://drmvolkandemir.com", tag: "Web", slug: "/projeler/drmvolkan", delay: 0 },
              { title: "Kerem'in Sağlıklı Dünyası Instagram", desc: isEN ? "142 followers, healthy living content for young people." : "142 takipçili genç nesle yönelik sağlıklı yaşam içerikleri.", url: "https://www.instagram.com/kereminsagliklidunyasi", tag: "İçerik", slug: "/projeler/saglikli-instagram", delay: 100 },
              { title: "Kerem'in Sağlıklı Dünyası Web", desc: isEN ? "Wellness web app for healthy recipes and tips." : "Sağlıklı tarifler ve öneriler için wellness web uygulaması.", url: "https://kereminsagliklidunyasi.vercel.app", tag: "Vercel", slug: "/projeler/saglikli-web", delay: 200 },
            ].map((p) => (
              <Reveal key={p.title} delay={p.delay}>
                <a href={p.url} target="_blank" rel="noopener noreferrer"
                  style={{ background: "white", borderRadius: 20, padding: "1.75rem", textDecoration: "none", color: "inherit", display: "block", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.1)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1.25rem" }}>
                    <span style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.2rem 0.6rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{p.tag}</span>
                    <ExternalLink size={14} style={{ color: "#7A7A7A" }} />
                  </div>
                  <h3 style={{ fontFamily: "sans-serif", fontSize: "0.98rem", fontWeight: 700, marginBottom: "0.6rem", lineHeight: 1.4 }}>{p.title}</h3>
                  <p style={{ fontFamily: "sans-serif", fontSize: "0.82rem", color: "#7A7A7A", lineHeight: 1.6, marginBottom: "1.5rem" }}>{p.desc}</p>
                  <Link href={p.slug} style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "#6B7F5E", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.3rem", fontWeight: 600 }} onClick={(e) => e.stopPropagation()}>
                    {isEN ? "Detail" : "Detay"} <ArrowRight size={12} />
                  </Link>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ padding: mob ? "5rem 1.25rem" : "7rem 2rem", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>
                <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
                {isEN ? "Tech Stack" : "Teknoloji"}
              </div>
              <h2 style={{ fontSize: mob ? "1.9rem" : "2.4rem", fontWeight: 400, color: "#1A1A1A" }}>
                {isEN ? <>Tools I <span style={{ color: "#6B7F5E" }}>use & love</span></> : <>Kullandığım <span style={{ color: "#6B7F5E" }}>araçlar</span></>}
              </h2>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.95rem", color: "#7A7A7A", marginTop: "0.75rem" }}>
                {isEN ? "Every project I build uses this stack. Click to see skill details." : "Her projem bu araçlarla yapılıyor. Detaylar için tıkla."}
              </p>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "repeat(2,1fr)" : "repeat(6,1fr)", gap: "1rem" }}>
            {[
              { name: "HTML & CSS", bg: "#E34F26", icon: "🌐", sub: isEN ? "Layout & Style" : "Yapı & Stil" },
              { name: "JavaScript", bg: "#F7DF1E", icon: "⚡", sub: isEN ? "Interactivity" : "Etkileşim" },
              { name: "TypeScript", bg: "#3178C6", icon: "🔷", sub: isEN ? "My favourite" : "Favorim" },
              { name: "React", bg: "#61DAFB", icon: "⚛️", sub: "UI Library" },
              { name: "Next.js", bg: "#000000", icon: "▲", sub: "Framework" },
              { name: "Git", bg: "#F05032", icon: "🌿", sub: "Version Control" },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 60}>
                <Link href="/yazilim-dilleri" style={{ textDecoration: "none" }}>
                  <div style={{ background: "#F5F0EB", borderRadius: 16, padding: "1.5rem 1rem", textAlign: "center", transition: "all 0.2s", cursor: "pointer" }}
                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 10px 30px rgba(0,0,0,0.09)"; el.style.background = "white"; }}
                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = ""; el.style.background = "#F5F0EB"; }}
                  >
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: t.bg === "#000000" ? "#2a2a2a" : t.bg + "25", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", margin: "0 auto 0.75rem" }}>{t.icon}</div>
                    <div style={{ fontFamily: "sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#2C2C2C", marginBottom: "0.2rem" }}>{t.name}</div>
                    <div style={{ fontFamily: "sans-serif", fontSize: "0.68rem", color: "#9A9A9A" }}>{t.sub}</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
              <Link href="/yazilim-dilleri" style={{ fontFamily: "sans-serif", fontSize: "0.88rem", color: "#6B7F5E", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem", border: "1.5px solid rgba(107,127,94,0.3)", padding: "0.65rem 1.5rem", borderRadius: 50 }}>
                {isEN ? "See all skills & progress" : "Tüm beceriler ve ilerleme"} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section style={{ padding: mob ? "5rem 1.25rem" : "7rem 2rem", background: "rgba(107,127,94,0.03)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                  <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
                  Blog
                </div>
                <h2 style={{ fontSize: mob ? "1.9rem" : "2.4rem", fontWeight: 400, color: "#1A1A1A" }}>
                  {isEN ? <>Latest <span style={{ color: "#6B7F5E" }}>Posts</span></> : <>Son <span style={{ color: "#6B7F5E" }}>Yazılarım</span></>}
                </h2>
              </div>
              <Link href="/blog" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                {isEN ? "All posts" : "Tüm yazılar"} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(2,1fr)", gap: "1.5rem" }}>
            {[
              { slug: "typescript-neden", date: "Ara 2026", readTime: "4 dk", title: isEN ? "Why I Love TypeScript" : "Neden TypeScript Seviyorum", excerpt: isEN ? "TypeScript gave me superpowers at 12. Here's why I switched and never looked back." : "TypeScript bana 12 yaşında süper güçler verdi. Neden geçtiğimi ve geri dönmediğimi yazdım.", tag: "TypeScript", delay: 0 },
              { slug: "genc-yazilimci", date: "Kas 2026", readTime: "3 dk", title: isEN ? "Life as a 12-Year-Old Developer" : "12 Yaşında Yazılımcı Olmak", excerpt: isEN ? "School, friends, code — balancing it all in Istanbul. My story so far." : "Okul, arkadaşlar, kod — İstanbul'da hepsini dengelemek. Şimdiye kadarki hikayem.", tag: isEN ? "Life" : "Hayat", delay: 150 },
            ].map((post) => (
              <Reveal key={post.slug} delay={post.delay}>
                <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div style={{ background: "white", borderRadius: 20, padding: "2rem", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s" }}
                    onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-5px)"; el.style.boxShadow = "0 14px 44px rgba(0,0,0,0.09)"; }}
                    onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)"; }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                      <span style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.2rem 0.6rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{post.tag}</span>
                      <span style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#9A9A9A" }}>{post.date} · {post.readTime}</span>
                    </div>
                    <h3 style={{ fontFamily: "sans-serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.75rem", color: "#1A1A1A", lineHeight: 1.3 }}>{post.title}</h3>
                    <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A", lineHeight: 1.7 }}>{post.excerpt}</p>
                    <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "0.4rem", color: "#6B7F5E", fontFamily: "sans-serif", fontSize: "0.83rem", fontWeight: 600 }}>
                      {isEN ? "Read more" : "Devamını oku"} <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: mob ? "5rem 1.25rem" : "7rem 2rem", textAlign: "center", background: "#F5F0EB" }}>
        <Reveal>
          <div style={{ maxWidth: 650, margin: "0 auto" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🚀</div>
            <h2 style={{ fontSize: mob ? "2rem" : "2.6rem", fontWeight: 400, marginBottom: "1.25rem", color: "#1A1A1A", lineHeight: 1.2 }}>
              {isEN ? <>Let&apos;s build something <span style={{ color: "#6B7F5E" }}>together.</span></> : <>Birlikte bir şeyler <span style={{ color: "#6B7F5E" }}>üretelim.</span></>}
            </h2>
            <p style={{ fontFamily: "sans-serif", color: "#7A7A7A", lineHeight: 1.8, marginBottom: "2.5rem", fontSize: "1rem" }}>
              {isEN ? "Have a project idea or collaboration offer? I'm 12 and already shipping real products. Get in touch." : "Proje fikirlerin veya işbirliği tekliflerin için benimle iletişime geç. 12 yaşındayım ve gerçek ürünler geliştiriyorum."}
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/iletisim" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#6B7F5E", color: "white", padding: "0.9rem 2rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontWeight: 600, fontSize: "0.95rem" }}>
                {isEN ? "Get in touch" : "İletişime Geç"} <ArrowRight size={16} />
              </Link>
              <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", border: "1.5px solid #6B7F5E", color: "#6B7F5E", padding: "0.9rem 2rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.95rem" }}>
                {isEN ? "See my work" : "Projelerim"}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
