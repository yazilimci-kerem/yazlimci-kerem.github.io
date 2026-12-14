"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ExternalLink, Calendar, Tag, User } from "lucide-react";

export default function DrmVolkanPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        {/* Hero */}
        <div style={{ background: "linear-gradient(135deg, #1E2A1A 0%, #2D3D26 100%)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", marginBottom: "2rem" }}>
              <ArrowLeft size={14} /> Tüm Projeler
            </Link>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" as const }}>
              {["Next.js", "TypeScript", "Sağlık", "Web Sitesi"].map((t) => (
                <span key={t} style={{ background: "rgba(107,127,94,0.3)", color: "#A8C49A", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem" }}>{t}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1rem" }}>drmvolkandemir.com</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 600 }}>
              Babam Dr. Volkan Demir için tasarladığım profesyonel tıp web sitesi. Hasta randevu sistemi, uzmanlık alanları ve modern sağlık içerikleriyle donatılmış.
            </p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>
                <Calendar size={14} /> 2024
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>
                <User size={14} /> Solo Proje
              </div>
              <a href="https://drmvolkandemir.com" target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#6B7F5E", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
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
              <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontSize: "0.75rem", marginLeft: "0.75rem" }}>drmvolkandemir.com</span>
            </div>
            <div style={{ padding: "2.5rem", fontFamily: "sans-serif" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                <div>
                  <div style={{ background: "linear-gradient(135deg,#1a2e18,#243d20)", borderRadius: 12, padding: "2rem", color: "white" }}>
                    <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", marginBottom: "0.75rem" }}>Dr. Volkan Demir</div>
                    <div style={{ fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.3, marginBottom: "0.5rem" }}>Uzman Hekim</div>
                    <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>Randevu almak için formu doldurun</div>
                    <div style={{ marginTop: "1.5rem", background: "#6B7F5E", borderRadius: 8, padding: "0.75rem 1.25rem", fontSize: "0.85rem", textAlign: "center" as const, cursor: "pointer" }}>Randevu Al</div>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
                  {["Uzmanlık Alanları", "Hizmetler", "Hasta Yorumları", "İletişim"].map((item) => (
                    <div key={item} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "1rem 1.25rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.65)" }}>{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video */}
          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>Tanıtım Videosu</h2>
            <div style={{ position: "relative", paddingBottom: "56.25%", background: "#1E1E1E", borderRadius: 16, overflow: "hidden" }}>
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="drmvolkandemir.com tanıtım"
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p style={{ marginTop: "1rem", color: "#888", fontFamily: "sans-serif", fontSize: "0.82rem" }}>Proje geliştirme sürecini anlatan kısa tanıtım videosu yakında yüklenecek.</p>
          </div>

          {/* Bio + Details */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>Bu Proje Hakkında</h2>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555", marginBottom: "1rem" }}>
                Bu proje benim için çok özel çünkü babam için yaptım. Dr. Volkan Demir&apos;in hastalarının kolayca bilgiye ulaşabilmesi, randevu alabilmesi ve güven hissedebilmesi için tasarladım.
              </p>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555" }}>
                Next.js ve TypeScript kullandım çünkü bir doktor sitesinin hem hızlı hem de güvenilir olması gerekiyor. SEO optimizasyonu sayesinde Google&apos;da üst sıralarda görünüyor.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>Teknik Detaylar</h2>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
                {[
                  { l: "Framework", v: "Next.js + TypeScript" },
                  { l: "Hosting", v: "Vercel" },
                  { l: "Özellikler", v: "SEO, Hız Optimizasyonu" },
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
