"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function InstagramYolculukPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg,#4a1942,#831843)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", marginBottom: "2rem" }}>
              <ArrowLeft size={13} /> Blog
            </Link>
            <div style={{ display: "inline-block", background: "rgba(236,72,153,0.25)", color: "#f9a8d4", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", marginBottom: "1.25rem" }}>Sosyal Medya</div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.25rem" }}>Instagram&apos;da 5K Takipçi: Yolculuğum ve Stratejim</h1>
            <div style={{ display: "flex", gap: "1.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Calendar size={12} /> 5 Mayıs 2026</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Clock size={12} /> 8 dk okuma</span>
            </div>
          </div>
        </div>

        <article style={{ maxWidth: 740, margin: "0 auto", padding: "4rem 2rem" }}>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: "#444", marginBottom: "2rem", fontStyle: "italic" }}>
            Hiçbir zaman &ldquo;ünlü olmak istiyorum&rdquo; diye başlamadım. İnsanlara yardımcı olmak istedim. Takipçiler bunun sonucu geldi.
          </p>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            @kereminsagliklidunyasi hesabını 2023&apos;te açtım. İlk gönderi ne mi aldı? 12 beğeni. Hepsi akrabalardan. Ama vazgeçmedim.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>İçerik Stratejim</h2>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1rem", fontFamily: "sans-serif" }}>
            Gençlere yönelik, basit ve uygulanabilir sağlık içerikleri. Karmaşık bilimsel terimler yok — 12 yaşında bir çocuğun anlayabileceği dilde.
          </p>
          <div style={{ background: "#EBE6DF", borderRadius: 12, padding: "1.5rem 2rem", margin: "2rem 0" }}>
            <div style={{ fontWeight: 600, marginBottom: "1rem", fontFamily: "sans-serif" }}>İçerik Türlerim</div>
            {[
              { emoji: "🥗", t: "Sağlıklı Tarifler", a: "%35" },
              { emoji: "💪", t: "Egzersiz İpuçları", a: "%25" },
              { emoji: "🧠", t: "Zihinsel Sağlık", a: "%25" },
              { emoji: "💧", t: "Beslenme & Hidrasyon", a: "%15" },
            ].map(({ emoji, t, a }) => (
              <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 0", borderBottom: "1px solid rgba(0,0,0,0.06)", fontFamily: "sans-serif", fontSize: "0.88rem" }}>
                <span>{emoji} {t}</span>
                <span style={{ color: "#6B7F5E", fontWeight: 600 }}>{a}</span>
              </div>
            ))}
          </div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>Büyümenin Sırrı</h2>
          <p style={{ lineHeight: 1.9, color: "#555", fontFamily: "sans-serif" }}>
            Tutarlılık. Her hafta en az 3 gönderi. Hiç atlamadan. Takipçiler bunu fark etti. Güvenilir olmak, viral olmaktan daha önemli.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
