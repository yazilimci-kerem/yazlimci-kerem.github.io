"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";
import Link from "next/link";
import { ChevronDown, ExternalLink } from "lucide-react";

type Lang = "tr" | "en";

// Real SVG icons for each language
const ICONS: Record<string, React.ReactNode> = {
  "html-css": (
    <svg viewBox="0 0 48 48" width="30" height="30">
      <path fill="#E34F26" d="M4 4l3.6 40.3L24 48l16.4-3.7L44 4z"/>
      <path fill="#EF652A" d="M24 44.5V8H40.4L37.3 42.1z"/>
      <path fill="#fff" d="M24 20h-8.4l-.5-6H24v-5.8H9.5l1.3 14.4H24zm0 12.5l-.1.1-6.4-1.7-.4-4.6H11.3l.8 9.1 11.8 3.3h.1z"/>
      <path fill="#EBEBEB" d="M24 20v5.8h7.5l-.7 7.9-6.8 1.9v6.1l11.8-3.3 1.1-12.7.3-5.7zm0-11.8V14H38l-.4-5.8z"/>
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 48 48" width="30" height="30">
      <rect width="48" height="48" fill="#F7DF1E" rx="4"/>
      <path d="M13.5 36.3c.8 1.3 1.9 2.3 3.8 2.3 1.6 0 2.6-.8 2.6-1.9 0-1.3-.9-1.8-2.9-2.6l-1-.4c-2.9-1.2-4.8-2.8-4.8-6 0-3 2.3-5.3 5.9-5.3 2.5 0 4.4 1 5.6 3.1l-3.1 2c-.7-1.2-1.4-1.6-2.5-1.6-1.1 0-1.8.7-1.8 1.6 0 1.1.7 1.6 2.5 2.4l1 .4c3.5 1.5 5.4 3 5.4 6.4 0 3.7-2.9 5.6-6.7 5.6-3.8 0-6.2-1.8-7.4-4.1l3.4-2zM30.1 36.6c.6 1.1 1.2 2 2.6 2 1.3 0 2.1-.5 2.1-2.5V22.5h3.9v13.7c0 4.1-2.4 6-5.9 6-3.2 0-5-1.6-5.9-3.6l3.2-2z"/>
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 48 48" width="30" height="30">
      <rect width="48" height="48" fill="#3178C6" rx="4"/>
      <path fill="#fff" d="M22 22h-6v-3.5h15.5V22h-6v16H22zM28 30.5c0 1.5 1.3 2.5 3 2.5 1.8 0 2.9-.8 2.9-2.1 0-1.4-.9-2-2.9-2.6l-.9-.3c-2.4-1-3.9-2.4-3.9-5.1 0-2.9 2.1-4.9 5.5-4.9 2.4 0 4.3 1 5.3 3l-2.4 1.6c-.6-1.1-1.4-1.7-2.9-1.7-1.3 0-2.1.6-2.1 1.7 0 1.1.7 1.5 2.4 2.1l.9.3c2.9 1.2 4.4 2.5 4.4 5.3 0 3.3-2.6 5.2-6.1 5.2-3.3 0-5.6-1.5-6.4-4L28 30.5z"/>
    </svg>
  ),
  react: (
    <svg viewBox="0 0 48 48" width="30" height="30">
      <circle cx="24" cy="24" r="4.5" fill="#61DAFB"/>
      <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="#61DAFB" strokeWidth="2"/>
      <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(60 24 24)"/>
      <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(120 24 24)"/>
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 48 48" width="30" height="30">
      <circle cx="24" cy="24" r="22" fill="#000"/>
      <path fill="#fff" d="M14 14h3.5v14.8l11.5-14.8H32v20h-3.5V19.2L17 34H14z"/>
    </svg>
  ),
  git: (
    <svg viewBox="0 0 48 48" width="30" height="30">
      <path fill="#F05032" d="M45.5 22.5L25.5 2.5a3.5 3.5 0 00-5 0L16 7l6.3 6.3a4.2 4.2 0 015.3 5.3l6 6a4.2 4.2 0 11-2.5 2.4l-5.6-5.6v14.7a4.2 4.2 0 11-3.4 0V21a4.2 4.2 0 01-2.3-5.5L14 9.3l-11.5 11.5a3.5 3.5 0 000 5L22.5 45.5a3.5 3.5 0 005 0l18-18a3.5 3.5 0 000-5z"/>
    </svg>
  ),
};

