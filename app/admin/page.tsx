"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageSquare,
  FileText,
  FolderKanban,
  Bot,
  Home,
  Lock,
  Mail,
  Eye,
  Trash2,
  Plus,
  Search,
  TrendingUp,
  Zap,
  Globe,
  PenLine,
  BarChart3,
  Shield,
  Code2,
  Sparkles,
  Coffee,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
} from "lucide-react";

type Message = {
  id: number;
  name: string;
  email: string;
  message: string;
  date: string;
  read: boolean;
};

type Agent = {
  id: string;
  name: string;
  role: string;
  status: "active" | "idle" | "busy";
  specialty: string;
  tasks: string[];
  icon: React.ReactNode;
  color: string;
  avatar: string;
};

const AGENTS: Agent[] = [
  {
    id: "seo",
    name: "SEO Ajan",
    role: "SEO Uzmanı",
    status: "active",
    specialty: "Arama Motoru Optimizasyonu",
    tasks: ["Anahtar kelime analizi", "Meta tag optimizasyonu", "Backlink takibi"],
    icon: <Search size={20} />,
    color: "#6B7F5E",
    avatar: "🔍",
  },
  {
    id: "content",
    name: "İçerik Ajan",
    role: "İçerik Yazarı",
    status: "busy",
    specialty: "Blog & Sosyal Medya İçerikleri",
    tasks: ["Blog yazısı taslağı", "Instagram caption", "E-posta bülteni"],
    icon: <PenLine size={20} />,
    color: "#8FA07E",
    avatar: "✍️",
  },
  {
    id: "analytics",
    name: "Analitik Ajan",
    role: "Veri Analisti",
    status: "active",
    specialty: "Trafik & Performans Analizi",
    tasks: ["Ziyaretçi raporu", "Dönüşüm oranı", "A/B test sonuçları"],
    icon: <BarChart3 size={20} />,
    color: "#4A5A40",
    avatar: "📊",
  },
  {
    id: "security",
    name: "Güvenlik Ajan",
    role: "Güvenlik Uzmanı",
    status: "idle",
    specialty: "Site Güvenliği & Koruma",
    tasks: ["Zafiyet taraması", "SSL kontrolü", "Yedek alma"],
    icon: <Shield size={20} />,
    color: "#5A6E50",
    avatar: "🛡️",
  },
  {
    id: "deploy",
    name: "Deploy Ajan",
    role: "DevOps Mühendisi",
    status: "idle",
    specialty: "CI/CD & Deployment Yönetimi",
    tasks: ["Vercel deploy", "GitHub Actions", "Performans testleri"],
    icon: <Zap size={20} />,
    color: "#7A9070",
    avatar: "🚀",
  },
  {
    id: "ai",
    name: "AI Ajan",
    role: "Yapay Zeka Asistanı",
    status: "busy",
    specialty: "AI Destekli İçerik & Kod Üretimi",
    tasks: ["Kod incelemesi", "İçerik önerileri", "Trend analizi"],
    icon: <Sparkles size={20} />,
    color: "#6B7F5E",
    avatar: "🤖",
  },
];

const STATUS_COLORS = {
  active: "#22c55e",
  idle: "#f59e0b",
  busy: "#3b82f6",
};

