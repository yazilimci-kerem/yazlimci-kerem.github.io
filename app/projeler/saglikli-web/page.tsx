"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ExternalLink, Calendar, User } from "lucide-react";
import { useLang } from "@/components/LangContext";

const T = {
  tr: {
    back: "Tüm Projeler",
    tags: ["Next.js", "Vercel", "Sağlık", "Web App"],
    title: "kereminsagliklidunyasi.vercel.app",
    desc: "Sağlıklı yaşam içeriklerini web ortamına taşıdığım platform. Instagram hesabının web uzantısı olarak geliştirilen bu site makaleler, tarifler ve sağlık rehberleri sunuyor.",
    solo: "Solo Proje",
    visit: "Siteyi Ziyaret Et",
    mockupAlt: "kereminsagliklidunyasi.vercel.app ekran görüntüsü",
    videoTitle: "Tanıtım Videosu",
    aboutTitle: "Bu Proje Hakkında",
    about1: "Instagram hesabımın içeriklerini daha geniş bir kitleye ulaştırmak için bu web sitesini geliştirdim. Makaleler, tarifler ve rehberler burada ayrıntılı şekilde yer alıyor.",
    about2: "Next.js ile geliştirilen bu site Vercel üzerinde host ediliyor. SEO dostu yapısı sayesinde arama motorlarında kolayca bulunabiliyor.",
    techTitle: "Teknik Detaylar",
    rows: [["Framework","Next.js"],["Hosting","Vercel"],["İçerik","Blog, Tarifler, Rehber"],["Durum","Canlı & Aktif"]],
  },
  en: {
    back: "All Projects",
    tags: ["Next.js", "Vercel", "Health", "Web App"],
    title: "kereminsagliklidunyasi.vercel.app",
    desc: "The web platform where I brought my healthy living content online. This site, built as the web extension of my Instagram account, offers articles, recipes and health guides.",
    solo: "Solo Project",
    visit: "Visit Site",
    mockupAlt: "kereminsagliklidunyasi.vercel.app screenshot",
    videoTitle: "Intro Video",
    aboutTitle: "About This Project",
    about1: "I built this website to reach a wider audience with my Instagram content. Articles, recipes and guides are presented in full detail here.",
    about2: "Built with Next.js and hosted on Vercel. Its SEO-friendly structure makes it easy to find in search engines.",
    techTitle: "Technical Details",
    rows: [["Framework","Next.js"],["Hosting","Vercel"],["Content","Blog, Recipes, Guides"],["Status","Live & Active"]],
  },
};

export default function SaglikliWebPage() {
  const { lang } = useLang();
  const t = T[lang];
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg, #0d2137 0%, #163046 100%)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", marginBottom: "2rem" }}>
              <ArrowLeft size={14} /> {t.back}
            </Link>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" as const }}>
              {t.tags.map((tag) => (
                <span key={tag} style={{ background: "rgba(45,152,218,0.3)", color: "#74c0fc", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem" }}>{tag}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 3rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1rem" }}>{t.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 600 }}>{t.desc}</p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}><Calendar size={14} /> 2026</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}><User size={14} /> {t.solo}</div>
              <a href="https://kereminsagliklidunyasi.vercel.app" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#74c0fc", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                {t.visit} <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "4rem 2rem" }}>
          <div style={{ marginBottom: "4rem", borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.15)" }}>
            <Image src="/mockups/saglikli-web.png" alt={t.mockupAlt} width={1280} height={720} style={{ width: "100%", height: "auto", display: "block" }} unoptimized />
          </div>

          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>{t.videoTitle}</h2>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
              <video controls style={{ width: "100%", display: "block", background: "#1E1E1E" }} poster="/mockups/saglikli-web.png">
                <source src="/videos/saglikli-web-intro.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>{t.aboutTitle}</h2>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555", marginBottom: "1rem" }}>{t.about1}</p>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555" }}>{t.about2}</p>
            </div>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>{t.techTitle}</h2>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
                {t.rows.map(([l, v]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem 1rem", background: "white", borderRadius: 10, fontFamily: "sans-serif", fontSize: "0.85rem" }}>
                    <span style={{ color: "#888" }}>{l}</span>
                    <span style={{ fontWeight: 600, color: "#2C2C2C" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
