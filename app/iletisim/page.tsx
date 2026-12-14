"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Send, CheckCircle, Mail, MapPin, Clock, Share2, GitBranch } from "lucide-react";

export default function IletisimPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const msgs = JSON.parse(localStorage.getItem("kd_messages") || "[]");
      msgs.push({ ...form, id: Date.now(), date: new Date().toISOString(), read: false });
      localStorage.setItem("kd_messages", JSON.stringify(msgs));
      setLoading(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 800);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.85rem 1rem",
    border: "1.5px solid rgba(107,127,94,0.2)",
    borderRadius: 10,
    fontFamily: "sans-serif",
    fontSize: "0.9rem",
    background: "#F5F0EB",
    color: "#2C2C2C",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    fontFamily: "sans-serif",
    fontSize: "0.78rem",
    color: "#6B7F5E",
    fontWeight: 600 as const,
    marginBottom: "0.4rem",
    letterSpacing: "0.03em",
  };

  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />

      <section style={{ padding: "8rem 2rem 6rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "5rem", alignItems: "start" }}>
          {/* Left info */}
          <div>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>
              İletişim
            </p>
            <h1 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.25rem" }}>
              Benimle<br /><span style={{ color: "#6B7F5E" }}>çalışalım.</span>
            </h1>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.95rem", lineHeight: 1.75, color: "#6A6A6A", marginBottom: "2.5rem" }}>
              Proje fikirlerin, işbirliği tekliflerin veya sadece merhaba demek için yazabilirsin. Her mesajı okurum.
            </p>

            <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.25rem" }}>
              {[
                { icon: <Mail size={18} />, label: "E-posta", value: "keremdemir.krmdmr@gmail.com", href: "mailto:keremdemir.krmdmr@gmail.com" },
                { icon: <Share2 size={18} />, label: "Instagram", value: "@kereminsagliklidunyasi", href: "https://www.instagram.com/kereminsagliklidunyasi" },
                { icon: <GitBranch size={18} />, label: "GitHub", value: "yazilimci-kerem", href: "https://github.com/yazilimci-kerem" },
                { icon: <MapPin size={18} />, label: "Konum", value: "İstanbul, Türkiye", href: undefined },
                { icon: <Clock size={18} />, label: "Yanıt Süresi", value: "Genellikle 24 saat içinde", href: undefined },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ width: 42, height: 42, background: "rgba(107,127,94,0.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7F5E", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#7A7A7A", marginBottom: "0.1rem" }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#2C2C2C", textDecoration: "none", fontWeight: 500 }}>
                        {item.value}
                      </a>
                    ) : (
                      <span style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#2C2C2C", fontWeight: 500 }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div style={{ background: "white", borderRadius: 24, padding: "2.5rem", boxShadow: "0 4px 40px rgba(0,0,0,0.06)" }}>
            {sent ? (
              <div style={{ textAlign: "center" as const, padding: "3rem 1rem" }}>
                <CheckCircle size={56} style={{ color: "#6B7F5E", margin: "0 auto 1.25rem", display: "block" }} />
                <h3 style={{ fontSize: "1.3rem", fontWeight: 400, marginBottom: "0.6rem" }}>Mesajın alındı!</h3>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", color: "#7A7A7A", lineHeight: 1.6 }}>
                  En kısa sürede geri döneceğim. Teşekkürler!
                </p>
                <button
                  onClick={() => setSent(false)}
                  style={{ marginTop: "1.5rem", background: "rgba(107,127,94,0.1)", border: "none", color: "#6B7F5E", padding: "0.6rem 1.25rem", borderRadius: 40, fontFamily: "sans-serif", fontSize: "0.85rem", cursor: "pointer", fontWeight: 600 }}
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" as const, gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={labelStyle}>Ad Soyad</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Adınız" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>E-posta</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Konu</label>
                  <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Nasıl yardımcı olabilirim?" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Mesaj</label>
                  <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Merhaba Kerem..." rows={5} style={{ ...inputStyle, resize: "vertical" as const }} />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  style={{ background: loading ? "#8FA07E" : "#6B7F5E", color: "white", border: "none", borderRadius: 40, padding: "0.85rem 2rem", fontFamily: "sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: loading ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", alignSelf: "flex-start" as const, transition: "background 0.2s" }}
                >
                  {loading ? "Gönderiliyor..." : (<>Gönder <Send size={16} /></>)}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
