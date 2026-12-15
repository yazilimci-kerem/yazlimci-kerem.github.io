"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";

const POSTS_TR = [
  { id: "genc-yazilimci", title: "Genç Yazılımcı Olmak: Zorluklarım ve Öğrendiklerim", date: "14 Aralık 2026", tag: "Kişisel", readTime: "5 dk", excerpt: "12 yaşında kod yazmak hem heyecan verici hem korkutucu. Öğrenirken yapılan hataların aslında ne kadar değerli olduğunu ve bu yolda karşılaştığım zorlukları anlatıyorum.", color: "#6B7F5E" },
  { id: "nextjs-deneyim", title: "Next.js ile İlk Gerçek Proje Deneyimim", date: "2 Kasım 2026", tag: "Teknoloji", readTime: "7 dk", excerpt: "drmvolkandemir.com projesini geliştirirken karşılaştığım zorluklar, öğrendiklerim ve Next.js'in gücünü ilk kez gerçek bir projede deneyimlemek nasıl bir his.", color: "#4A5A40" },
  { id: "saglik-uretkenlik", title: "Sağlıklı Yaşam ve Üretkenlik: İkisi Neden Birlikte?", date: "18 Ekim 2026", tag: "Sağlık", readTime: "4 dk", excerpt: "Kod yazarken sağlıklı beslenmek ve düzenli egzersiz yapmak verimliliğimi nasıl artırdı. Zihin-beden bağlantısını genç bir yazılımcı perspektifinden ele alıyorum.", color: "#8FA07E" },
  { id: "typescript-neden", title: "Neden TypeScript? Bir Öğrencinin Gözünden", date: "5 Eylül 2026", tag: "Teknoloji", readTime: "6 dk", excerpt: "JavaScript'ten TypeScript'e geçiş süreci ve bu geçişin bana kattıkları. Tip güvenliğinin büyük projelerde ne kadar kritik olduğunu keşfettiğim an.", color: "#6B7F5E" },
];

const POSTS_EN = [
  { id: "genc-yazilimci", title: "Being a Young Developer: My Challenges and Lessons", date: "December 14, 2026", tag: "Personal", readTime: "5 min", excerpt: "Coding at 12 is both exciting and scary. I share how valuable the mistakes made while learning really are, and the challenges I've faced along the way.", color: "#6B7F5E" },
  { id: "nextjs-deneyim", title: "My First Real Project Experience with Next.js", date: "November 2, 2026", tag: "Technology", readTime: "7 min", excerpt: "The challenges I faced while developing drmvolkandemir.com, what I learned, and what it feels like to experience the power of Next.js in a real project for the first time.", color: "#4A5A40" },
  { id: "saglik-uretkenlik", title: "Healthy Living and Productivity: Why Together?", date: "October 18, 2026", tag: "Health", readTime: "4 min", excerpt: "How eating healthy and exercising regularly while coding increased my productivity. I look at the mind-body connection from a young developer's perspective.", color: "#8FA07E" },
  { id: "typescript-neden", title: "Why TypeScript? From a Student's Perspective", date: "September 5, 2026", tag: "Technology", readTime: "6 min", excerpt: "The transition from JavaScript to TypeScript and what it added to me. The moment I discovered how critical type safety is in large projects.", color: "#6B7F5E" },
];

const T = {
  tr: { label: "Blog", h1: "Düşüncelerim", sub: "Teknoloji, sağlıklı yaşam ve genç bir yazılımcının gözünden hayat hakkında yazıyorum.", featured: "Öne Çıkan", read: "okuma" },
  en: { label: "Blog", h1: "My Thoughts", sub: "I write about technology, healthy living and life from a young developer's perspective.", featured: "Featured", read: "read" },
};

export default function BlogPage() {
  const { lang } = useLang();
  const mob = useIsMobile();
  const t = T[lang];
  const POSTS = lang === "tr" ? POSTS_TR : POSTS_EN;

  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />

      <section style={{ padding: "8rem 2rem 4rem", maxWidth: 900, margin: "0 auto" }}>
        <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>{t.label}</p>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.5rem)", fontWeight: 400, marginBottom: "1rem" }}>{t.h1}</h1>
        <p style={{ fontFamily: "sans-serif", fontSize: "1rem", color: "#7A7A7A", lineHeight: 1.7 }}>{t.sub}</p>
      </section>

      <section style={{ padding: "0 2rem 2rem", maxWidth: 900, margin: "0 auto" }}>
        <Link href={`/blog/${POSTS[0].id}`} style={{ textDecoration: "none", display: "block" }}>
          <div style={{ background: "#2C2C2C", borderRadius: 24, padding: "3rem", color: "white", position: "relative" as const, overflow: "hidden", cursor: "pointer" }}>
            <div style={{ position: "absolute" as const, top: -40, right: -40, width: 200, height: 200, background: "rgba(107,127,94,0.15)", borderRadius: "50%" }} />
            <span style={{ background: "#6B7F5E", color: "white", padding: "0.25rem 0.65rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{t.featured}</span>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 400, margin: "1rem 0 0.75rem", lineHeight: 1.3, maxWidth: 600 }}>{POSTS[0].title}</h2>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, maxWidth: 500, marginBottom: "1.5rem" }}>{POSTS[0].excerpt}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>{POSTS[0].date}</span>
              <span style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>·</span>
              <span style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>{POSTS[0].readTime} {t.read}</span>
            </div>
          </div>
        </Link>
      </section>

      <section style={{ padding: "1rem 2rem 6rem", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.25rem" }}>
          {POSTS.slice(1).map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
              <article style={{ background: "white", borderRadius: 16, padding: "1.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", boxShadow: "0 2px 20px rgba(0,0,0,0.04)", cursor: "pointer", borderLeft: `4px solid ${post.color}` }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)"; }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.6rem" }}>
                    <span style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.2rem 0.6rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{post.tag}</span>
                    <span style={{ fontFamily: "sans-serif", fontSize: "0.75rem", color: "#7A7A7A" }}>{post.readTime} {t.read}</span>
                  </div>
                  <h3 style={{ fontFamily: "sans-serif", fontSize: "1rem", fontWeight: 600, marginBottom: "0.4rem", color: "#1A1A1A" }}>{post.title}</h3>
                  <p style={{ fontFamily: "sans-serif", fontSize: "0.82rem", color: "#7A7A7A", lineHeight: 1.6 }}>{post.excerpt}</p>
                </div>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column" as const, alignItems: "flex-end", gap: "1rem" }}>
                  <span style={{ fontFamily: "sans-serif", fontSize: "0.75rem", color: "#7A7A7A", whiteSpace: "nowrap" as const }}>{post.date}</span>
                  <div style={{ width: 36, height: 36, background: "rgba(107,127,94,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7F5E" }}>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
