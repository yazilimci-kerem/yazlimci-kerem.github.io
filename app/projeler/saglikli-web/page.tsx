"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ExternalLink, Calendar, User } from "lucide-react";

export default function SaglikliWebPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        {/* Hero */}
        <div style={{ background: "linear-gradient(135deg, #0d2137 0%, #163046 100%)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", marginBottom: "2rem" }}>
              <ArrowLeft size={14} /> Tüm Projeler
            </Link>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" as const }}>
              {["Next.js", "Vercel", "Sağlık", "Web App"].map((t) => (
                <span key={t} style={{ background: "rgba(45,152,218,0.3)", color: "#74c0fc", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem" }}>{t}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1rem" }}>kereminsagliklidunyasi.vercel.app</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 600 }}>
              Sağlıklı yaşam içeriklerini web ortamına taşıdığım platform. Instagram hesabının web uzantısı olarak geliştirilen bu site makaleler, tarifler ve sağlık rehberleri sunuyor.
            </p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>
                <Calendar size={14} /> 2024
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>
                <User size={14} /> Solo Proje
              </div>
              <a href="https://kereminsagliklidunyasi.vercel.app" target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#74c0fc", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                Siteyi Ziyaret Et <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "4rem 2rem" }}>
          {/* Mockup */}
          <div style={{ background: "#1E1E1E", borderRadius: 16, overflow: "hidden", marginBottom: "4rem", boxShadow: "0 24px 80px rgba(0,0,0,0.25)" }}>
            <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "0.5rem", alignItems: "center" }}>
              {["#FF5F57","#FEBC2E","#28C840"].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
              <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontSize: "0.75rem", marginLeft: "0.75rem" }}>kereminsagliklidunyasi.vercel.app</span>
            </div>
            <div style={{ padding: "2.5rem", fontFamily: "sans-serif" }}>
              {/* Fake website layout */}
              <div style={{ background: "linear-gradient(135deg,#0d2137,#163046)", borderRadius: 10, padding: "2rem", marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#74c0fc", marginBottom: "0.5rem" }}>Kerem&apos;in Sağlıklı Dünyası</div>
                <div style={{ fontSize: "1.3rem", color: "white", fontWeight: 600, marginBottom: "0.5rem" }}>Genç yaşta sağlıklı yaşam</div>
                <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>Beslenme · Spor · Zihinsel Sağlık</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
                {["🥗 Sağlıklı Tarifler", "🏃 Egzersiz Rehberi", "🧠 Zihin & Ruh"].map((item) => (
                  <div key={item} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "1rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.6)" }}>{item}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Video */}
          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>Tanıtım Videosu</h2>
            <div style={{ position: "relative", paddingBottom: "56.25%", background: "#1E1E1E", borderRadius: 16, overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" as const, gap: "1rem" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(116,192,252,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid rgba(116,192,252,0.3)" }}>
                  <span style={{ fontSize: "1.5rem" }}>▶</span>
                </div>
                <span style={{ color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>Tanıtım videosu yakında yüklenecek</span>
              </div>
            </div>
          </div>

          {/* Bio + Details */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>Bu Proje Hakkında</h2>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555", marginBottom: "1rem" }}>
                Instagram hesabımın içeriklerini daha geniş bir kitleye ulaştırmak için bu web sitesini geliştirdim. Makaleler, tarifler ve rehberler burada ayrıntılı şekilde yer alıyor.
              </p>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555" }}>
                Next.js ile geliştirilen bu site Vercel üzerinde host ediliyor. SEO dostu yapısı sayesinde arama motorlarında kolayca bulunabiliyor.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>Teknik Detaylar</h2>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
                {[
                  { l: "Framework", v: "Next.js" },
                  { l: "Hosting", v: "Vercel" },
                  { l: "İçerik", v: "Blog, Tarifler, Rehber" },
                  { l: "Durum", v: "Canlı & Aktif" },
                ].map(({ l, v }) => (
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
