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
    tags: ["Next.js", "TypeScript", "Sağlık", "Web Sitesi"],
    title: "drmvolkandemir.com",
    desc: "Babam Uzm. Dr. Mustafa Volkan Demir için tasarladığım profesyonel tıp web sitesi. Hasta randevu sistemi, uzmanlık alanları ve modern sağlık içerikleriyle donatılmış.",
    solo: "Solo Proje",
    visit: "Siteyi Ziyaret Et",
    mockupAlt: "drmvolkandemir.com ekran görüntüsü",
    videoTitle: "Tanıtım Videosu",
    aboutTitle: "Bu Proje Hakkında",
    about1: "Bu proje benim için çok özel çünkü babam için yaptım. Uzm. Dr. Mustafa Volkan Demir'in hastalarının kolayca bilgiye ulaşabilmesi, randevu alabilmesi ve güven hissedebilmesi için tasarladım.",
    about2: "Next.js ve TypeScript kullandım çünkü bir doktor sitesinin hem hızlı hem de güvenilir olması gerekiyor. SEO optimizasyonu sayesinde Google'da üst sıralarda görünüyor.",
    techTitle: "Teknik Detaylar",
    rows: [["Framework","Next.js + TypeScript"],["Hosting","Vercel"],["Özellikler","SEO, Hız Optimizasyonu"],["Durum","Canlı & Aktif"]],
  },
  en: {
    back: "All Projects",
    tags: ["Next.js", "TypeScript", "Health", "Website"],
    title: "drmvolkandemir.com",
    desc: "A professional medical website I designed for my father Uzm. Dr. Mustafa Volkan Demir. Equipped with appointment system, specialties and modern health content.",
    solo: "Solo Project",
    visit: "Visit Site",
    mockupAlt: "drmvolkandemir.com screenshot",
    videoTitle: "Intro Video",
    aboutTitle: "About This Project",
    about1: "This project is very special to me because I built it for my father. I designed it so Uzm. Dr. Mustafa Volkan Demir's patients can easily find information, book appointments and feel confident.",
    about2: "I used Next.js and TypeScript because a doctor's website needs to be both fast and reliable. The SEO optimization keeps it ranking well on Google.",
    techTitle: "Technical Details",
    rows: [["Framework","Next.js + TypeScript"],["Hosting","Vercel"],["Features","SEO, Speed Optimization"],["Status","Live & Active"]],
  },
};

export default function DrmVolkanPage() {
  const { lang } = useLang();
  const t = T[lang];
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg, #1E2A1A 0%, #2D3D26 100%)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", marginBottom: "2rem" }}>
              <ArrowLeft size={14} /> {t.back}
            </Link>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" as const }}>
              {t.tags.map((tag) => (
                <span key={tag} style={{ background: "rgba(107,127,94,0.3)", color: "#A8C49A", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem" }}>{tag}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1rem" }}>{t.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 600 }}>{t.desc}</p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}><Calendar size={14} /> 2026</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}><User size={14} /> {t.solo}</div>
              <a href="https://drmvolkandemir.com" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#6B7F5E", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                {t.visit} <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "4rem 2rem" }}>
          {/* Mockup Screenshot */}
          <div style={{ marginBottom: "4rem", borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.15)" }}>
            <Image src="/yazlimci-kerem.github.io/mockups/drmvolkan.png" alt={t.mockupAlt} width={1280} height={720} style={{ width: "100%", height: "auto", display: "block" }} unoptimized />
          </div>

          {/* Video */}
          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>{t.videoTitle}</h2>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
              <video
                controls
                style={{ width: "100%", display: "block", background: "#1E1E1E" }}
                poster="/yazlimci-kerem.github.io/mockups/drmvolkan.png"
              >
                <source src="/yazlimci-kerem.github.io/videos/drmvolkan-intro.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          {/* Bio + Details */}
          <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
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
