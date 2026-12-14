"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Code2, Heart, Zap, BookOpen, Globe, Coffee } from "lucide-react";

const SKILLS = [
  { cat: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { cat: "Backend", items: ["Node.js", "REST API", "Vercel"] },
  { cat: "Araçlar", items: ["Git", "GitHub", "Figma", "VS Code"] },
];

const TIMELINE = [
  { year: "2024", title: "drmvolkandemir.com", desc: "Aile büyüğüm için profesyonel sağlık web sitesi geliştirdim." },
  { year: "2023", title: "Kerem'in Sağlıklı Dünyası", desc: "Instagram ve Vercel'de sağlık platformunu kurdum, 5K+ takipçiye ulaştım." },
  { year: "2022", title: "İlk Web Projeleri", desc: "HTML, CSS ve JavaScript öğrenerek ilk web sitelerimi yayınladım." },
  { year: "2021", title: "Kod Yolculuğu", desc: "7 yaşında başladığım merakı, 2021'de ciddiye alarak öğrenmeye koyuldum." },
];

export default function HakkimdaPage() {
  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />

      {/* HERO */}
      <section style={{ padding: "8rem 2rem 5rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          {/* Photo */}
          <div style={{ position: "relative" as const, height: 500 }}>
            <div style={{ position: "absolute" as const, inset: 0, background: "rgba(107,127,94,0.08)", borderRadius: 32, transform: "rotate(-2deg)" }} />
            <div style={{ position: "relative" as const, height: "100%", borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.1)" }}>
              <Image
                src="/kerem.webp"
                alt="Kerem Demir"
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
                unoptimized
                priority
              />
            </div>
          </div>

          {/* Text */}
          <div>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>
              Hakkımda
            </p>
            <h1 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.5rem" }}>
              Kod yazan,<br />düşünen, <span style={{ color: "#6B7F5E" }}>üreten.</span>
            </h1>
            <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#5A5A5A", marginBottom: "1.25rem" }}>
              2014 yılında İstanbul'da doğdum. Küçük yaşlardan itibaren teknolojiye ve bilgisayarlara olan merakım beni yazılım dünyasına çekti. İlk kodlarımı yazdığımda hissettiğim o büyü, her yeni projeye başladığımda içimde canlı.
            </p>
            <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#5A5A5A", marginBottom: "1.25rem" }}>
              Web geliştirme, uygulama tasarımı ve kullanıcı deneyimi üzerine yoğunlaşıyorum. Next.js ve TypeScript ile gerçek dünya sorunlarına çözümler üretmek benim için sadece bir meslek değil, bir tutku.
            </p>
            <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#5A5A5A" }}>
              Kod yazmanın yanı sıra sağlıklı yaşama da büyük önem veriyorum. Sağlıklı bir beden güçlü bir zihin demektir — bu inançla hem yazılımda hem de sağlıkta ilerliyorum.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: "4rem 2rem", background: "rgba(107,127,94,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2.5rem", textAlign: "center" as const }}>Değerlerim</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
            {[
              { icon: <Code2 size={22} />, title: "Kaliteli Kod", desc: "Temiz, okunabilir ve sürdürülebilir kod yazmak her zaman önceliğim." },
              { icon: <Heart size={22} />, title: "Kullanıcı Odaklı", desc: "Her ürünü kullananların deneyimini merkeze alarak tasarlıyorum." },
              { icon: <Zap size={22} />, title: "Sürekli Öğrenme", desc: "Teknoloji değişiyor; ben de onunla birlikte her gün yeni şeyler öğreniyorum." },
              { icon: <Globe size={22} />, title: "Küresel Bakış", desc: "Küçük bir şehirden dünyaya açılan dijital ürünler hayal ediyorum." },
              { icon: <BookOpen size={22} />, title: "Araştırmacı", desc: "Bir problemi çözmeden önce onu derinlemesine anlamaya çalışıyorum." },
              { icon: <Coffee size={22} />, title: "Azimli", desc: "Zorluklardan kaçmıyorum — her engel yeni bir şey öğrenmek için fırsat." },
            ].map((v) => (
              <div key={v.title} style={{ background: "white", borderRadius: 16, padding: "1.5rem", boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
                <div style={{ color: "#6B7F5E", marginBottom: "0.75rem" }}>{v.icon}</div>
                <h3 style={{ fontFamily: "sans-serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.5rem" }}>{v.title}</h3>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.82rem", color: "#7A7A7A", lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section style={{ padding: "5rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2.5rem" }}>Teknolojiler</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem" }}>
          {SKILLS.map((s) => (
            <div key={s.cat}>
              <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 600, marginBottom: "1rem" }}>
                {s.cat}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.5rem" }}>
                {s.items.map((item) => (
                  <span key={item} style={{ background: "white", border: "1px solid rgba(107,127,94,0.2)", color: "#4A4A4A", padding: "0.3rem 0.8rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.8rem" }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ padding: "4rem 2rem 6rem", background: "rgba(107,127,94,0.04)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2.5rem" }}>Yolculuğum</h2>
          <div style={{ position: "relative" as const }}>
            <div style={{ position: "absolute" as const, left: 56, top: 0, bottom: 0, width: 2, background: "rgba(107,127,94,0.15)" }} />
            {TIMELINE.map((t, i) => (
              <div key={t.year} style={{ display: "flex", gap: "1.5rem", marginBottom: i < TIMELINE.length - 1 ? "2rem" : 0, alignItems: "start" }}>
                <div style={{ width: 56, textAlign: "right" as const, fontFamily: "sans-serif", fontSize: "0.8rem", color: "#6B7F5E", fontWeight: 600, paddingTop: "0.2rem", flexShrink: 0 }}>
                  {t.year}
                </div>
                <div style={{ width: 10, height: 10, background: "#6B7F5E", borderRadius: "50%", marginTop: 6, flexShrink: 0, position: "relative" as const, zIndex: 1 }} />
                <div style={{ paddingLeft: "0.5rem" }}>
                  <div style={{ fontFamily: "sans-serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.3rem" }}>{t.title}</div>
                  <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A", lineHeight: 1.6 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
