"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Send, CheckCircle, Mail, MapPin, Clock, Share2, GitBranch } from "lucide-react";
import { useLang } from "@/components/LangContext";
import { useIsMobile } from "@/hooks/useIsMobile";

const T = {
  tr: {
    label: "İletişim", h1a: "Benimle", h1b: "çalışalım.", sub: "Proje fikirlerin, işbirliği tekliflerin veya sadece merhaba demek için yazabilirsin. Her mesajı okurum.",
    contacts: [
      { icon: "mail", label: "E-posta", value: "keremdemir.krmdmr@gmail.com", href: "mailto:keremdemir.krmdmr@gmail.com" },
      { icon: "ig", label: "Instagram", value: "@kereminsagliklidunyasi", href: "https://www.instagram.com/kereminsagliklidunyasi" },
      { icon: "gh", label: "GitHub", value: "yazilimci-kerem", href: "https://github.com/yazilimci-kerem" },
      { icon: "loc", label: "Konum", value: "İstanbul, Türkiye", href: undefined },
      { icon: "clk", label: "Yanıt Süresi", value: "Genellikle 24 saat içinde", href: undefined },
    ],
    sentTitle: "Mesajın alındı!", sentSub: "En kısa sürede geri döneceğim. Teşekkürler!", newMsg: "Yeni Mesaj Gönder",
    nameLabel: "Ad Soyad", namePlaceholder: "Adınız", emailLabel: "E-posta",
    subjectLabel: "Konu", subjectPlaceholder: "Nasıl yardımcı olabilirim?",
    msgLabel: "Mesaj", msgPlaceholder: "Merhaba Kerem...",
    sending: "Gönderiliyor...", send: "Gönder",
  },
  en: {
    label: "Contact", h1a: "Let's", h1b: "work together.", sub: "Write for project ideas, collaboration offers or just to say hello. I read every message.",
    contacts: [
      { icon: "mail", label: "Email", value: "keremdemir.krmdmr@gmail.com", href: "mailto:keremdemir.krmdmr@gmail.com" },
      { icon: "ig", label: "Instagram", value: "@kereminsagliklidunyasi", href: "https://www.instagram.com/kereminsagliklidunyasi" },
      { icon: "gh", label: "GitHub", value: "yazilimci-kerem", href: "https://github.com/yazilimci-kerem" },
      { icon: "loc", label: "Location", value: "Istanbul, Turkey", href: undefined },
      { icon: "clk", label: "Response Time", value: "Usually within 24 hours", href: undefined },
    ],
    sentTitle: "Message received!", sentSub: "I'll get back to you as soon as possible. Thank you!", newMsg: "Send New Message",
    nameLabel: "Full Name", namePlaceholder: "Your name", emailLabel: "Email",
    subjectLabel: "Subject", subjectPlaceholder: "How can I help?",
    msgLabel: "Message", msgPlaceholder: "Hello Kerem...",
    sending: "Sending...", send: "Send",
  },
};

const ICON_MAP: Record<string, React.ReactNode> = {
  mail: <Mail size={18} />, ig: <Share2 size={18} />, gh: <GitBranch size={18} />,
  loc: <MapPin size={18} />, clk: <Clock size={18} />,
};

export default function IletisimPage() {
  const { lang } = useLang();
  const mob = useIsMobile();
  const t = T[lang];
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

  const inputStyle = { width: "100%", padding: "0.85rem 1rem", border: "1.5px solid rgba(107,127,94,0.2)", borderRadius: 10, fontFamily: "sans-serif", fontSize: "0.9rem", background: "#F5F0EB", color: "#2C2C2C", outline: "none" };
  const labelStyle = { display: "block", fontFamily: "sans-serif", fontSize: "0.78rem", color: "#6B7F5E", fontWeight: 600 as const, marginBottom: "0.4rem" };

  return (
    <div style={{ background: "#F5F0EB" }}>
      <Navbar />
      <section style={{ padding: mob ? "6rem 1.25rem 4rem" : "8rem 2rem 6rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1.5fr", gap: mob ? "2.5rem" : "5rem", alignItems: "start" }}>
          <div>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#6B7F5E", textTransform: "uppercase" as const, marginBottom: "1rem" }}>{t.label}</p>
            <h1 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.25rem" }}>
              {t.h1a}<br /><span style={{ color: "#6B7F5E" }}>{t.h1b}</span>
            </h1>
            <p style={{ fontFamily: "sans-serif", fontSize: "0.95rem", lineHeight: 1.75, color: "#6A6A6A", marginBottom: "2.5rem" }}>{t.sub}</p>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.25rem" }}>
              {t.contacts.map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ width: 42, height: 42, background: "rgba(107,127,94,0.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7F5E", flexShrink: 0 }}>
                    {ICON_MAP[item.icon]}
                  </div>
                  <div>
                    <div style={{ fontFamily: "sans-serif", fontSize: "0.7rem", color: "#7A7A7A", marginBottom: "0.1rem" }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#2C2C2C", textDecoration: "none", fontWeight: 500 }}>{item.value}</a>
                    ) : (
                      <span style={{ fontFamily: "sans-serif", fontSize: "0.85rem", color: "#2C2C2C", fontWeight: 500 }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "white", borderRadius: 24, padding: "2.5rem", boxShadow: "0 4px 40px rgba(0,0,0,0.06)" }}>
            {sent ? (
              <div style={{ textAlign: "center" as const, padding: "3rem 1rem" }}>
                <CheckCircle size={56} style={{ color: "#6B7F5E", margin: "0 auto 1.25rem", display: "block" }} />
                <h3 style={{ fontSize: "1.3rem", fontWeight: 400, marginBottom: "0.6rem" }}>{t.sentTitle}</h3>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", color: "#7A7A7A", lineHeight: 1.6 }}>{t.sentSub}</p>
                <button onClick={() => setSent(false)} style={{ marginTop: "1.5rem", background: "rgba(107,127,94,0.1)", border: "none", color: "#6B7F5E", padding: "0.6rem 1.25rem", borderRadius: 40, fontFamily: "sans-serif", fontSize: "0.85rem", cursor: "pointer", fontWeight: 600 }}>
                  {t.newMsg}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" as const, gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={labelStyle}>{t.nameLabel}</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.namePlaceholder} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>{t.emailLabel}</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>{t.subjectLabel}</label>
                  <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder={t.subjectPlaceholder} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>{t.msgLabel}</label>
                  <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t.msgPlaceholder} rows={5} style={{ ...inputStyle, resize: "vertical" as const }} />
                </div>
                <button type="submit" disabled={loading} style={{ background: loading ? "#8FA07E" : "#6B7F5E", color: "white", border: "none", borderRadius: 40, padding: "0.85rem 2rem", fontFamily: "sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: loading ? "default" : "pointer", display: "flex", alignItems: "center", gap: "0.5rem", alignSelf: "flex-start" as const }}>
                  {loading ? t.sending : (<>{t.send} <Send size={16} /></>)}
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
