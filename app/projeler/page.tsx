"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ExternalLink, Globe, Heart, Zap } from "lucide-react";

const PROJECTS = [
  {
    id: "drmvolkan",
    title: "Uzm. Dr. Mustafa Volkan Demir",
    subtitle: "drmvolkandemir.com — Uzm. Dr. Mustafa Volkan Demir",
    description: "Babam Uzm. Dr. Mustafa Volkan Demir için geliştirdiğim profesyonel sağlık web sitesi. Modern tasarım, hızlı yükleme süreleri ve kullanıcı dostu arayüzüyle hasta bilgilendirmesi için kapsamlı bir platform. Next.js ile sunucu taraflı render, SEO optimizasyonu ve mobil uyumluluk sağlandı.",
    url: "https://drmvolkandemir.com",
    tags: ["Next.js", "TypeScript", "Sağlık", "SEO"],
    icon: <Globe size={28} />,
    color: "#6B7F5E",
    status: "Aktif",
    year: "2024",
  },
  {
    id: "saglikli-instagram",
    title: "Kerem'in Sağlıklı Dünyası Instagram Hesabı",
    subtitle: "instagram.com/kereminsagliklidunyasi",
    description: "Sağlıklı yaşam, beslenme ve spor üzerine içerikler ürettiğim Instagram hesabım. Genç yaşta sağlıklı yaşamı yaymak amacıyla kurdum; binlerce kişiye ulaşmayı başardım. Düzenli içerik üretimi, görsel tasarım ve topluluk yönetimi deneyimi kazandırdı.",
    url: "https://www.instagram.com/kereminsagliklidunyasi",
    tags: ["İçerik Üretimi", "Sosyal Medya", "Sağlık", "Tasarım"],
    icon: <Heart size={28} />,
    color: "#8FA07E",
    status: "Aktif",
    year: "2023",
  },
  {
    id: "saglikli-web",
    title: "Kerem'in Sağlıklı Dünyası Web Sitesi",
    subtitle: "kereminsagliklidunyasi.vercel.app",
    description: "Instagram içeriklerimi web'e taşıdığım, sağlıklı tarifler, egzersiz programları ve wellness ipuçları sunan tam kapsamlı web uygulaması. Next.js ve Vercel ile modern bir platform oluşturdum; içerikler dinamik olarak yönetiliyor.",
    url: "https://kereminsagliklidunyasi.vercel.app",
    tags: ["Next.js", "Vercel", "Wellness", "Web App"],
    icon: <Zap size={28} />,
    color: "#4A5A40",
    status: "Aktif",
    year: "2023",
  },
];

export default function ProjelerPage() {
  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />

      {/* HEADER */}
      <section style={{ padding: "8rem 2rem 4rem", maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>
          Projeler
        </p>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.5rem)", fontWeight: 400, marginBottom: "1rem" }}>
          Ürettiğim işler
        </h1>
        <p style={{ fontFamily: "sans-serif", fontSize: "1rem", color: "#7A7A7A", maxWidth: 500, lineHeight: 1.7 }}>
          Her proje benim için yeni bir öğrenme fırsatı. Gerçek kullanıcılar için gerçek çözümler.
        </p>
      </section>

      {/* PROJECTS LIST */}
      <section style={{ padding: "0 2rem 6rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "2rem" }}>
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              style={{
                background: "white",
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 4px 30px rgba(0,0,0,0.05)",
                display: "grid",
                gridTemplateColumns: index % 2 === 0 ? "2fr 1fr" : "1fr 2fr",
              }}
            >
              {/* Text side */}
              <div style={{ padding: "3rem", order: index % 2 === 0 ? 0 : 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  <span style={{ background: "rgba(34,197,94,0.1)", color: "#16a34a", fontFamily: "sans-serif", fontSize: "0.7rem", padding: "0.2rem 0.6rem", borderRadius: 20, fontWeight: 600 }}>
                    ● {project.status}
                  </span>
                  <span style={{ fontFamily: "sans-serif", fontSize: "0.75rem", color: "#7A7A7A" }}>{project.year}</span>
                </div>
                <h2 style={{ fontSize: "1.6rem", fontWeight: 400, marginBottom: "0.5rem" }}>{project.title}</h2>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.8rem", color: "#6B7F5E", marginBottom: "1.25rem" }}>{project.subtitle}</p>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "#5A5A5A", marginBottom: "1.5rem" }}>
                  {project.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem", marginBottom: "1.5rem" }}>
                  {project.tags.map((tag) => (
                    <span key={tag} style={{ background: "rgba(107,127,94,0.1)", color: "#4A5A40", padding: "0.25rem 0.65rem", borderRadius: 20, fontFamily: "sans-serif", fontSize: "0.7rem", fontWeight: 600 }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: project.color, color: "white", padding: "0.65rem 1.25rem", borderRadius: 40, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}
                >
                  Ziyaret Et <ExternalLink size={14} />
                </a>
                <Link
                  href={`/projeler/${project.id}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", border: `1.5px solid ${project.color}`, color: project.color, padding: "0.65rem 1.25rem", borderRadius: 40, textDecoration: "none", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600, marginLeft: "0.75rem" }}
                >
                  Detaylar
                </Link>
              </div>

              {/* Visual side */}
              <div
                style={{
                  background: `${project.color}12`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column" as const,
                  gap: "1rem",
                  padding: "3rem",
                  order: index % 2 === 0 ? 1 : 0,
                  minHeight: 240,
                }}
              >
                <div style={{ color: project.color, opacity: 0.7 }}>{project.icon}</div>
                <div
                  style={{
                    background: "white",
                    borderRadius: 12,
                    padding: "0.5rem 1rem",
                    fontFamily: "sans-serif",
                    fontSize: "0.75rem",
                    color: project.color,
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  }}
                >
                  {project.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
