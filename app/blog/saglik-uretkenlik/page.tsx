"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function SaglikUretkenlikPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg,#1a2e1a,#2e4a1a)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", marginBottom: "2rem" }}>
              <ArrowLeft size={13} /> Blog
            </Link>
            <div style={{ display: "inline-block", background: "rgba(74,222,128,0.2)", color: "#86efac", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", marginBottom: "1.25rem" }}>Sağlık & Üretkenlik</div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.25rem" }}>Sağlıklı Yaşam ve Kod Yazma: İkisini Birden Nasıl Yapıyorum?</h1>
            <div style={{ display: "flex", gap: "1.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Calendar size={12} /> 20 Şubat 2026</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Clock size={12} /> 5 dk okuma</span>
            </div>
          </div>
        </div>

        <article style={{ maxWidth: 740, margin: "0 auto", padding: "4rem 2rem" }}>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: "#444", marginBottom: "2rem", fontStyle: "italic" }}>
            İnsanlar genelde &ldquo;yazılımcılar hiç spor yapmaz&rdquo; der. Ben bunu değiştirmek istiyorum.
          </p>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            Hem sağlık içerikleri üretiyorum hem de kod yazıyorum. Bu iki dünya birbirini çok güzel tamamlıyor aslında. İkisi de disiplin, sabır ve sürekli öğrenme gerektiriyor.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>Günlük Rutinim</h2>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1rem", fontFamily: "sans-serif" }}>Sabahları okul öncesi 20 dakika hareket ediyorum. Öğleden sonra ders bitince kod zamanı. Akşamları ise sağlık içerikleri için araştırma yapıyorum.</p>
          <div style={{ background: "#EBE6DF", borderRadius: 12, padding: "1.5rem 2rem", margin: "2rem 0" }}>
            <div style={{ fontWeight: 600, marginBottom: "1rem", fontFamily: "sans-serif" }}>Haftalık Plan</div>
            {[
              { g: "Pzt/Çar/Cum", a: "Egzersiz + Kod (2 saat)" },
              { g: "Sal/Per", a: "Sağlık içerik üretimi" },
              { g: "Haf. sonu", a: "Proje geliştirme" },
            ].map(({ g, a }) => (
              <div key={g} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid rgba(0,0,0,0.06)", fontFamily: "sans-serif", fontSize: "0.88rem" }}>
                <span style={{ color: "#6B7F5E", fontWeight: 600 }}>{g}</span>
                <span style={{ color: "#555" }}>{a}</span>
              </div>
            ))}
          </div>
          <p style={{ lineHeight: 1.9, color: "#555", fontFamily: "sans-serif" }}>
            Bir şeyi söyleyeyim: spor yapınca kod da daha iyi geliyor. Beyin oksijen alınca yaratıcılık artıyor. Bunu deneyimleyerek öğrendim.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
