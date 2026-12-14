"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLang } from "@/components/LangContext";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

type Lang = "tr" | "en";

const LANGS_DATA = {
  tr: [
    {
      slug: "html-css",
      name: "HTML & CSS",
      emoji: "🌐",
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
      emoji: "⚡",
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
      emoji: "🔷",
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
      emoji: "⚛️",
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
      emoji: "▲",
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
      emoji: "🌿",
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
      emoji: "🌐",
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
      emoji: "⚡",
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
      emoji: "🔷",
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
      emoji: "⚛️",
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
      emoji: "▲",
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
      emoji: "🌿",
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
  const data = LANGS_DATA[lang as Lang];
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div style={{ background: "#F5F0EB", minHeight: "100vh" }}>
      <Navbar />

      {/* Header */}
      <section style={{ paddingTop: "9rem", paddingBottom: "3rem", paddingLeft: "2rem", paddingRight: "2rem", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.12)", color: "#6B7F5E", padding: "0.35rem 0.9rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "1.5rem" }}>
          <span style={{ width: 6, height: 6, background: "#6B7F5E", borderRadius: "50%", display: "inline-block" }} />
          {isEN ? "Tech Stack" : "Teknoloji Yığını"}
        </div>
        <h1 style={{ fontSize: "clamp(2.2rem,4vw,3.5rem)", fontWeight: 400, lineHeight: 1.1, marginBottom: "1rem", color: "#1A1A1A" }}>
          {isEN ? <>Programming <span style={{ color: "#6B7F5E" }}>Languages</span></> : <>Yazılım <span style={{ color: "#6B7F5E" }}>Dilleri</span></>}
        </h1>
        <p style={{ fontFamily: "sans-serif", fontSize: "1.05rem", lineHeight: 1.75, color: "#6A6A6A", maxWidth: 600 }}>
          {isEN
            ? "The languages, frameworks and tools I use to build real products. Click any card to see more."
            : "Gerçek ürünler geliştirmek için kullandığım diller, framework'ler ve araçlar. Daha fazlası için kartlara tıkla."}
        </p>
      </section>

      {/* Cards */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 2rem 6rem" }}>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "1rem" }}>
          {data.map((item) => {
            const isOpen = open === item.slug;
            return (
              <div
                key={item.slug}
                style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", border: "1.5px solid " + (isOpen ? "rgba(107,127,94,0.3)" : "transparent"), transition: "border-color 0.2s" }}
              >
                {/* Row */}
                <button
                  onClick={() => setOpen(isOpen ? null : item.slug)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "1.25rem", padding: "1.4rem 1.75rem", background: "none", border: "none", cursor: "pointer", textAlign: "left" as const }}
                >
                  {/* Color dot */}
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: item.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.2rem" }}>
                      <span style={{ fontFamily: "sans-serif", fontSize: "1.05rem", fontWeight: 600, color: "#1A1A1A" }}>{item.name}</span>
                      <span style={{ background: item.levelColor + "18", color: item.levelColor, padding: "0.15rem 0.6rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 700 }}>{item.level}</span>
                      <span style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#7A7A7A" }}>{isEN ? "Since" : "Başlangıç"} {item.year}</span>
                    </div>
                    <span style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A" }}>{item.short}</span>
                  </div>
                  <ChevronDown
                    size={20}
                    style={{ color: "#7A7A7A", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s", flexShrink: 0 }}
                  />
                </button>

                {/* Expanded */}
                {isOpen && (
                  <div style={{ padding: "0 1.75rem 1.75rem", borderTop: "1px solid rgba(107,127,94,0.08)" }}>
                    <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "#5A5A5A", margin: "1.25rem 0 1.25rem" }}>
                      {item.desc}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.5rem" }}>
                      {item.used.map((tag) => (
                        <span key={tag} style={{ background: "rgba(107,127,94,0.08)", color: "#4A5A40", padding: "0.3rem 0.8rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", fontWeight: 600 }}>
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

        {/* Back link */}
        <div style={{ marginTop: "3rem", textAlign: "center" as const }}>
          <Link href="/hakkimda" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#6B7F5E", textDecoration: "none" }}>
            ← {isEN ? "Back to About" : "Hakkımda'ya Dön"}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
