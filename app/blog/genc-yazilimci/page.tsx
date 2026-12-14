"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function GencYazilimciPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg,#1E2A1A,#2D3D26)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", marginBottom: "2rem" }}>
              <ArrowLeft size={13} /> Blog
            </Link>
            <div style={{ display: "inline-block", background: "rgba(107,127,94,0.3)", color: "#A8C49A", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", marginBottom: "1.25rem" }}>Kişisel Gelişim</div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.25rem" }}>12 Yaşında Yazılımcı Olmak: Zorluklarım ve Öğrendiklerim</h1>
            <div style={{ display: "flex", gap: "1.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Calendar size={12} /> 15 Ocak 2026</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Clock size={12} /> 6 dk okuma</span>
            </div>
          </div>
        </div>

        <article style={{ maxWidth: 740, margin: "0 auto", padding: "4rem 2rem" }}>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: "#444", marginBottom: "2rem", fontStyle: "italic" }}>
            Çoğu arkadaşım oyun oynuyor, ben ise kod yazıyorum. Aynı yaşta olmak ama tamamen farklı bir dünyada yaşamak...
          </p>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            11 yaşında ilk HTML sayfamı yazdığımda ne yaptığımı tam olarak anlamıyordum. &ldquo;Merhaba Dünya&rdquo; yazdırdım ve sayfada gördüm. O an bir şeylerin değiştiğini hissettim.
          </p>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            Zorlu kısımlar mı? Tabii ki çok var. Sınıf arkadaşlarım oyun oynamak istediğinde ben bilgisayarın başında bir hatayı çözmeye çalışıyorum. &ldquo;Stack Overflow nedir?&rdquo; diye soranlar bile var aramda.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>En Büyük Zorluk: Yalnız Öğrenmek</h2>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            Türkiye&apos;de benim yaşımda yazılım öğrenen çok az kişi var. Bu yüzden İngilizce kaynaklara, YouTube videolarına ve dokümantasyonlara yöneldim. İngilizcem de bu sayede gelişti.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>Öğrendiklerim</h2>
          <ul style={{ lineHeight: 1.9, color: "#555", fontFamily: "sans-serif", paddingLeft: "1.5rem", marginBottom: "1.5rem" }}>
            <li style={{ marginBottom: "0.5rem" }}>Hata yapmak öğrenmenin parçası — utanılacak bir şey değil</li>
            <li style={{ marginBottom: "0.5rem" }}>Küçük adımlarla büyük işler yapılabiliyor</li>
            <li style={{ marginBottom: "0.5rem" }}>Sabırlı olmak, zeki olmaktan daha önemli</li>
            <li>Her kod satırı bir öncekinden daha iyi yazılabilir</li>
          </ul>
          <p style={{ lineHeight: 1.9, color: "#555", fontFamily: "sans-serif" }}>
            12 yaşındayım ve babam için gerçek bir web sitesi yaptım. Bu benim için en büyük motivasyon kaynağı. Önümüzdeki yıllarda neler yapabileceğimi düşünmek beni heyecanlandırıyor.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