const PROGRESS: Record<string, number> = {
  "html-css": 85,
  javascript: 75,
  typescript: 72,
  react: 65,
  nextjs: 60,
  git: 68,
};

const LANGS_DATA = {
  tr: [
    {
      slug: "html-css",
      name: "HTML & CSS",
      level: "İleri",
      levelColor: "#6B7F5E",
      year: "2025",
      short: "Web'in temeli — yapı ve stil.",
      desc: "HTML ile web sayfalarının iskeletini oluşturuyorum. CSS ile ise Flexbox, Grid ve animasyonlar kullanarak modern, duyarlı tasarımlar yapıyorum. Kerem'in Sağlıklı Dünyası ve drmvolkandemir.com projelerinde aktif olarak kullandım.",
      used: ["Flexbox", "CSS Grid", "Animasyonlar", "Responsive Tasarım"],
      color: "#E34F26",
    },
    {
      slug: "javascript",
      name: "JavaScript",
      level: "Orta-İleri",
      levelColor: "#B8860B",
      year: "2025",
      short: "Web'e hayat veren dil.",
      desc: "DOM manipülasyonu, event handling ve asenkron programlama (async/await, fetch API) konularında deneyim kazandım. TypeScript'e geçmeden önce temel projelerimi JS ile geliştirdim.",
      used: ["DOM API", "Fetch API", "async/await", "ES6+"],
      color: "#F7DF1E",
    },
    {
      slug: "typescript",
      name: "TypeScript",
      level: "Orta-İleri",
      levelColor: "#B8860B",
      year: "2026",
      short: "Favori dilim — JavaScript'in güçlü versiyonu.",
      desc: "TypeScript benim favori programlama dilim. Tip güvenliği sayesinde daha az hata yapıyorum ve kodumu daha kolay anlayabiliyorum. Next.js projelerimi TypeScript ile yazıyorum.",
      used: ["Types & Interfaces", "Generics", "Utility Types", "Strict Mode"],
      color: "#3178C6",
    },
    {
      slug: "react",
      name: "React",
      level: "Orta",
      levelColor: "#6B7F5E",
      year: "2026",
      short: "Bileşen tabanlı UI geliştirme.",
      desc: "React hooks (useState, useEffect, useContext), component composition ve state yönetimi konularında deneyim sahibiyim. Bu portfolyo sitesi ve Kerem'in Sağlıklı Dünyası React ile yapıldı.",
      used: ["Hooks", "Context API", "Component Composition", "React Router"],
      color: "#61DAFB",
    },
    {
      slug: "nextjs",
      name: "Next.js",
      level: "Orta",
      levelColor: "#6B7F5E",
      year: "2026",
      short: "Full-stack React framework'ü.",
      desc: "Next.js App Router, statik export (GitHub Pages), basePath konfigürasyonu ve metadata yönetimi konularında pratiğim var. Bu siteyi ve sağlık web sitesini Next.js ile geliştirdim.",
      used: ["App Router", "Static Export", "Image Optimization", "Metadata API"],
      color: "#000000",
    },
    {
      slug: "git",
      name: "Git & GitHub",
      level: "Orta",
      levelColor: "#6B7F5E",
      year: "2025",
      short: "Versiyon kontrolü ve işbirliği.",
      desc: "Git commit, branch, merge ve GitHub Actions ile CI/CD pipeline kurma konularında deneyimliyim. Projelerimi GitHub'da tutuyorum ve GitHub Pages ile deploy ediyorum.",
      used: ["Branching", "GitHub Actions", "GitHub Pages", "Pull Requests"],
      color: "#F05032",
    },
  ],
  en: [
    {
      slug: "html-css",
      name: "HTML & CSS",
      level: "Advanced",
      levelColor: "#6B7F5E",
      year: "2025",
      short: "The foundation of the web — structure and style.",
      desc: "I use HTML to build the skeleton of web pages. With CSS I create modern, responsive designs using Flexbox, Grid and animations. Actively used in my Kerem'in Sağlıklı Dünyası and drmvolkandemir.com projects.",
      used: ["Flexbox", "CSS Grid", "Animations", "Responsive Design"],
      color: "#E34F26",
    },
    {
      slug: "javascript",
      name: "JavaScript",
      level: "Intermediate-Advanced",
      levelColor: "#B8860B",
      year: "2025",
      short: "The language that brings the web to life.",
      desc: "I gained experience with DOM manipulation, event handling and async programming (async/await, fetch API). Before moving to TypeScript I built my early projects in JS.",
      used: ["DOM API", "Fetch API", "async/await", "ES6+"],
      color: "#F7DF1E",
    },
    {
      slug: "typescript",
      name: "TypeScript",
      level: "Intermediate-Advanced",
      levelColor: "#B8860B",
      year: "2026",
      short: "My favourite language — the powerful version of JavaScript.",
      desc: "TypeScript is my favourite programming language. Type safety means fewer bugs and code that is easier to understand. I write all my Next.js projects in TypeScript.",
      used: ["Types & Interfaces", "Generics", "Utility Types", "Strict Mode"],
      color: "#3178C6",
    },
    {
      slug: "react",
      name: "React",
      level: "Intermediate",
      levelColor: "#6B7F5E",
      year: "2026",
      short: "Component-based UI development.",
      desc: "I have experience with React hooks (useState, useEffect, useContext), component composition and state management. This portfolio site and Kerem'in Sağlıklı Dünyası were both built with React.",
      used: ["Hooks", "Context API", "Component Composition", "React Router"],
      color: "#61DAFB",
    },
    {
      slug: "nextjs",
      name: "Next.js",
      level: "Intermediate",
      levelColor: "#6B7F5E",
      year: "2026",
      short: "Full-stack React framework.",
      desc: "I have hands-on experience with Next.js App Router, static export (GitHub Pages), basePath configuration and metadata management. I built this site and the health website with Next.js.",
      used: ["App Router", "Static Export", "Image Optimization", "Metadata API"],
      color: "#000000",
    },
    {
      slug: "git",
      name: "Git & GitHub",
      level: "Intermediate",
      levelColor: "#6B7F5E",
      year: "2025",
      short: "Version control and collaboration.",
      desc: "I have experience with git commit, branch, merge and setting up CI/CD pipelines with GitHub Actions. I keep my projects on GitHub and deploy them via GitHub Pages.",
      used: ["Branching", "GitHub Actions", "GitHub Pages", "Pull Requests"],
      color: "#F05032",
    },
  ],
};

