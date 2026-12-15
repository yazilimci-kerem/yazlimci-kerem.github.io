"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ExternalLink, Globe, Heart, Zap } from "lucide-react";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";

const PROJECTS_TR = [
  { id: "drmvolkan", title: "Uzm. Dr. Mustafa Volkan Demir", subtitle: "drmvolkandemir.com", description: "Babam Uzm. Dr. Mustafa Volkan Demir için geliştirdiğim profesyonel sağlık web sitesi. Modern tasarım, hızlı yükleme süreleri ve kullanıcı dostu arayüzüyle hasta bilgilendirmesi için kapsamlı bir platform. Next.js ile sunucu taraflı render, SEO optimizasyonu ve mobil uyumluluk sağlandı.", url: "https://drmvolkandemir.com", tags: ["Next.js", "TypeScript", "Sağlık", "SEO"], color: "#6B7F5E", status: "Aktif", year: "2026" },
  { id: "saglikli-instagram", title: "Kerem'in Sağlıklı Dünyası Instagram Hesabı", subtitle: "instagram.com/kereminsagliklidunyasi", description: "Sağlıklı yaşam, beslenme ve spor üzerine içerikler ürettiğim Instagram hesabım. Genç yaşta sağlıklı yaşamı yaymak amacıyla kurdum; düzenli içerik üretimi, görsel tasarım ve topluluk yönetimi deneyimi kazandırdı.", url: "https://www.instagram.com/kereminsagliklidunyasi", tags: ["İçerik Üretimi", "Sosyal Medya", "Sağlık", "Tasarım"], color: "#8FA07E", status: "Aktif", year: "2026" },
  { id: "saglikli-web", title: "Kerem'in Sağlıklı Dünyası Web Sitesi", subtitle: "kereminsagliklidunyasi.vercel.app", description: "Instagram içeriklerimi web'e taşıdığım, sağlıklı tarifler, egzersiz programları ve wellness ipuçları sunan tam kapsamlı web uygulaması. Next.js ve Vercel ile modern bir platform oluşturdum; içerikler dinamik olarak yönetiliyor.", url: "https://kereminsagliklidunyasi.vercel.app", tags: ["Next.js", "Vercel", "Wellness", "Web App"], color: "#4A5A40", status: "Aktif", year: "2026" },
];

const PROJECTS_EN = [
  { id: "drmvolkan", title: "Uzm. Dr. Mustafa Volkan Demir", subtitle: "drmvolkandemir.com", description: "A professional health website I developed for my father Uzm. Dr. Mustafa Volkan Demir. A comprehensive patient information platform with modern design, fast load times and a user-friendly interface. Server-side rendering with Next.js, SEO optimization and mobile compatibility.", url: "https://drmvolkandemir.com", tags: ["Next.js", "TypeScript", "Health", "SEO"], color: "#6B7F5E", status: "Active", year: "2026" },
  { id: "saglikli-instagram", title: "Kerem's Healthy World Instagram Account", subtitle: "instagram.com/kereminsagliklidunyasi", description: "My Instagram account where I produce content on healthy living, nutrition and sports. I founded it at a young age to spread healthy living; it gave me experience in regular content production, visual design and community management.", url: "https://www.instagram.com/kereminsagliklidunyasi", tags: ["Content Creation", "Social Media", "Health", "Design"], color: "#8FA07E", status: "Active", year: "2026" },
  { id: "saglikli-web", title: "Kerem's Healthy World Website", subtitle: "kereminsagliklidunyasi.vercel.app", description: "A full-featured web app where I moved my Instagram content to the web, offering healthy recipes, exercise programs and wellness tips. I built a modern platform with Next.js and Vercel; content is dynamically managed.", url: "https://kereminsagliklidunyasi.vercel.app", tags: ["Next.js", "Vercel", "Wellness", "Web App"], color: "#4A5A40", status: "Active", year: "2026" },
];

const ICONS = [<Globe size={28} key="g" />, <Heart size={28} key="h" />, <Zap size={28} key="z" />];

const T = {
  tr: { label: "Projeler", h1: "Ürettiğim işler", sub: "Her proje benim için yeni bir öğrenme fırsatı. Gerçek kullanıcılar için gerçek çözümler.", visit: "Ziyaret Et", details: "Detaylar" },
  en: { label: "Projects", h1: "Things I've built", sub: "Every project is a new learning opportunity for me. Real solutions for real users.", visit: "Visit", details: "Details" },
};

export default function ProjelerPage() {
  const { lang } = useLang();
  const mob = useIsMobile();
  const t = T[lang];
  const PROJECTS = lang === "tr" ? PROJECTS_TR : PROJECTS_EN;

  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />
      <section style={{ padding: "8rem 2rem 4rem", maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>{t.label}</p>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.5rem)", fontWeight: 400, marginBottom: "1rem" }}>{t.h1}</h1>
        <p style={{ fontFamily: "sans-serif", fontSize: "1rem", color: "#7A7A7A", maxWidth: 500, lineHeight: 1.7 }}>{t.sub}</p>
      </section>

      <section style={{ padding: "0 2rem 6rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "2rem" }}>
          {PROJECTS.map((project, index) => (
            <div key={project.id} style={{ background: "white", borderRadius: 24, overflow: "hidden", boxShadow: "0 4px 30px rgba(0,0,0,0.05)", display: "grid", gridTemplateColumns: index % 2 === 0 ? "2fr 1fr" : "1fr 2fr" }}>
              <div style={{ padding: "3rem", order: index % 2 === 0 ? 0 : 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  <span style={{ background: "rgba(34,197,94,0.1)", color: "#16a34a", fontFamily: "sans-serif", fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: 20, fontWeight: 600 }}>● {project.status}</span>
                  <span style={{ fontFamily: "sans-serif", fontSize: "0.75rem", color: "#7A7A7A" }}>{project.year}</span>
                </div>
                <h2 style={{ fontSize: "1.6rem", fontWeight: 400, marginBottom: "0.5rem" }}>{project.title}</h2>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "#6B7F5E", marginBottom: "1.25rem" }}>{project.subtitle}</p>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "#5A5A5A", marginBottom: "1.5rem" }}>{project.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem", marginBottom: "1.5rem" }}>
                  {project.tags.map((tag) => (
                    <span key={tag} style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.25rem 0.65rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>{tag}</span>
                  ))}
                </div>
                <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: project.color, color: "white", padding: "0.65rem 1.25rem", borderRadius: 40, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                  {t.visit} <ExternalLink size={14} />
                </a>
                <Link href={`/projeler/${project.id}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", border: `1.5px solid ${project.color}`, color: project.color, padding: "0.65rem 1.25rem", borderRadius: 40, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600, marginLeft: "0.75rem" }}>
                  {t.details}
                </Link>
              </div>
              <div style={{ background: `${project.color}12`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" as const, gap: "1rem", padding: "3rem", order: index % 2 === 0 ? 1 : 0, minHeight: 240 }}>
                <div style={{ color: project.color, opacity: 0.7 }}>{ICONS[index]}</div>
                <div style={{ background: "white", borderRadius: 12, padding: "0.5rem 1rem", fontFamily: "sans-serif", fontSize: "0.75rem", color: project.color, fontWeight: 600, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>{project.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
