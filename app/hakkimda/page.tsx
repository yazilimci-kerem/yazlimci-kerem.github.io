"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Code2, Heart, Zap, BookOpen, Globe, Coffee } from "lucide-react";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";

const T = {
  tr: {
    label: "Hakkımda",
    h1: ["Kod yazan,", "düşünen, ", "üreten."],
    bio1: "2014 yılında İstanbul'da doğdum. Küçük yaşlardan itibaren teknolojiye ve bilgisayarlara olan merakım beni yazılım dünyasına çekti. İlk kodlarımı yazdığımda hissettiğim o büyü, her yeni projeye başladığımda içimde canlı.",
    bio2: "Web geliştirme, uygulama tasarımı ve kullanıcı deneyimi üzerine yoğunlaşıyorum. Next.js ve TypeScript ile gerçek dünya sorunlarına çözümler üretmek benim için sadece bir meslek değil, bir tutku.",
    bio3: "Kod yazmanın yanı sıra sağlıklı yaşama da büyük önem veriyorum. Sağlıklı bir beden güçlü bir zihin demektir — bu inançla hem yazılımda hem de sağlıkta ilerliyorum.",
    valuesTitle: "Değerlerim",
    values: [
      { title: "Kaliteli Kod", desc: "Temiz, okunabilir ve sürdürülebilir kod yazmak her zaman önceliğim." },
      { title: "Kullanıcı Odaklı", desc: "Her ürünü kullananların deneyimini merkeze alarak tasarlıyorum." },
      { title: "Sürekli Öğrenme", desc: "Teknoloji değişiyor; ben de onunla birlikte her gün yeni şeyler öğreniyorum." },
      { title: "Küresel Bakış", desc: "Küçük bir şehirden dünyaya açılan dijital ürünler hayal ediyorum." },
      { title: "Araştırmacı", desc: "Bir problemi çözmeden önce onu derinlemesine anlamaya çalışıyorum." },
      { title: "Azimli", desc: "Zorluklardan kaçmıyorum — her engel yeni bir şey öğrenmek için fırsat." },
    ],
    techTitle: "Teknolojiler",
    skills: [
      { cat: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
      { cat: "Backend", items: ["Node.js", "REST API", "Vercel"] },
      { cat: "Araçlar", items: ["Git", "GitHub", "Figma", "VS Code"] },
    ],
    timelineTitle: "Yolculuğum",
    timeline: [
      { year: "2026", title: "drmvolkandemir.com", desc: "Babam için profesyonel sağlık web sitesi geliştirdim." },
      { year: "2026", title: "Kerem'in Sağlıklı Dünyası", desc: "Instagram'da sağlık platformu kurdum, 142 takipçiye ulaştım." },
      { year: "2025", title: "Web Tasarımı Öğrenimi", desc: "HTML, CSS, JavaScript ve web tasarımı üzerine yoğun çalışmalar yaptım." },
    ],
  },
  en: {
    label: "About Me",
    h1: ["Building,", "thinking, ", "creating."],
    bio1: "I was born in Istanbul in 2014. From an early age, my curiosity about technology and computers drew me into the world of software. The magic I felt when I wrote my first lines of code is still alive in me with every new project.",
    bio2: "I focus on web development, app design and user experience. Building solutions to real-world problems with Next.js and TypeScript is not just a career for me — it's a passion.",
    bio3: "Beyond coding, I place great importance on healthy living. A healthy body means a strong mind — with this belief I move forward in both software and health.",
    valuesTitle: "My Values",
    values: [
      { title: "Quality Code", desc: "Writing clean, readable and maintainable code is always my priority." },
      { title: "User-Centered", desc: "I design every product by putting the users' experience at the center." },
      { title: "Continuous Learning", desc: "Technology changes; I learn something new every day along with it." },
      { title: "Global Vision", desc: "I dream of digital products that open from a small city to the world." },
      { title: "Researcher", desc: "Before solving a problem, I try to understand it deeply." },
      { title: "Determined", desc: "I don't run from challenges — every obstacle is an opportunity to learn." },
    ],
    techTitle: "Technologies",
    skills: [
      { cat: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
      { cat: "Backend", items: ["Node.js", "REST API", "Vercel"] },
      { cat: "Tools", items: ["Git", "GitHub", "Figma", "VS Code"] },
    ],
    timelineTitle: "My Journey",
    timeline: [
      { year: "2026", title: "drmvolkandemir.com", desc: "I built a professional health website for my father." },
      { year: "2026", title: "Kerem's Healthy World", desc: "I launched a health platform on Instagram, reaching 142 followers." },
      { year: "2025", title: "Web Design Learning", desc: "I did intensive work on HTML, CSS, JavaScript and web design." },
    ],
  },
};

const ICONS = [<Code2 size={22} key="c" />, <Heart size={22} key="h" />, <Zap size={22} key="z" />, <Globe size={22} key="g" />, <BookOpen size={22} key="b" />, <Coffee size={22} key="co" />];

export default function HakkimdaPage() {
  const { lang } = useLang();
  const t = T[lang];
  const mob = useIsMobile();

  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />

      {/* HERO */}
      <section style={{ padding: mob ? "6rem 1.25rem 3rem" : "8rem 2rem 5rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? "2rem" : "5rem", alignItems: "center" }}>
          <div style={{ position: "relative" as const, height: 500 }}>
            <div style={{ position: "absolute" as const, inset: 0, background: "rgba(107,127,94,0.08)", borderRadius: 32, transform: "rotate(-2deg)" }} />
            <div style={{ position: "relative" as const, height: "100%", borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.1)" }}>
              <Image src="/yazlimci-kerem.github.io/kerem.webp" alt="Kerem Demir" fill style={{ objectFit: "cover", objectPosition: "top center" }} unoptimized priority />
            </div>
          </div>
          <div>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>{t.label}</p>
            <h1 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.5rem" }}>
              {t.h1[0]}<br />{t.h1[1]}<span style={{ color: "#6B7F5E" }}>{t.h1[2]}</span>
            </h1>
            <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#5A5A5A", marginBottom: "1.25rem" }}>{t.bio1}</p>
            <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#5A5A5A", marginBottom: "1.25rem" }}>{t.bio2}</p>
            <p style={{ fontFamily: "sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "#5A5A5A" }}>{t.bio3}</p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: "4rem 2rem", background: "rgba(107,127,94,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2.5rem", textAlign: "center" as const }}>{t.valuesTitle}</h2>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(3,1fr)", gap: "1.5rem" }}>
            {t.values.map((v, i) => (
              <div key={v.title} style={{ background: "white", borderRadius: 16, padding: "1.5rem", boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
                <div style={{ color: "#6B7F5E", marginBottom: "0.75rem" }}>{ICONS[i]}</div>
                <h3 style={{ fontFamily: "sans-serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.5rem" }}>{v.title}</h3>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.82rem", color: "#7A7A7A", lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section style={{ padding: "5rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2.5rem" }}>{t.techTitle}</h2>
        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "repeat(3,1fr)", gap: "2rem" }}>
          {t.skills.map((s) => (
            <div key={s.cat}>
              <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase" as const, color: "#6B7F5E", fontWeight: 600, marginBottom: "1rem" }}>{s.cat}</div>
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.5rem" }}>
                {s.items.map((item) => (
                  <span key={item} style={{ background: "white", border: "1px solid rgba(107,127,94,0.2)", color: "#4A4A4A", padding: "0.3rem 0.8rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.8rem" }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "2.5rem", textAlign: "center" as const }}>
          <Link
            href="/yazilim-dilleri"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(107,127,94,0.1)", border: "1.5px solid rgba(107,127,94,0.25)", color: "#6B7F5E", padding: "0.6rem 1.4rem", borderRadius: 50, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}
          >
            {lang === "en" ? "Explore my tech stack →" : "Tüm yazılım dillerimi gör →"}
          </Link>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ padding: "4rem 2rem 6rem", background: "rgba(107,127,94,0.04)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2.5rem" }}>{t.timelineTitle}</h2>
          <div style={{ position: "relative" as const }}>
            <div style={{ position: "absolute" as const, left: 56, top: 0, bottom: 0, width: 2, background: "rgba(107,127,94,0.15)" }} />
            {t.timeline.map((item, i) => (
              <div key={item.year + item.title} style={{ display: "flex", gap: "1.5rem", marginBottom: i < t.timeline.length - 1 ? "2rem" : 0, alignItems: "start" }}>
                <div style={{ width: 56, textAlign: "right" as const, fontFamily: "sans-serif", fontSize: "0.8rem", color: "#6B7F5E", fontWeight: 600, paddingTop: "0.2rem", flexShrink: 0 }}>{item.year}</div>
                <div style={{ width: 10, height: 10, background: "#6B7F5E", borderRadius: "50%", marginTop: 6, flexShrink: 0, position: "relative" as const, zIndex: 1 }} />
                <div style={{ paddingLeft: "0.5rem" }}>
                  <div style={{ fontFamily: "sans-serif", fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.3rem" }}>{item.title}</div>
                  <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A", lineHeight: 1.6 }}>{item.desc}</p>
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
