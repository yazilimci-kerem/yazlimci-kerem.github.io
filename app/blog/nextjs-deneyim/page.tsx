"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function NextjsDeneyimPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg,#0f172a,#1e293b)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", marginBottom: "2rem" }}>
              <ArrowLeft size={13} /> Blog
            </Link>
            <div style={{ display: "inline-block", background: "rgba(99,102,241,0.3)", color: "#a5b4fc", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", marginBottom: "1.25rem" }}>Yazılım</div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.25rem" }}>Next.js ile İlk Gerçek Proje: Neler Öğrendim?</h1>
            <div style={{ display: "flex", gap: "1.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Calendar size={12} /> 2 Mart 2026</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Clock size={12} /> 7 dk okuma</span>
            </div>
          </div>
        </div>

        <article style={{ maxWidth: 740, margin: "0 auto", padding: "4rem 2rem" }}>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: "#444", marginBottom: "2rem", fontStyle: "italic" }}>
            React öğrenirken &ldquo;Next.js nedir?&rdquo; diye merak ettim. Bir baktım, bambaşka bir dünya açılmış.
          </p>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            drmvolkandemir.com projesini yaparken ilk kez gerçek anlamda Next.js kullandım. Daha önce YouTube&apos;dan izlemiş, birkaç tutorial yapmıştım ama gerçek bir proje çok farklı.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>App Router mu, Pages Router mu?</h2>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            Bu soruyla çok uğraştım. Eski tutorial&apos;lar Pages Router gösteriyor ama yeni dokümantasyon App Router diyor. App Router&apos;ı seçtim — daha modern ve dosya yapısı daha mantıklı.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>En Çok Zaman Alan Şey: Deployment</h2>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            Kodu yazmak kolaydı. Vercel&apos;e atmak daha da kolaydı. Ama GitHub Pages&apos;e static export yapmak... orası biraz karmaşık oldu. <code style={{ background: "#e8e0d8", padding: "0.1rem 0.4rem", borderRadius: 4, fontSize: "0.85rem" }}>output: &quot;export&quot;</code> ayarını keşfetmem bir hafta sürdü.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>Tavsiyelerim</h2>
          <ul style={{ lineHeight: 1.9, color: "#555", fontFamily: "sans-serif", paddingLeft: "1.5rem" }}>
            <li style={{ marginBottom: "0.5rem" }}>Resmi dokümantasyonu okuyun — Next.js&apos;inki gerçekten iyi</li>
            <li style={{ marginBottom: "0.5rem" }}>Önce küçük bir proje deneyin, sonra büyük</li>
            <li>TypeScript&apos;i hemen öğrenin — sonradan eklemek zor</li>
          </ul>
        </article>
      </main>
      <Footer />
    </>
  );
}