const STATUS_LABELS = {
  active: "Aktif",
  idle: "Boşta",
  busy: "Meşgul",
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"messages" | "blog" | "projects" | "agents">(
    "messages"
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  useEffect(() => {
    if (authenticated) {
      const stored = JSON.parse(localStorage.getItem("kd_messages") || "[]");
      setMessages(stored);
    }
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "kerem2014") {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Hatalı şifre. Tekrar deneyin.");
    }
  };

  const markRead = (id: number) => {
    const updated = messages.map((m) => (m.id === id ? { ...m, read: true } : m));
    setMessages(updated);
    localStorage.setItem("kd_messages", JSON.stringify(updated));
  };

  const deleteMessage = (id: number) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem("kd_messages", JSON.stringify(updated));
    if (selectedMessage?.id === id) setSelectedMessage(null);
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  if (!authenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#F5F0EB",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: 20,
            padding: "3rem",
            width: "100%",
            maxWidth: 400,
            boxShadow: "0 8px 60px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <Image src="/logo.jpg" alt="KD" width={64} height={64} style={{ borderRadius: 12, margin: "0 auto 1.5rem" }} />
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.5rem" }}>
            Admin Paneli
          </h1>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: "0.85rem",
              color: "#7A7A7A",
              marginBottom: "2rem",
            }}
          >
            Erişim için şifrenizi girin
          </p>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ position: "relative" }}>
              <Lock
                size={16}
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#6B7F5E",
                }}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifre"
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem 0.75rem 2.5rem",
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
            {error && (
              <p style={{ color: "#ef4444", fontFamily: "sans-serif", fontSize: "0.8rem" }}>
                {error}
              </p>
            )}
            <button
              type="submit"
              style={{
                background: "#6B7F5E",
                color: "white",
                border: "none",
                borderRadius: 40,
                padding: "0.75rem",
                fontFamily: "sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Giriş Yap
            </button>
          </form>
          <Link
            href="/"
            style={{
              display: "block",
              marginTop: "1.5rem",
              fontFamily: "sans-serif",
              fontSize: "0.8rem",
              color: "#7A7A7A",
              textDecoration: "none",
            }}
          >
            ← Ana sayfaya dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F5F0EB",
        display: "flex",
      }}
    >
      {/* SIDEBAR */}
      <aside
        style={{
          width: 240,
          background: "#2C2C2C",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <div
          style={{
            padding: "1.5rem",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <Image src="/logo.jpg" alt="KD" width={36} height={36} style={{ borderRadius: 8 }} />
          <div>
            <div style={{ color: "white", fontFamily: "sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
              Admin Panel
            </div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif", fontSize: "0.7rem" }}>
              Kerem Demir
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "1rem 0" }}>
          {[
            {
              id: "messages" as const,
              label: "Mesajlar",
              icon: <MessageSquare size={18} />,
              badge: unreadCount,
            },
            { id: "blog" as const, label: "Blog", icon: <FileText size={18} /> },
            { id: "projects" as const, label: "Projeler", icon: <FolderKanban size={18} /> },
            { id: "agents" as const, label: "Ofis Ajanları", icon: <Bot size={18} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.75rem 1.5rem",
                background: activeTab === item.id ? "rgba(107,127,94,0.2)" : "transparent",
                border: "none",
                borderLeft:
                  activeTab === item.id ? "3px solid #6B7F5E" : "3px solid transparent",
                color: activeTab === item.id ? "#8FA07E" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                fontFamily: "sans-serif",
                fontSize: "0.85rem",
                textAlign: "left",
                position: "relative",
              }}
            >
              {item.icon}
              {item.label}
              {item.badge ? (
                <span
                  style={{
                    marginLeft: "auto",
                    background: "#ef4444",
                    color: "white",
                    borderRadius: 10,
                    padding: "0.1rem 0.4rem",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                  }}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>

        <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "rgba(255,255,255,0.4)",
              textDecoration: "none",
              fontFamily: "sans-serif",
              fontSize: "0.8rem",
            }}
          >
            <Home size={14} /> Ana Sayfa
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ marginLeft: 240, flex: 1, padding: "2rem" }}>
        {/* MESSAGES TAB */}
        {activeTab === "messages" && (
          <div>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: 400,
                marginBottom: "0.5rem",
              }}
            >
              Gelen Mesajlar
            </h2>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "0.85rem",
                color: "#7A7A7A",
                marginBottom: "2rem",
              }}
            >
              {unreadCount > 0 ? `${unreadCount} okunmamış mesaj` : "Tüm mesajlar okundu"}
            </p>

            {messages.length === 0 ? (
              <div
                style={{
                  background: "white",
                  borderRadius: 16,
                  padding: "4rem",
                  textAlign: "center",
                  color: "#7A7A7A",
                }}
              >
                <Mail size={40} style={{ margin: "0 auto 1rem", color: "#6B7F5E", opacity: 0.5 }} />
                <p style={{ fontFamily: "sans-serif" }}>Henüz mesaj yok</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      onClick={() => {
                        setSelectedMessage(msg);
                        markRead(msg.id);
                      }}
                      style={{
                        background: "white",
                        borderRadius: 12,
                        padding: "1rem 1.25rem",
                        cursor: "pointer",
                        borderLeft: `3px solid ${msg.read ? "transparent" : "#6B7F5E"}`,
                        boxShadow:
                          selectedMessage?.id === msg.id
                            ? "0 0 0 2px #6B7F5E"
                            : "0 2px 10px rgba(0,0,0,0.04)",
                        transition: "all 0.2s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "0.25rem",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "sans-serif",
                            fontSize: "0.9rem",
                            fontWeight: msg.read ? 400 : 600,
                            color: "#2C2C2C",
                          }}
                        >
                          {msg.name}
                        </span>
                        <span
                          style={{
                            fontFamily: "sans-serif",
                            fontSize: "0.7rem",
                            color: "#7A7A7A",
                          }}
                        >
                          {new Date(msg.date).toLocaleDateString("tr-TR")}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: "sans-serif",
                          fontSize: "0.8rem",
                          color: "#7A7A7A",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
                <div>
                  {selectedMessage ? (
                    <div
                      style={{
                        background: "white",
                        borderRadius: 16,
                        padding: "1.5rem",
                        position: "sticky",
                        top: "2rem",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "start",
                          marginBottom: "1.5rem",
                        }}
                      >
                        <div>
                          <h3
                            style={{
                              fontSize: "1.1rem",
                              fontWeight: 400,
                              marginBottom: "0.25rem",
                            }}
                          >
                            {selectedMessage.name}
                          </h3>
                          <a
                            href={`mailto:${selectedMessage.email}`}
                            style={{
                              fontFamily: "sans-serif",
                              fontSize: "0.8rem",
                              color: "#6B7F5E",
                              textDecoration: "none",
                            }}
                          >
                            {selectedMessage.email}
                          </a>
                        </div>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <button
                            onClick={() => deleteMessage(selectedMessage.id)}
                            style={{
                              background: "rgba(239,68,68,0.1)",
                              border: "none",
                              borderRadius: 8,
                              padding: "0.5rem",
                              cursor: "pointer",
                              color: "#ef4444",
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <p
                        style={{
                          fontFamily: "sans-serif",
                          fontSize: "0.9rem",
                          lineHeight: 1.7,
                          color: "#4A4A4A",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {selectedMessage.message}
                      </p>
                      <div
                        style={{
                          fontFamily: "sans-serif",
                          fontSize: "0.75rem",
                          color: "#7A7A7A",
                        }}
                      >
                        {new Date(selectedMessage.date).toLocaleString("tr-TR")}
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        background: "white",
                        borderRadius: 16,
                        padding: "4rem",
                        textAlign: "center",
                        color: "#7A7A7A",
                      }}
                    >
                      <Eye size={32} style={{ margin: "0 auto 1rem", opacity: 0.3 }} />
                      <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem" }}>
                        Okumak için bir mesaj seçin
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* BLOG TAB */}
        {activeTab === "blog" && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "2rem",
              }}
            >
              <div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.25rem" }}>
                  Blog Yazıları
                </h2>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A" }}>
                  3 yayınlanmış yazı
                </p>
              </div>
              <button
                style={{
                  background: "#6B7F5E",
                  color: "white",
                  border: "none",
                  borderRadius: 40,
                  padding: "0.6rem 1.25rem",
                  fontFamily: "sans-serif",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <Plus size={16} /> Yeni Yazı
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                {
                  title: "Genç Yazılımcı Olmak: Zorluklarım ve Öğrendiklerim",
                  date: "14 Aralık 2024",
                  status: "Yayında",
                  views: 142,
                },
                {
                  title: "Next.js ile İlk Gerçek Proje Deneyimim",
                  date: "2 Kasım 2024",
                  status: "Yayında",
                  views: 98,
                },
                {
                  title: "Sağlıklı Yaşam ve Üretkenlik: İkisi Neden Birlikte?",
                  date: "18 Ekim 2024",
                  status: "Yayında",
                  views: 211,
                },
              ].map((post) => (
                <div
                  key={post.title}
                  style={{
                    background: "white",
                    borderRadius: 12,
                    padding: "1.25rem 1.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "sans-serif",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                        marginBottom: "0.25rem",
                      }}
                    >
                      {post.title}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        gap: "1rem",
                        fontFamily: "sans-serif",
                        fontSize: "0.75rem",
                        color: "#7A7A7A",
                      }}
                    >
                      <span>{post.date}</span>
                      <span style={{ color: "#22c55e" }}>● {post.status}</span>
                      <span>{post.views} görüntülenme</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      style={{
                        background: "rgba(107,127,94,0.1)",
                        border: "none",
                        borderRadius: 8,
                        padding: "0.4rem 0.75rem",
                        fontFamily: "sans-serif",
                        fontSize: "0.75rem",
                        color: "#6B7F5E",
                        cursor: "pointer",
                      }}
                    >
                      Düzenle
                    </button>
                    <button
                      style={{
                        background: "rgba(239,68,68,0.1)",
                        border: "none",
                        borderRadius: 8,
                        padding: "0.4rem 0.75rem",
                        fontFamily: "sans-serif",
                        fontSize: "0.75rem",
                        color: "#ef4444",
                        cursor: "pointer",
                      }}
                    >
                      Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "2rem",
              }}
            >
              <div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.25rem" }}>
                  Projeler
                </h2>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A" }}>
                  3 aktif proje
                </p>
              </div>
              <button
                style={{
                  background: "#6B7F5E",
                  color: "white",
                  border: "none",
                  borderRadius: 40,
                  padding: "0.6rem 1.25rem",
                  fontFamily: "sans-serif",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <Plus size={16} /> Yeni Proje
              </button>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {[
                {
                  title: "Dr. Volkan Demir",
                  url: "drmvolkandemir.com",
                  status: "Aktif",
                  tech: "Next.js",
                  icon: "🏥",
                },
                {
                  title: "Kerem'in Sağlıklı Dünyası",
                  url: "instagram.com/kereminsagliklidunyasi",
                  status: "Aktif",
                  tech: "Instagram",
                  icon: "📱",
                },
                {
                  title: "Sağlıklı Dünya Web",
                  url: "kereminsagliklidunyasi.vercel.app",
                  status: "Aktif",
                  tech: "Vercel",
                  icon: "🌿",
                },
              ].map((project) => (
                <div
                  key={project.title}
                  style={{
                    background: "white",
                    borderRadius: 16,
                    padding: "1.5rem",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "2rem",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{project.icon}</span>
                    <span
                      style={{
                        background: "rgba(34,197,94,0.1)",
                        color: "#16a34a",
                        fontFamily: "sans-serif",
                        fontSize: "0.7rem",
                        padding: "0.2rem 0.6rem",
                        borderRadius: 20,
                        fontWeight: 600,
                      }}
                    >
                      {project.status}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      marginBottom: "0.25rem",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: "0.75rem",
                      color: "#7A7A7A",
                      marginBottom: "1rem",
                    }}
                  >
                    {project.url}
                  </p>
                  <span
                    style={{
                      background: "rgba(107,127,94,0.1)",
                      color: "#4A5A40",
                      fontFamily: "sans-serif",
                      fontSize: "0.7rem",
                      padding: "0.2rem 0.6rem",
                      borderRadius: 20,
                    }}
                  >
                    {project.tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AGENTS TAB — OFİS DÜZENI */}
        {activeTab === "agents" && (
          <div>
            <div style={{ marginBottom: "2rem" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.25rem" }}>
                AI Ofisi
              </h2>
              <p style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#7A7A7A" }}>
                {AGENTS.filter((a) => a.status === "active").length} aktif ·{" "}
                {AGENTS.filter((a) => a.status === "busy").length} meşgul ·{" "}
                {AGENTS.filter((a) => a.status === "idle").length} boşta
              </p>
            </div>

            {/* OFFICE FLOOR PLAN */}
            <div
              style={{
                background: "white",
                borderRadius: 20,
                padding: "2rem",
                boxShadow: "0 4px 30px rgba(0,0,0,0.06)",
                marginBottom: "2rem",
              }}
            >
              <div
                style={{
                  fontFamily: "sans-serif",
                  fontSize: "0.75rem",
                  color: "#7A7A7A",
                  marginBottom: "1.5rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                🏢 KD Teknoloji Ofisi — Zemin Kat
              </div>

              {/* Office grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1rem",
                  position: "relative",
                }}
              >
                {/* corridor label */}
                <div
                  style={{
                    gridColumn: "1 / -1",
                    textAlign: "center",
                    fontFamily: "sans-serif",
                    fontSize: "0.7rem",
                    color: "#7A7A7A",
                    padding: "0.5rem",
                    background: "rgba(107,127,94,0.05)",
                    borderRadius: 8,
                    letterSpacing: "0.1em",
                  }}
                >
                  — KORIDOR —
                </div>

                {AGENTS.map((agent) => (
                  <div
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent)}
                    style={{
                      background:
                        selectedAgent?.id === agent.id
                          ? "rgba(107,127,94,0.1)"
                          : "rgba(245,240,235,0.6)",
                      border: `2px solid ${
                        selectedAgent?.id === agent.id
                          ? "#6B7F5E"
                          : "rgba(107,127,94,0.15)"
                      }`,
                      borderRadius: 16,
                      padding: "1.25rem",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      position: "relative",
                    }}
                  >
                    {/* Status indicator */}
                    <div
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: STATUS_COLORS[agent.status],
                        boxShadow: `0 0 6px ${STATUS_COLORS[agent.status]}`,
                      }}
                    />

                    {/* Desk visualization */}
                    <div
                      style={{
                        background: "white",
                        borderRadius: 10,
                        padding: "0.75rem",
                        marginBottom: "0.75rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2rem",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                        position: "relative",
                      }}
                    >
                      {agent.avatar}
                      {/* Monitor icon */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: -6,
                          right: 8,
                          background: "#2C2C2C",
                          borderRadius: 4,
                          padding: "2px 4px",
                          fontSize: "0.5rem",
                          color: STATUS_COLORS[agent.status],
                          fontFamily: "monospace",
                        }}
                      >
                        ▮
                      </div>
                    </div>

                    <div
                      style={{
                        fontFamily: "sans-serif",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "#2C2C2C",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {agent.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "sans-serif",
                        fontSize: "0.7rem",
                        color: "#7A7A7A",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {agent.role}
                    </div>
                    <div
                      style={{
                        fontFamily: "sans-serif",
                        fontSize: "0.65rem",
                        color: STATUS_COLORS[agent.status],
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.3rem",
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: STATUS_COLORS[agent.status],
                          display: "inline-block",
                        }}
                      />
                      {STATUS_LABELS[agent.status]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AGENT DETAIL */}
            {selectedAgent && (
              <div
                style={{
                  background: "white",
                  borderRadius: 20,
                  padding: "2rem",
                  boxShadow: "0 4px 30px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div
                      style={{
                        fontSize: "2.5rem",
                        background: `${selectedAgent.color}15`,
                        borderRadius: 12,
                        padding: "0.5rem 0.75rem",
                      }}
                    >
                      {selectedAgent.avatar}
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 400,
                          marginBottom: "0.25rem",
                        }}
                      >
                        {selectedAgent.name}
                      </h3>
                      <p
                        style={{
                          fontFamily: "sans-serif",
                          fontSize: "0.8rem",
                          color: "#7A7A7A",
                        }}
                      >
                        {selectedAgent.specialty}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedAgent(null)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#7A7A7A",
                      padding: "0.25rem",
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "sans-serif",
                        fontSize: "0.75rem",
                        color: "#7A7A7A",
                        marginBottom: "0.75rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Aktif Görevler
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {selectedAgent.tasks.map((task) => (
                        <div
                          key={task}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            fontFamily: "sans-serif",
                            fontSize: "0.85rem",
                            color: "#4A4A4A",
                          }}
                        >
                          {selectedAgent.status === "busy" ? (
                            <Clock size={14} style={{ color: "#3b82f6" }} />
                          ) : selectedAgent.status === "active" ? (
                            <CheckCircle size={14} style={{ color: "#22c55e" }} />
                          ) : (
                            <AlertCircle size={14} style={{ color: "#f59e0b" }} />
                          )}
                          {task}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "sans-serif",
                        fontSize: "0.75rem",
                        color: "#7A7A7A",
                        marginBottom: "0.75rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Durum
                    </div>
                    <div
                      style={{
                        background: `${STATUS_COLORS[selectedAgent.status]}15`,
                        borderRadius: 10,
                        padding: "1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                      }}
                    >
                      <div
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: STATUS_COLORS[selectedAgent.status],
                          boxShadow: `0 0 8px ${STATUS_COLORS[selectedAgent.status]}`,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div
                          style={{
                            fontFamily: "sans-serif",
                            fontSize: "0.85rem",
                            fontWeight: 600,
                            color: STATUS_COLORS[selectedAgent.status],
                          }}
                        >
                          {STATUS_LABELS[selectedAgent.status]}
                        </div>
                        <div
                          style={{
                            fontFamily: "sans-serif",
                            fontSize: "0.75rem",
                            color: "#7A7A7A",
                            marginTop: "0.1rem",
                          }}
                        >
                          {selectedAgent.status === "busy"
                            ? "Görev üzerinde çalışıyor"
                            : selectedAgent.status === "active"
                            ? "Hazır ve çalışıyor"
                            : "Görev bekliyor"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Legend */}
            <div
              style={{
                display: "flex",
                gap: "1.5rem",
                marginTop: "1rem",
                fontFamily: "sans-serif",
                fontSize: "0.75rem",
                color: "#7A7A7A",
              }}
            >
              {Object.entries(STATUS_COLORS).map(([key, color]) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: color,
                      display: "inline-block",
                    }}
                  />
                  {STATUS_LABELS[key as keyof typeof STATUS_LABELS]}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
