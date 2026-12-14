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
    title: "Kerem'in Sağlıklı Dünyası Web Sitesi",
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
    subTitle: "Alt Proje: Sağlıklı Yaşam Asistanı",
    subDesc: "Kerem'in Sağlıklı Dünyası Web Sitesi içinde çalışan yapay zeka destekli sağlık asistanı. Kullanıcılar beslenme, spor ve sağlıklı yaşam hakkında sorularını sorabilir; asistan kişiselleştirilmiş öneriler sunar.",
    subBadge: "Yapay Zeka",
    subFeatures: [
      { icon: "🥗", t: "Beslenme Danışmanı", d: "Günlük kalori ve besin ihtiyacını hesaplar, sağlıklı tarifler önerir." },
      { icon: "🏃", t: "Egzersiz Planlayıcı", d: "Yaşa ve hedefe göre haftalık egzersiz programı oluşturur." },
      { icon: "💊", t: "Vitamin Takipçisi", d: "Eksik vitamin ve mineral ihtiyacını analiz eder." },
      { icon: "🧠", t: "Zihinsel Sağlık", d: "Stres yönetimi ve uyku kalitesi için öneriler sunar." },
    ],
    subTech: "Next.js API + Claude AI",
    subStatus: "Geliştiriliyor",
  },
  en: {
    back: "All Projects",
    tags: ["Next.js", "Vercel", "Health", "Web App"],
    title: "Kerem's Healthy World Website",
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
    subTitle: "Sub-Project: Healthy Life Assistant",
    subDesc: "An AI-powered health assistant running inside Kerem's Healthy World website. Users can ask questions about nutrition, exercise and healthy living; the assistant provides personalized recommendations.",
    subBadge: "Artificial Intelligence",
    subFeatures: [
      { icon: "🥗", t: "Nutrition Advisor", d: "Calculates daily calorie and nutrient needs, suggests healthy recipes." },
      { icon: "🏃", t: "Exercise Planner", d: "Creates weekly exercise programs based on age and goals." },
      { icon: "💊", t: "Vitamin Tracker", d: "Analyzes missing vitamin and mineral needs." },
      { icon: "🧠", t: "Mental Health", d: "Provides suggestions for stress management and sleep quality." },
    ],
    subTech: "Next.js API + Claude AI",
    subStatus: "In Development",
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
            <Image src="/yazlimci-kerem.github.io/mockups/saglikli-web.png" alt={t.mockupAlt} width={1280} height={720} style={{ width: "100%", height: "auto", display: "block" }} unoptimized />
          </div>

          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>{t.videoTitle}</h2>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
              <video controls style={{ width: "100%", display: "block", background: "#1E1E1E" }} poster="/yazlimci-kerem.github.io/mockups/saglikli-web.png">
                <source src="/yazlimci-kerem.github.io/videos/saglikli-web-intro.mp4" type="video/mp4" />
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

          {/* SUB-PROJECT: Sağlıklı Yaşam Asistanı */}
          <div style={{ marginTop: "5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
              <div style={{ width: 3, height: 40, background: "#6B7F5E", borderRadius: 2 }} />
              <div>
                <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 700, marginBottom: "0.25rem" }}>Alt Proje</div>
                <h2 style={{ fontSize: "1.6rem", fontWeight: 400 }}>{t.subTitle.replace("Alt Proje: ","").replace("Sub-Project: ","")}</h2>
              </div>
              <span style={{ marginLeft: "auto", background: "rgba(107,127,94,0.12)", color: "#4A5A40", fontFamily: "sans-serif", fontSize: "0.72rem", fontWeight: 700, padding: "0.3rem 0.8rem", borderRadius: 20 }}>
                🤖 {t.subBadge}
              </span>
            </div>

            <div style={{ background: "linear-gradient(135deg, #1a2416 0%, #0f1a0d 100%)", borderRadius: 20, padding: "2.5rem", color: "white", marginBottom: "2rem" }}>
              <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.75)", maxWidth: 680, marginBottom: "2rem" }}>{t.subDesc}</p>

              {/* Demo UI */}
              <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: "1.5rem", maxWidth: 560, border: "1px solid rgba(107,127,94,0.3)" }}>
                <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#6B7F5E", marginBottom: "1rem" }}>Sağlıklı Yaşam Asistanı</div>
                {[
                  { q: "Günde kaç kalori almalıyım?", a: "12 yaşında ortalama 1600–2000 kcal önerilir. Egzersiz yapıyorsan 200 kcal ekleyebilirsin! 🥗" },
                  { q: "Hangi vitamin eksikliğim olabilir?", a: "D vitamini ve B12 gençlerde sık görülür. Güneş + süt ürünleri tüketimini artırmayı dene. ☀️" },
                ].map(({ q, a }, i) => (
                  <div key={i} style={{ marginBottom: "1rem" }}>
                    <div style={{ background: "rgba(107,127,94,0.2)", borderRadius: "12px 12px 4px 12px", padding: "0.6rem 1rem", fontFamily: "sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.9)", marginBottom: "0.4rem", display: "inline-block", maxWidth: "80%" }}>{q}</div>
                    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "4px 12px 12px 12px", padding: "0.6rem 1rem", fontFamily: "sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{a}</div>
                  </div>
                ))}
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                  <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "0.6rem 1rem", fontFamily: "sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}>Soru sor...</div>
                  <div style={{ background: "#6B7F5E", borderRadius: 8, padding: "0.6rem 1rem", fontFamily: "sans-serif", fontSize: "0.8rem", color: "white" }}>↑</div>
                </div>
              </div>
            </div>

            {/* Features grid */}
            <div className="tech-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1rem" }}>
              {t.subFeatures.map((f) => (
                <div key={f.t} style={{ background: "white", borderRadius: 14, padding: "1.5rem", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", display: "flex", gap: "1rem", alignItems: "start" }}>
                  <span style={{ fontSize: "1.75rem" }}>{f.icon}</span>
                  <div>
                    <div style={{ fontFamily: "sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.4rem" }}>{f.t}</div>
                    <p style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "#7A7A7A", lineHeight: 1.6, margin: 0 }}>{f.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
              <div style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", fontFamily: "sans-serif", fontSize: "0.78rem", fontWeight: 600, padding: "0.4rem 1rem", borderRadius: 20 }}>{t.subTech}</div>
              <div style={{ background: "rgba(234,179,8,0.1)", color: "#854d0e", fontFamily: "sans-serif", fontSize: "0.78rem", fontWeight: 600, padding: "0.4rem 1rem", borderRadius: 20 }}>⏳ {t.subStatus}</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
