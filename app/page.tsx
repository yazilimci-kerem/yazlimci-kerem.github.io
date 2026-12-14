"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GitBranch,
  Share2,
  ExternalLink,
  Mail,
  ArrowDown,
  Code2,
  Heart,
  Zap,
  Send,
  CheckCircle,
  Globe,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
  icon: React.ReactNode;
  color: string;
};

const PROJECTS: Project[] = [
  {
    id: "drmvolkan",
    title: "Dr. Volkan Demir",
    description:
      "Aile büyüğüm Dr. Volkan Demir için geliştirdiğim profesyonel sağlık web sitesi. Modern tasarım, randevu sistemi ve hasta bilgilendirme içerikleriyle donatılmış kapsamlı bir platform.",
    url: "https://drmvolkandemir.com",
    tags: ["Web", "Sağlık", "Next.js"],
    icon: <Globe size={22} />,
    color: "#6B7F5E",
  },
  {
    id: "instagram",
    title: "Kerem'in Sağlıklı Dünyası",
    description:
      "Sağlıklı yaşam, beslenme ve spor üzerine içerikler ürettiğim Instagram hesabım. Genç yaşta sağlıklı yaşamı yaymak amacıyla kurdum; binlerce takipçiye ulaşmayı başardım.",
    url: "https://www.instagram.com/kereminsagliklidunyasi",
    tags: ["Instagram", "Sağlık", "İçerik"],
    icon: <Share2 size={22} />,
    color: "#8FA07E",
  },
  {
    id: "saglikli",
    title: "Kerem'in Sağlıklı Dünyası Web",
    description:
      "Instagram içeriklerini web'e taşıdığım, sağlıklı tarifler, egzersiz programları ve wellness ipuçları sunan tam kapsamlı web uygulaması. Next.js ve modern web teknolojileriyle inşa edildi.",
    url: "https://kereminsagliklidunyasi.vercel.app",
    tags: ["Vercel", "Next.js", "Wellness"],
    icon: <Heart size={22} />,
    color: "#4A5A40",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [nav, setNav] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setNav(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const messages = JSON.parse(localStorage.getItem("kd_messages") || "[]");
    messages.push({ ...formData, id: Date.now(), date: new Date().toISOString(), read: false });
    localStorage.setItem("kd_messages", JSON.stringify(messages));
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div style={{ background: "#F5F0EB", color: "#2C2C2C" }}>
      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: nav ? "rgba(245,240,235,0.95)" : "transparent",
          backdropFilter: nav ? "blur(12px)" : "none",
          borderBottom: nav ? "1px solid rgba(107,127,94,0.15)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <Image src="/logo.jpg" alt="KD Logo" width={40} height={40} style={{ borderRadius: 8 }} />
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {["Hakkımda", "Projeler", "Blog", "İletişim"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace("ı", "i").replace("ş", "s").replace("ğ", "g")}`}
              style={{
                color: "#6B7F5E",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontFamily: "sans-serif",
                letterSpacing: "0.05em",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
            >
              {item}
            </a>
          ))}
          <Link
            href="/admin"
            style={{
              background: "#6B7F5E",
              color: "white",
              padding: "0.4rem 1rem",
              borderRadius: 20,
              textDecoration: "none",
              fontSize: "0.85rem",
              fontFamily: "sans-serif",
              fontWeight: 500,
            }}
          >
            Admin
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "2rem",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(107,127,94,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(107,127,94,0.06) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ marginBottom: "2rem" }}>
          <Image
            src="/logo.jpg"
            alt="Kerem Demir Logo"
            width={120}
            height={120}
            style={{ borderRadius: 16, boxShadow: "0 8px 40px rgba(107,127,94,0.2)" }}
          />
        </div>
        <p
          style={{
            fontFamily: "sans-serif",
            fontSize: "0.85rem",
            letterSpacing: "0.3em",
            color: "#6B7F5E",
            marginBottom: "1rem",
            textTransform: "uppercase",
          }}
        >
          Kerem Demir
        </p>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 400,
            lineHeight: 1.1,
            marginBottom: "1.5rem",
            color: "#2C2C2C",
          }}
        >
          Yazılım ile
          <br />
          <span style={{ color: "#6B7F5E" }}>dünyayı şekillendiriyorum.</span>
        </h1>
        <p
          style={{
            fontFamily: "sans-serif",
            fontSize: "1.1rem",
            color: "#7A7A7A",
            maxWidth: 500,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          2014 doğumlu genç bir yazılımcı. Kod yazarak, projeler geliştirerek ve sağlıklı yaşamı
          yaygınlaştırarak iz bırakıyorum.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <a
            href="#projeler"
            style={{
              background: "#6B7F5E",
              color: "white",
              padding: "0.75rem 2rem",
              borderRadius: 40,
              textDecoration: "none",
              fontFamily: "sans-serif",
              fontSize: "0.95rem",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            Projeleri Gör <ArrowDown size={16} />
          </a>
          <a
            href="#iletisim"
            style={{
              border: "1.5px solid #6B7F5E",
              color: "#6B7F5E",
              padding: "0.75rem 2rem",
              borderRadius: 40,
              textDecoration: "none",
              fontFamily: "sans-serif",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            İletişime Geç
          </a>
        </div>

        {/* Social links */}
        <div style={{ display: "flex", gap: "1.5rem", marginTop: "3rem" }}>
          {[
            { icon: <GitBranch size={20} />, href: "https://github.com/yazilimci-kerem" },
            {
              icon: <Share2 size={20} />,
              href: "https://www.instagram.com/kereminsagliklidunyasi",
            },
            { icon: <Mail size={20} />, href: "mailto:keremdemir.krmdmr@gmail.com" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#6B7F5E",
                opacity: 0.7,
                transition: "opacity 0.2s",
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="hakkimda"
        style={{ padding: "6rem 2rem", maxWidth: 900, margin: "0 auto" }}
      >
        <p
          style={{
            fontFamily: "sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.3em",
            color: "#6B7F5E",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Hakkımda
        </p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, marginBottom: "2.5rem" }}>
          Merhaba, ben <span style={{ color: "#6B7F5E" }}>Kerem.</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#4A4A4A",
                marginBottom: "1.5rem",
              }}
            >
              2014 yılında İstanbul'da dünyaya geldim. Küçük yaşlardan itibaren teknolojiye ve
              bilgisayarlara olan merakım, beni yazılım dünyasına çekti. İlk kodlarımı yazdığımda
              hissettiğim o büyü, hâlâ her yeni projeye başladığımda içimde canlı.
            </p>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#4A4A4A",
                marginBottom: "1.5rem",
              }}
            >
              Web geliştirme, uygulama tasarımı ve kullanıcı deneyimi üzerine yoğunlaşıyorum.
              Next.js, TypeScript ve modern web teknolojileriyle gerçek dünya sorunlarına çözümler
              üretmek benim için sadece bir meslek değil, bir tutku.
            </p>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#4A4A4A",
              }}
            >
              Kod yazmanın yanı sıra sağlıklı yaşama da büyük önem veriyorum. Instagram hesabımda
              binlerce kişiye sağlıklı beslenme ve yaşam tarzı konularında ilham vermeye çalışıyorum.
              Çünkü inanıyorum ki sağlıklı bir beden, güçlü bir zihin demektir.
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#4A4A4A",
                marginBottom: "1.5rem",
              }}
            >
              Projelerimde her zaman kullanıcı odaklı bir yaklaşım benimsiyorum. Güzel görünen ama
              aynı zamanda hızlı, erişilebilir ve sürdürülebilir ürünler geliştirmek temel
              felsefem. Tasarım ve mühendisliği bir arada düşünmek benim için vazgeçilmez.
            </p>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#4A4A4A",
                marginBottom: "2rem",
              }}
            >
              Genç bir geliştirici olarak öğrenmeye ve büyümeye açık olduğumu her geçen gün daha
              iyi anlıyorum. Teknoloji hızla değişiyor; biz de onunla birlikte değişmeli, adapte
              olmalı ve yeni şeyler üretmeye devam etmeliyiz.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {[
                "TypeScript",
                "Next.js",
                "React",
                "Node.js",
                "Tailwind CSS",
                "Git",
                "Figma",
                "Vercel",
              ].map((skill) => (
                <span
                  key={skill}
                  style={{
                    background: "rgba(107,127,94,0.12)",
                    color: "#4A5A40",
                    padding: "0.3rem 0.8rem",
                    borderRadius: 20,
                    fontSize: "0.8rem",
                    fontFamily: "sans-serif",
                    fontWeight: 500,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
            marginTop: "4rem",
          }}
        >
          {[
            { label: "Tamamlanan Proje", value: "10+", icon: <Code2 size={20} /> },
            { label: "Instagram Takipçisi", value: "5K+", icon: <Heart size={20} /> },
            { label: "Yıllık Deneyim", value: "3+", icon: <Zap size={20} /> },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "white",
                borderRadius: 16,
                padding: "1.5rem",
                textAlign: "center",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ color: "#6B7F5E", marginBottom: "0.5rem", display: "flex", justifyContent: "center" }}>
                {stat.icon}
              </div>
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: 300,
                  color: "#6B7F5E",
                  marginBottom: "0.25rem",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "sans-serif",
                  fontSize: "0.8rem",
                  color: "#7A7A7A",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projeler"
        style={{
          padding: "6rem 2rem",
          background: "rgba(107,127,94,0.04)",
        }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              color: "#6B7F5E",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Projeler
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              marginBottom: "3rem",
            }}
          >
            Ürettiğim işler
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {PROJECTS.map((project, index) => (
              <div
                key={project.id}
                style={{
                  background: "white",
                  borderRadius: 20,
                  padding: "2.5rem",
                  display: "grid",
                  gridTemplateColumns: index % 2 === 0 ? "1fr 2fr" : "2fr 1fr",
                  gap: "2rem",
                  alignItems: "center",
                  boxShadow: "0 4px 30px rgba(0,0,0,0.05)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: 4,
                    height: "100%",
                    background: project.color,
                    borderRadius: "20px 0 0 20px",
                  }}
                />
                <div
                  style={{
                    order: index % 2 === 0 ? 0 : 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `${project.color}15`,
                    borderRadius: 16,
                    padding: "3rem",
                    minHeight: 160,
                  }}
                >
                  <div style={{ color: project.color, marginBottom: "0.75rem" }}>{project.icon}</div>
                  <div
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: "0.75rem",
                      color: project.color,
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textAlign: "center",
                    }}
                  >
                    {project.tags.join(" · ")}
                  </div>
                </div>
                <div style={{ order: index % 2 === 0 ? 1 : 0, paddingLeft: index % 2 === 0 ? "1rem" : 0 }}>
                  <h3
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: 400,
                      marginBottom: "1rem",
                      color: "#2C2C2C",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      color: "#6A6A6A",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {project.description}
                  </p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: project.color,
                      textDecoration: "none",
                      fontFamily: "sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      borderBottom: `1px solid ${project.color}`,
                      paddingBottom: "2px",
                    }}
                  >
                    Ziyaret Et <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" style={{ padding: "6rem 2rem", maxWidth: 1000, margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.3em",
            color: "#6B7F5E",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Blog
        </p>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 400,
            marginBottom: "3rem",
          }}
        >
          Düşüncelerim
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {[
            {
              title: "Genç Yazılımcı Olmak: Zorluklarım ve Öğrendiklerim",
              date: "Aralık 2024",
              tag: "Kişisel",
              excerpt:
                "10 yaşında kod yazmaya başlamanın ne kadar korkutucu ama bir o kadar heyecan verici olduğunu anlatıyorum.",
            },
            {
              title: "Next.js ile İlk Gerçek Proje Deneyimim",
              date: "Kasım 2024",
              tag: "Teknoloji",
              excerpt:
                "drmvolkandemir.com projesini geliştirirken karşılaştığım zorluklar ve çözüm yollarım.",
            },
            {
              title: "Sağlıklı Yaşam ve Üretkenlik: İkisi Neden Birlikte?",
              date: "Ekim 2024",
              tag: "Sağlık",
              excerpt:
                "Kod yazarken sağlıklı beslenmek ve düzenli egzersiz yapmak verimliliğimi nasıl artırdı.",
            },
          ].map((post) => (
            <article
              key={post.title}
              style={{
                background: "white",
                borderRadius: 16,
                padding: "1.5rem",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 40px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)";
              }}
            >
              <span
                style={{
                  background: "rgba(107,127,94,0.12)",
                  color: "#4A5A40",
                  padding: "0.25rem 0.6rem",
                  borderRadius: 20,
                  fontSize: "0.7rem",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                {post.tag}
              </span>
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 400,
                  margin: "0.75rem 0 0.5rem",
                  lineHeight: 1.4,
                }}
              >
                {post.title}
              </h3>
              <p
                style={{
                  fontFamily: "sans-serif",
                  fontSize: "0.85rem",
                  color: "#7A7A7A",
                  lineHeight: 1.6,
                  marginBottom: "1rem",
                }}
              >
                {post.excerpt}
              </p>
              <div
                style={{
                  fontFamily: "sans-serif",
                  fontSize: "0.75rem",
                  color: "#6B7F5E",
                }}
              >
                {post.date}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="iletisim"
        style={{
          padding: "6rem 2rem",
          background: "rgba(107,127,94,0.04)",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              color: "#6B7F5E",
              textTransform: "uppercase",
              marginBottom: "1rem",
              textAlign: "center",
            }}
          >
            İletişim
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              marginBottom: "0.75rem",
              textAlign: "center",
            }}
          >
            Benimle çalışmak ister misin?
          </h2>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: "1rem",
              color: "#7A7A7A",
              textAlign: "center",
              marginBottom: "3rem",
              lineHeight: 1.7,
            }}
          >
            Proje fikirlerin, işbirliği tekliflerin veya sadece merhaba demek için yazabilirsin.
          </p>

          {sent ? (
            <div
              style={{
                background: "white",
                borderRadius: 16,
                padding: "3rem",
                textAlign: "center",
                boxShadow: "0 4px 30px rgba(0,0,0,0.05)",
              }}
            >
              <CheckCircle size={48} style={{ color: "#6B7F5E", margin: "0 auto 1rem" }} />
              <h3 style={{ fontSize: "1.3rem", fontWeight: 400, marginBottom: "0.5rem" }}>
                Mesajın alındı!
              </h3>
              <p style={{ fontFamily: "sans-serif", color: "#7A7A7A" }}>
                En kısa sürede geri döneceğim.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: "white",
                borderRadius: 20,
                padding: "2.5rem",
                boxShadow: "0 4px 30px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "sans-serif",
                      fontSize: "0.8rem",
                      color: "#6B7F5E",
                      marginBottom: "0.4rem",
                      fontWeight: 500,
                    }}
                  >
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Adınız"
                    style={{
                      width: "100%",
                      padding: "0.75rem 1rem",
                      border: "1.5px solid rgba(107,127,94,0.2)",
                      borderRadius: 10,
                      fontFamily: "sans-serif",
                      fontSize: "0.9rem",
                      background: "#F5F0EB",
                      color: "#2C2C2C",
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "sans-serif",
                      fontSize: "0.8rem",
                      color: "#6B7F5E",
                      marginBottom: "0.4rem",
                      fontWeight: 500,
                    }}
                  >
                    E-posta
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    style={{
                      width: "100%",
                      padding: "0.75rem 1rem",
                      border: "1.5px solid rgba(107,127,94,0.2)",
                      borderRadius: 10,
                      fontFamily: "sans-serif",
                      fontSize: "0.9rem",
                      background: "#F5F0EB",
                      color: "#2C2C2C",
                      outline: "none",
                    }}
                  />
                </div>
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "sans-serif",
                    fontSize: "0.8rem",
                    color: "#6B7F5E",
                    marginBottom: "0.4rem",
                    fontWeight: 500,
                  }}
                >
                  Mesaj
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Merhaba Kerem, seninle..."
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    border: "1.5px solid rgba(107,127,94,0.2)",
                    borderRadius: 10,
                    fontFamily: "sans-serif",
                    fontSize: "0.9rem",
                    background: "#F5F0EB",
                    color: "#2C2C2C",
                    outline: "none",
                    resize: "vertical",
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  background: "#6B7F5E",
                  color: "white",
                  border: "none",
                  borderRadius: 40,
                  padding: "0.85rem 2rem",
                  fontFamily: "sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  alignSelf: "flex-start",
                }}
              >
                Gönder <Send size={16} />
              </button>
            </form>
          )}

          <div
            style={{
              textAlign: "center",
              marginTop: "2rem",
              fontFamily: "sans-serif",
              fontSize: "0.9rem",
              color: "#7A7A7A",
            }}
          >
            Veya direkt yaz:{" "}
            <a
              href="mailto:keremdemir.krmdmr@gmail.com"
              style={{ color: "#6B7F5E", textDecoration: "none" }}
            >
              keremdemir.krmdmr@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid rgba(107,127,94,0.15)",
          padding: "2rem",
          textAlign: "center",
          fontFamily: "sans-serif",
          fontSize: "0.85rem",
          color: "#7A7A7A",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
          <Image src="/logo.jpg" alt="KD" width={28} height={28} style={{ borderRadius: 6 }} />
          <span style={{ color: "#6B7F5E", fontWeight: 500 }}>Kerem Demir</span>
        </div>
        <p>© 2025 Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}
