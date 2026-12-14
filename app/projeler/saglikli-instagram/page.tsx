"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ExternalLink, Calendar, User, Share2 } from "lucide-react";

export default function SaglikliInstagramPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        {/* Hero */}
        <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <Link href="/projeler" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", marginBottom: "2rem" }}>
              <ArrowLeft size={14} /> Tüm Projeler
            </Link>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" as const }}>
              {["Instagram", "İçerik", "Sağlık", "Sosyal Medya"].map((t) => (
                <span key={t} style={{ background: "rgba(131,58,180,0.3)", color: "#c77dff", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem" }}>{t}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1rem" }}>Kerem&apos;in Sağlıklı Dünyası</h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 600 }}>
              Instagram&apos;da kurduğum sağlık ve wellness içerik platformu. Gençlere yönelik sağlıklı yaşam ipuçları, beslenme önerileri ve motivasyon içerikleri.
            </p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>
                <Calendar size={14} /> 2023
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.82rem" }}>
                <User size={14} /> Solo Proje
              </div>
              <a href="https://www.instagram.com/kereminsagliklidunyasi" target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#c77dff", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                Instagram&apos;da Takip Et <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "4rem 2rem" }}>
          {/* Mockup */}
          <div style={{ background: "#1E1E1E", borderRadius: 16, overflow: "hidden", marginBottom: "4rem", boxShadow: "0 24px 80px rgba(0,0,0,0.25)" }}>
            <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "0.5rem", alignItems: "center" }}>
              {["#FF5F57","#FEBC2E","#28C840"].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
              <Share2 size={14} style={{ color: "rgba(255,255,255,0.3)", marginLeft: "0.75rem" }} />
              <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontSize: "0.75rem" }}>instagram.com/kereminsagliklidunyasi</span>
            </div>
            <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
              {/* Fake Instagram grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "3px" }}>
                {[
                  { bg: "linear-gradient(135deg,#2ecc71,#27ae60)", emoji: "🥗", text: "Sağlıklı Tarifler" },
                  { bg: "linear-gradient(135deg,#3498db,#2980b9)", emoji: "💪", text: "Egzersiz" },
                  { bg: "linear-gradient(135deg,#e74c3c,#c0392b)", emoji: "❤️", text: "Motivasyon" },
                  { bg: "linear-gradient(135deg,#f39c12,#e67e22)", emoji: "🧘", text: "Meditasyon" },
                  { bg: "linear-gradient(135deg,#9b59b6,#8e44ad)", emoji: "😴", text: "Uyku" },
                  { bg: "linear-gradient(135deg,#1abc9c,#16a085)", emoji: "💧", text: "Hidrasyon" },
                ].map(({ bg, emoji, text }) => (
                  <div key={text} style={{ background: bg, aspectRatio: "1", borderRadius: 4, display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", gap: "0.4rem" }}>
                    <span style={{ fontSize: "1.5rem" }}>{emoji}</span>
                    <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.8)", textAlign: "center" as const, padding: "0 4px" }}>{text}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "space-between", padding: "0 0.5rem", color: "rgba(255,255,255,0.4)", fontSize: "0.78rem" }}>
                <span>5K+ Takipçi</span>
                <span>50+ Gönderi</span>
                <span>12K+ Erişim/Hafta</span>
              </div>
            </div>
          </div>

          {/* Video */}
          <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>Tanıtım Videosu</h2>
            <div style={{ position: "relative", paddingBottom: "56.25%", background: "#1E1E1E", borderRadius: 16, overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" as const, gap: "1rem" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(199,125,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid rgba(199,125,255,0.3)" }}>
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
                Instagram hesabımı gençlerin sağlıklı yaşam konusunda doğru bilgiye ulaşabileceği bir platform haline getirdim. İçerikleri kendim araştırıp tasarlıyorum.
              </p>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.92rem", lineHeight: 1.8, color: "#555" }}>
                5 binden fazla kişinin takip ettiği bu hesapta sağlık, spor ve beslenme içerikleri paylaşıyorum. Her gönderi için görsel tasarımını da kendim yapıyorum.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 400, marginBottom: "1.25rem" }}>İstatistikler</h2>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
                {[
                  { l: "Platform", v: "Instagram" },
                  { l: "Takipçi", v: "5.000+" },
                  { l: "İçerik Türü", v: "Sağlık & Wellness" },
                  { l: "Durum", v: "Aktif" },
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
