"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function TypescriptNedenPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F5F0EB", minHeight: "100vh", paddingTop: "5rem" }}>
        <div style={{ background: "linear-gradient(135deg,#1e1b4b,#312e81)", color: "white", padding: "5rem 2rem 4rem" }}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.82rem", marginBottom: "2rem" }}>
              <ArrowLeft size={13} /> Blog
            </Link>
            <div style={{ display: "inline-block", background: "rgba(99,102,241,0.3)", color: "#c7d2fe", padding: "0.25rem 0.75rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.75rem", marginBottom: "1.25rem" }}>Yazılım</div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.25rem" }}>Neden TypeScript? JavaScript ile Farkım</h1>
            <div style={{ display: "flex", gap: "1.5rem", color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Calendar size={12} /> 10 Nisan 2026</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><Clock size={12} /> 5 dk okuma</span>
            </div>
          </div>
        </div>

        <article style={{ maxWidth: 740, margin: "0 auto", padding: "4rem 2rem" }}>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.9, color: "#444", marginBottom: "2rem", fontStyle: "italic" }}>
            JavaScript&apos;i öğrendikten 6 ay sonra TypeScript&apos;e geçtim. Ve bir daha geriye bakmadım.
          </p>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            TypeScript ilk başta tuhaf geliyor. Neden her şeyin tipini yazmak zorundayım ki? JavaScript zaten çalışıyor diyorsunuz. Ben de böyle düşünüyordum.
          </p>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, margin: "2.5rem 0 1rem" }}>Farkı Ne Zaman Anladım?</h2>
          <p style={{ lineHeight: 1.9, color: "#555", marginBottom: "1.5rem", fontFamily: "sans-serif" }}>
            drmvolkandemir.com projesinde bir hata vardı. JavaScript&apos;te bunu bulmam çok zaman alırdı. TypeScript editörde kırmızı çizgiyle gösterdi. 10 saniyede düzelttim.
          </p>
          <div style={{ background: "#1E1E1E", borderRadius: 12, padding: "1.5rem 2rem", margin: "2rem 0", fontFamily: "monospace", fontSize: "0.85rem" }}>
            <div style={{ color: "#7dd3fc", marginBottom: "0.5rem" }}>{"// JavaScript - hata yok ama çalışmaz"}</div>
            <div style={{ color: "#f8fafc" }}>{"const age = '12';"}</div>
            <div style={{ color: "#f8fafc" }}>{"console.log(age + 5); // '125' !!!"}</div>
            <div style={{ color: "#7dd3fc", marginTop: "1rem", marginBottom: "0.5rem" }}>{"// TypeScript - hata yakalar"}</div>
            <div style={{ color: "#f8fafc" }}>{"const age: number = 12;"}</div>
            <div style={{ color: "#ef4444" }}>{"// age = '12'; // Error!"}</div>
          </div>
          <p style={{ lineHeight: 1.9, color: "#555", fontFamily: "sans-serif" }}>
            Bir de şunu söyleyeyim: TypeScript öğrenmek JavaScript&apos;i daha iyi anlamanızı sağlıyor. Neden böyle çalıştığını anlamak önemli.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