export default function YazilimDilleriPage() {
  const { lang } = useLang();
  const isEN = lang === "en";
  const mob = useIsMobile();
  const data = LANGS_DATA[lang as Lang];
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div style={{ background: "#F5F0EB", minHeight: "100vh" }}>
      <Navbar />

      {/* Header */}
      <section style={{ paddingTop: mob ? "7rem" : "9rem", paddingBottom: "3rem", paddingLeft: mob ? "1.25rem" : "2rem", paddingRight: mob ? "1.25rem" : "2rem", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "1.5rem" }}>
          <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
          {isEN ? "Tech Stack" : "Teknoloji Yığını"}
        </div>
        <h1 style={{ fontSize: mob ? "2rem" : "clamp(2.2rem,4vw,3.5rem)", fontWeight: 400, lineHeight: 1.1, marginBottom: "1rem", color: "#1A1A1A" }}>
          {isEN ? <>Programming <span style={{ color: "#6B7F5E" }}>Languages</span></> : <>Yazılım <span style={{ color: "#6B7F5E" }}>Dilleri</span></>}
        </h1>
        <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.75, color: "#6A6A6A", maxWidth: 600 }}>
          {isEN
            ? "The languages, frameworks and tools I use to build real products. Click any card to see more."
            : "Gerçek ürünler geliştirmek için kullandığım diller, framework'ler ve araçlar. Daha fazlası için kartlara tıkla."}
        </p>
      </section>

      {/* Cards */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: mob ? "0 1.25rem 5rem" : "0 2rem 6rem" }}>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.85rem" }}>
          {data.map((item) => {
            const isOpen = open === item.slug;
            const prog = PROGRESS[item.slug];
            return (
              <div
                key={item.slug}
                style={{
                  background: "white",
                  borderRadius: 16,
                  overflow: "hidden",
                  boxShadow: isOpen ? "0 8px 32px rgba(107,127,94,0.12)" : "0 2px 20px rgba(0,0,0,0.04)",
                  border: "1.5px solid " + (isOpen ? "rgba(107,127,94,0.3)" : "transparent"),
                  transition: "all 0.25s ease",
                }}
              >
                {/* Row */}
                <button
                  onClick={() => setOpen(isOpen ? null : item.slug)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "1.1rem", padding: mob ? "1.1rem 1.25rem" : "1.4rem 1.75rem", background: "none", border: "none", cursor: "pointer", textAlign: "left" as const }}
                >
                  {/* Icon */}
                  <div style={{
                    width: mob ? 44 : 52,
                    height: mob ? 44 : 52,
                    borderRadius: 14,
                    background: item.color === "#000000" ? "#f4f4f4" : item.color + "18",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 2px 8px " + item.color + "30",
                  }}>
                    {ICONS[item.slug]}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem", flexWrap: "wrap" as const }}>
                      <span style={{ fontFamily: "sans-serif", fontSize: mob ? "0.95rem" : "1.05rem", fontWeight: 700, color: "#1A1A1A" }}>{item.name}</span>
                      <span style={{ background: item.levelColor + "18", color: item.levelColor, padding: "0.15rem 0.55rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.68rem", fontWeight: 700, flexShrink: 0 }}>{item.level}</span>
                      {!mob && <span style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#9A9A9A" }}>{isEN ? "Since" : "Başlangıç"} {item.year}</span>}
                    </div>
                    <span style={{ fontFamily: "sans-serif", fontSize: "0.82rem", color: "#7A7A7A", display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.short}</span>
                    {/* Progress bar */}
                    <div style={{ marginTop: "0.6rem", height: 4, background: "rgba(0,0,0,0.06)", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: prog + "%", background: `linear-gradient(90deg, ${item.color}, ${item.color}cc)`, borderRadius: 4, transition: "width 0.6s ease" }} />
                    </div>
                  </div>

                  <ChevronDown
                    size={18}
                    style={{ color: "#7A7A7A", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s", flexShrink: 0 }}
                  />
                </button>

                {/* Expanded */}
                {isOpen && (
                  <div style={{ padding: mob ? "0 1.25rem 1.4rem" : "0 1.75rem 1.75rem", borderTop: "1px solid rgba(107,127,94,0.08)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "1rem 0 0.75rem" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: item.color === "#000000" ? "#f4f4f4" : item.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {ICONS[item.slug]}
                      </div>
                      <div>
                        <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#9A9A9A" }}>{isEN ? "Since" : "Öğrenme yılı"} {item.year}</div>
                        <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#6B7F5E" }}>{prog}% {isEN ? "proficiency" : "yeterlilik"}</div>
                      </div>
                    </div>
                    <p style={{ fontFamily: "sans-serif", fontSize: "0.88rem", lineHeight: 1.8, color: "#5A5A5A", margin: "0.75rem 0 1rem" }}>
                      {item.desc}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem" }}>
                      {item.used.map((tag) => (
                        <span key={tag} style={{ background: "rgba(107,127,94,0.08)", color: "#4A5A40", padding: "0.3rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.73rem", fontWeight: 600, border: "1px solid rgba(107,127,94,0.12)" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary stats */}
        <div style={{ marginTop: "3rem", display: "grid", gridTemplateColumns: mob ? "repeat(2,1fr)" : "repeat(3,1fr)", gap: "1rem" }}>
          {[
            { label: isEN ? "Languages" : "Dil / Framework", value: "6" },
            { label: isEN ? "Years coding" : "Yıl deneyim", value: "1+" },
            { label: isEN ? "Projects built" : "Proje", value: "3" },
          ].map((s) => (
            <div key={s.label} style={{ background: "white", borderRadius: 14, padding: "1.4rem", textAlign: "center" as const, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div style={{ fontFamily: "sans-serif", fontSize: "2rem", fontWeight: 700, color: "#6B7F5E", marginBottom: "0.25rem" }}>{s.value}</div>
              <div style={{ fontFamily: "sans-serif", fontSize: "0.78rem", color: "#7A7A7A" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Back link */}
        <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
          <Link href="/hakkimda" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            ← {isEN ? "Back to About" : "Hakkımda'ya Dön"}
          </Link>
          <span style={{ color: "#CCC" }}>|</span>
          <a href="https://github.com/yazilimci-kerem" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            GitHub <ExternalLink size={13} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
