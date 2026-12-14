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
    tags: ["Instagram", "İçerik", "Sağlık", "Sosyal Medya"],
    title: "Kerem'in Sağlıklı Dünyası Instagram Hesabı",
    desc: "Instagram'da kurduğum sağlık ve wellness içerik platformu. Gençlere yönelik sağlıklı yaşam ipuçları, beslenme önerileri ve motivasyon içerikleri.",
    solo: "Solo Proje",
    visit: "Instagram'da Takip Et",
    mockupAlt: "Instagram profil ekran görüntüsü",
    videoTitle: "Tanıtım Videosu",
    aboutTitle: "Bu Proje Hakkında",
    about1: "Instagram hesabımı gençlerin sağlıklı yaşam konusunda doğru bilgiye ulaşabileceği bir platform haline getirdim. İçerikleri kendim araştırıp tasarlıyorum.",
    about2: "142 kişinin takip ettiği bu hesapta sağlık, spor ve beslenme içerikleri paylaşıyorum. Her gönderi için görsel tasarımını da kendim yapıyorum.",
    techTitle: "İstatistikler",
    rows: [["Platform","Instagram"],["Takipçi","142"],["İçerik Türü","Sağlık & Wellness"],["Durum","Aktif"]],
  },
  en: {
    back: "All Projects",
    tags: ["Instagram", "Content", "Health", "Social Media"],
    title: "Kerem's Healthy World Instagram",
    desc: "A health and wellness content platform I built on Instagram. Tips for healthy living, nutrition advice and motivational content aimed at young people.",
    solo: "Solo Project",
    visit: "Follow on Instagram",
    mockupAlt: "Instagram profile screenshot",
    videoTitle: "Intro Video",
    aboutTitle: "About This Project",
    about1: "I turned my Instagram account into a platform where young people can get the right information about healthy living. I research and design all the content myself.",
    about2: "142 people follow this account where I share health, fitness and nutrition content. I also design the visuals for every post myself.",
    techTitle: "Statistics",
    rows: [["Platform","Instagram"],["Followers","142"],["Content Type","Health & Wellness"],["Status","Active"]],
  },
};

export default function SaglikliInstagramPage() {
  const { lang } = useLang();
  const t = T[lang];
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", marginBottom: "2rem" }}>
              <ArrowLeft size={14} /> {t.back}
            </Link>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" as const }}>
              {t.tags.map((tag) => (
                <span key={tag} style={{ background: "rgba(131,58,180,0.3)", color: "#c77dff", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem" }}>{tag}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1rem" }}>{t.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 600 }}>{t.desc}</p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}><Calendar size={14} /> 2026</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}><User size={14} /> {t.solo}</div>
              <a href="https://www.instagram.com/kereminsagliklidunyasi" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#c77dff", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                {t.visit} <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "4rem 2rem" }}>
          <div style={{ marginBottom: "4rem", borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.15)" }}>
            <Image src="/yazlimci-kerem.github.io/mockups/saglikli-instagram.png" alt={t.mockupAlt} width={1280} height={720} style={{ width: "100%", height: "auto", display: "block" }} unoptimized />
          </div>

          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>{t.videoTitle}</h2>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
              <video controls style={{ width: "100%", display: "block", background: "#1E1E1E" }} poster="/yazlimci-kerem.github.io/mockups/saglikli-instagram.png">
                <source src="/yazlimci-kerem.github.io/videos/saglikli-instagram-intro.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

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
