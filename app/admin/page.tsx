"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageSquare, FileText, FolderKanban, Bot, Home, Lock, Mail, Eye, Trash2, Plus, Search, BarChart3, Shield, Sparkles, Zap, PenLine, CheckCircle, Clock, AlertCircle, X, TrendingUp } from "lucide-react";

type Message = { id: number; name: string; email: string; subject?: string; message: string; date: string; read: boolean; };
type AgentStatus = "active" | "idle" | "busy";
type Agent = { id: string; name: string; role: string; status: AgentStatus; specialty: string; tasks: string[]; icon: React.ReactNode; color: string; avatar: string; };

const AGENTS: Agent[] = [
  { id: "seo", name: "SEO Ajan", role: "SEO Uzmanı", status: "active", specialty: "Arama Motoru Optimizasyonu", tasks: ["Anahtar kelime analizi", "Meta tag optimizasyonu", "Backlink takibi"], icon: <Search size={20}/>, color: "#6B7F5E", avatar: "🔍" },
  { id: "content", name: "İçerik Ajan", role: "İçerik Yazarı", status: "busy", specialty: "Blog & Sosyal Medya", tasks: ["Blog yazısı taslağı", "Instagram caption", "E-posta bülteni"], icon: <PenLine size={20}/>, color: "#8FA07E", avatar: "✍️" },
  { id: "analytics", name: "Analitik Ajan", role: "Veri Analisti", status: "active", specialty: "Trafik & Performans", tasks: ["Ziyaretçi raporu", "Dönüşüm oranı", "A/B test sonuçları"], icon: <BarChart3 size={20}/>, color: "#4A5A40", avatar: "📊" },
  { id: "security", name: "Güvenlik Ajan", role: "Güvenlik Uzmanı", status: "idle", specialty: "Site Güvenliği", tasks: ["Zafiyet taraması", "SSL kontrolü", "Yedek alma"], icon: <Shield size={20}/>, color: "#5A6E50", avatar: "🛡️" },
  { id: "deploy", name: "Deploy Ajan", role: "DevOps Mühendisi", status: "idle", specialty: "CI/CD & Deployment", tasks: ["Vercel deploy", "GitHub Actions", "Performans testleri"], icon: <Zap size={20}/>, color: "#7A9070", avatar: "🚀" },
  { id: "ai", name: "AI Ajan", role: "AI Asistanı", status: "busy", specialty: "AI Destekli Üretim", tasks: ["Kod incelemesi", "İçerik önerileri", "Trend analizi"], icon: <Sparkles size={20}/>, color: "#6B7F5E", avatar: "🤖" },
];

const STATUS_COLORS = { active: "#22c55e", idle: "#f59e0b", busy: "#3b82f6" };
const STATUS_LABELS = { active: "Aktif", idle: "Boşta", busy: "Meşgul" };

export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<"messages"|"blog"|"projects"|"agents"|"settings">("messages");
  const [igCount, setIgCount] = useState("");
  const [igSaved, setIgSaved] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message|null>(null);
  const [selAgent, setSelAgent] = useState<Agent|null>(null);

  useEffect(() => { if (auth) { setMessages(JSON.parse(localStorage.getItem("kd_messages") || "[]")); setIgCount(localStorage.getItem("kd_instagram_followers") || "142"); } }, [auth]);

  const login = (e: React.FormEvent) => { e.preventDefault(); if (pw === "kerem2014") { setAuth(true); setErr(""); } else setErr("Hatalı şifre."); };
  const markRead = (id: number) => { const u = messages.map(m => m.id===id?{...m,read:true}:m); setMessages(u); localStorage.setItem("kd_messages", JSON.stringify(u)); };
  const del = (id: number) => { const u = messages.filter(m=>m.id!==id); setMessages(u); localStorage.setItem("kd_messages", JSON.stringify(u)); if(selected?.id===id) setSelected(null); };
  const unread = messages.filter(m=>!m.read).length;

  if (!auth) return (
    <div style={{ minHeight:"100vh", background:"#F5F0EB", display:"flex", alignItems:"center", justifyContent:"center", padding:"2rem" }}>
      <div style={{ background:"white", borderRadius:24, padding:"3rem", width:"100%", maxWidth:400, boxShadow:"0 8px 60px rgba(0,0,0,0.08)", textAlign:"center" as const }}>
        <Image src="/logo.jpg" alt="KD" width={64} height={64} style={{ borderRadius:12, margin:"0 auto 1.5rem", display:"block" }} unoptimized />
        <h1 style={{ fontSize:"1.5rem", fontWeight:400, marginBottom:"0.5rem" }}>Admin Paneli</h1>
        <p style={{ fontFamily:"sans-serif", fontSize:"0.85rem", color:"#7A7A7A", marginBottom:"2rem" }}>Erişim için şifrenizi girin</p>
        <form onSubmit={login} style={{ display:"flex", flexDirection:"column" as const, gap:"1rem" }}>
          <div style={{ position:"relative" as const }}>
            <Lock size={16} style={{ position:"absolute" as const, left:12, top:"50%", transform:"translateY(-50%)", color:"#6B7F5E" }} />
            <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Şifre" style={{ width:"100%", padding:"0.75rem 1rem 0.75rem 2.5rem", border:"1.5px solid rgba(107,127,94,0.2)", borderRadius:10, fontFamily:"sans-serif", fontSize:"0.9rem", background:"#F5F0EB", color:"#2C2C2C", outline:"none" }} />
          </div>
          {err && <p style={{ color:"#ef4444", fontFamily:"sans-serif", fontSize:"0.8rem" }}>{err}</p>}
          <button type="submit" style={{ background:"#6B7F5E", color:"white", border:"none", borderRadius:40, padding:"0.75rem", fontFamily:"sans-serif", fontSize:"0.9rem", fontWeight:600, cursor:"pointer" }}>Giriş Yap</button>
        </form>
        <Link href="/" style={{ display:"block", marginTop:"1.5rem", fontFamily:"sans-serif", fontSize:"0.8rem", color:"#7A7A7A", textDecoration:"none" }}>← Ana sayfaya dön</Link>
      </div>
    </div>
  );

  const TABS = [
    { id:"messages" as const, label:"Mesajlar", icon:<MessageSquare size={16}/>, badge:unread },
    { id:"blog" as const, label:"Blog", icon:<FileText size={16}/> },
    { id:"projects" as const, label:"Projeler", icon:<FolderKanban size={16}/> },
    { id:"agents" as const, label:"AI Ofisi", icon:<Bot size={16}/> },
    { id:"settings" as const, label:"Ayarlar", icon:<TrendingUp size={16}/> },
  ];

  return (
    <div style={{ minHeight:"100vh", background:"#F5F0EB", display:"flex" }}>
      {/* SIDEBAR */}
      <aside style={{ width:220, background:"#1A1A1A", display:"flex", flexDirection:"column" as const, position:"fixed" as const, top:0, left:0, bottom:0 }}>
        <div style={{ padding:"1.25rem 1.25rem", borderBottom:"1px solid rgba(255,255,255,0.06)", display:"flex", alignItems:"center", gap:"0.75rem" }}>
          <Image src="/logo.jpg" alt="KD" width={34} height={34} style={{ borderRadius:8 }} unoptimized />
          <div>
            <div style={{ color:"white", fontFamily:"sans-serif", fontSize:"0.8rem", fontWeight:700 }}>Admin</div>
            <div style={{ color:"rgba(255,255,255,0.3)", fontFamily:"sans-serif", fontSize:"0.65rem" }}>Kerem Demir</div>
          </div>
        </div>
        <nav style={{ flex:1, padding:"0.75rem 0" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={()=>setTab(t.id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:"0.65rem", padding:"0.7rem 1.25rem", background:tab===t.id?"rgba(107,127,94,0.18)":"transparent", border:"none", borderLeft:tab===t.id?"3px solid #6B7F5E":"3px solid transparent", color:tab===t.id?"#8FA07E":"rgba(255,255,255,0.4)", cursor:"pointer", fontFamily:"sans-serif", fontSize:"0.82rem", textAlign:"left" as const, position:"relative" as const }}>
              {t.icon}{t.label}
              {t.badge ? <span style={{ marginLeft:"auto", background:"#ef4444", color:"white", borderRadius:10, padding:"0.1rem 0.4rem", fontSize:"0.65rem", fontWeight:700 }}>{t.badge}</span> : null}
            </button>
          ))}
        </nav>
        {/* Stats */}
        <div style={{ padding:"1rem 1.25rem", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          {[
            { label:"Aktif Ajan", value: AGENTS.filter(a=>a.status==="active").length, color:"#22c55e" },
            { label:"Okunmamış", value: unread, color:"#ef4444" },
          ].map(s => (
            <div key={s.label} style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.4rem" }}>
              <span style={{ fontFamily:"sans-serif", fontSize:"0.7rem", color:"rgba(255,255,255,0.3)" }}>{s.label}</span>
              <span style={{ fontFamily:"sans-serif", fontSize:"0.7rem", color:s.color, fontWeight:700 }}>{s.value}</span>
            </div>
          ))}
        </div>
        <div style={{ padding:"0.75rem 1.25rem", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          <Link href="/" style={{ display:"flex", alignItems:"center", gap:"0.5rem", color:"rgba(255,255,255,0.3)", textDecoration:"none", fontFamily:"sans-serif", fontSize:"0.75rem" }}>
            <Home size={12}/> Ana Sayfa
          </Link>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft:220, flex:1, padding:"2rem" }}>
        {/* MESSAGES */}
        {tab==="messages" && (
          <div>
            <div style={{ marginBottom:"1.75rem" }}>
              <h2 style={{ fontSize:"1.4rem", fontWeight:400, marginBottom:"0.25rem" }}>Gelen Mesajlar</h2>
              <p style={{ fontFamily:"sans-serif", fontSize:"0.8rem", color:"#7A7A7A" }}>{unread>0?`${unread} okunmamış mesaj`:"Tümü okundu"}</p>
            </div>
            {messages.length===0 ? (
              <div style={{ background:"white", borderRadius:16, padding:"4rem", textAlign:"center" as const, color:"#7A7A7A" }}>
                <Mail size={36} style={{ margin:"0 auto 1rem", color:"#6B7F5E", opacity:0.4, display:"block" }}/>
                <p style={{ fontFamily:"sans-serif", fontSize:"0.9rem" }}>Henüz mesaj yok</p>
                <p style={{ fontFamily:"sans-serif", fontSize:"0.8rem", marginTop:"0.4rem", opacity:0.7 }}>İletişim formundan gelen mesajlar burada görünür</p>
              </div>
            ) : (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.5rem" }}>
                <div style={{ display:"flex", flexDirection:"column" as const, gap:"0.6rem" }}>
                  {messages.map(msg => (
                    <div key={msg.id} onClick={()=>{setSelected(msg);markRead(msg.id);}}
                      style={{ background:"white", borderRadius:12, padding:"1rem 1.25rem", cursor:"pointer", borderLeft:`3px solid ${msg.read?"transparent":"#6B7F5E"}`, boxShadow:selected?.id===msg.id?"0 0 0 2px #6B7F5E":"0 2px 10px rgba(0,0,0,0.04)", transition:"all 0.2s" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.2rem" }}>
                        <span style={{ fontFamily:"sans-serif", fontSize:"0.88rem", fontWeight:msg.read?400:700, color:"#1A1A1A" }}>{msg.name}</span>
                        <span style={{ fontFamily:"sans-serif", fontSize:"0.68rem", color:"#7A7A7A" }}>{new Date(msg.date).toLocaleDateString("tr-TR")}</span>
                      </div>
                      {msg.subject && <div style={{ fontFamily:"sans-serif", fontSize:"0.78rem", color:"#4A4A4A", marginBottom:"0.2rem", fontWeight:500 }}>{msg.subject}</div>}
                      <p style={{ fontFamily:"sans-serif", fontSize:"0.75rem", color:"#7A7A7A", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" as const }}>{msg.message}</p>
                    </div>
                  ))}
                </div>
                <div>
                  {selected ? (
                    <div style={{ background:"white", borderRadius:16, padding:"1.5rem", position:"sticky" as const, top:"2rem" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"1.5rem" }}>
                        <div>
                          <h3 style={{ fontSize:"1rem", fontWeight:600, fontFamily:"sans-serif", marginBottom:"0.2rem" }}>{selected.name}</h3>
                          <a href={`mailto:${selected.email}`} style={{ fontFamily:"sans-serif", fontSize:"0.78rem", color:"#6B7F5E", textDecoration:"none" }}>{selected.email}</a>
                        </div>
                        <button onClick={()=>del(selected.id)} style={{ background:"rgba(239,68,68,0.1)", border:"none", borderRadius:8, padding:"0.4rem", cursor:"pointer", color:"#ef4444" }}><Trash2 size={15}/></button>
                      </div>
                      {selected.subject && <div style={{ fontFamily:"sans-serif", fontSize:"0.8rem", fontWeight:600, color:"#4A4A4A", marginBottom:"0.75rem", padding:"0.4rem 0.75rem", background:"rgba(107,127,94,0.08)", borderRadius:8, display:"inline-block" }}>{selected.subject}</div>}
                      <p style={{ fontFamily:"sans-serif", fontSize:"0.88rem", lineHeight:1.75, color:"#4A4A4A", marginBottom:"1.5rem" }}>{selected.message}</p>
                      <div style={{ fontFamily:"sans-serif", fontSize:"0.7rem", color:"#7A7A7A" }}>{new Date(selected.date).toLocaleString("tr-TR")}</div>
                      <a href={`mailto:${selected.email}`} style={{ display:"inline-block", marginTop:"1rem", background:"#6B7F5E", color:"white", padding:"0.5rem 1rem", borderRadius:40, textDecoration:"none", fontFamily:"sans-serif", fontSize:"0.8rem", fontWeight:600 }}>Yanıtla</a>
                    </div>
                  ) : (
                    <div style={{ background:"white", borderRadius:16, padding:"4rem", textAlign:"center" as const, color:"#7A7A7A" }}>
                      <Eye size={28} style={{ margin:"0 auto 1rem", opacity:0.3, display:"block" }}/>
                      <p style={{ fontFamily:"sans-serif", fontSize:"0.82rem" }}>Okumak için bir mesaj seçin</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* BLOG */}
        {tab==="blog" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.75rem" }}>
              <div><h2 style={{ fontSize:"1.4rem", fontWeight:400, marginBottom:"0.25rem" }}>Blog Yazıları</h2><p style={{ fontFamily:"sans-serif", fontSize:"0.8rem", color:"#7A7A7A" }}>5 yayınlanmış yazı</p></div>
              <button style={{ background:"#6B7F5E", color:"white", border:"none", borderRadius:40, padding:"0.55rem 1.1rem", fontFamily:"sans-serif", fontSize:"0.8rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.4rem", fontWeight:600 }}><Plus size={15}/>Yeni Yazı</button>
            </div>
            <div style={{ background:"white", borderRadius:16, overflow:"hidden", boxShadow:"0 2px 20px rgba(0,0,0,0.04)" }}>
              {[
                { title:"Genç Yazılımcı Olmak", date:"14 Ara 2026", status:"Yayında", views:142 },
                { title:"Next.js ile İlk Proje Deneyimim", date:"2 Kas 2026", status:"Yayında", views:98 },
                { title:"Sağlıklı Yaşam ve Üretkenlik", date:"18 Eki 2026", status:"Yayında", views:211 },
                { title:"Neden TypeScript?", date:"5 Eyl 2026", status:"Yayında", views:167 },
                { title:"5000 Takipçiye Nasıl Ulaştım?", date:"12 Ağu 2026", status:"Yayında", views:289 },
              ].map((post, i) => (
                <div key={post.title} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"1rem 1.5rem", borderBottom:i<4?"1px solid rgba(107,127,94,0.08)":"none" }}>
                  <div>
                    <div style={{ fontFamily:"sans-serif", fontSize:"0.88rem", fontWeight:600, marginBottom:"0.2rem" }}>{post.title}</div>
                    <div style={{ display:"flex", gap:"0.75rem", fontFamily:"sans-serif", fontSize:"0.72rem", color:"#7A7A7A" }}>
                      <span>{post.date}</span>
                      <span style={{ color:"#22c55e", fontWeight:600 }}>● {post.status}</span>
                      <span style={{ display:"flex", alignItems:"center", gap:"0.2rem" }}><TrendingUp size={10}/>{post.views}</span>
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:"0.4rem" }}>
                    <button style={{ background:"rgba(107,127,94,0.1)", border:"none", borderRadius:8, padding:"0.35rem 0.7rem", fontFamily:"sans-serif", fontSize:"0.72rem", color:"#6B7F5E", cursor:"pointer", fontWeight:600 }}>Düzenle</button>
                    <button style={{ background:"rgba(239,68,68,0.1)", border:"none", borderRadius:8, padding:"0.35rem 0.7rem", fontFamily:"sans-serif", fontSize:"0.72rem", color:"#ef4444", cursor:"pointer", fontWeight:600 }}>Sil</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {tab==="projects" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.75rem" }}>
              <div><h2 style={{ fontSize:"1.4rem", fontWeight:400, marginBottom:"0.25rem" }}>Projeler</h2><p style={{ fontFamily:"sans-serif", fontSize:"0.8rem", color:"#7A7A7A" }}>3 aktif proje</p></div>
              <button style={{ background:"#6B7F5E", color:"white", border:"none", borderRadius:40, padding:"0.55rem 1.1rem", fontFamily:"sans-serif", fontSize:"0.8rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.4rem", fontWeight:600 }}><Plus size={15}/>Yeni Proje</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"1.25rem" }}>
              {[
                { title:"Uzm. Dr. Mustafa Volkan Demir", url:"drmvolkandemir.com", status:"Aktif", tech:"Next.js", icon:"🏥", views:"1.2K/ay" },
                { title:"Kerem'in Sağlıklı Dünyası Instagram Hesabı", url:"@kereminsagliklidunyasi", status:"Aktif", tech:"Instagram", icon:"📱", views:"5K+ takipçi" },
                { title:"Kerem'in Sağlıklı Dünyası Web Sitesi", url:"kereminsagliklidunyasi.vercel.app", status:"Aktif", tech:"Vercel", icon:"🌿", views:"800/ay" },
              ].map(p => (
                <div key={p.title} style={{ background:"white", borderRadius:16, padding:"1.5rem", boxShadow:"0 2px 20px rgba(0,0,0,0.04)" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.75rem" }}>
                    <span style={{ fontSize:"1.75rem" }}>{p.icon}</span>
                    <span style={{ background:"rgba(34,197,94,0.1)", color:"#16a34a", fontFamily:"sans-serif", fontSize:"0.68rem", padding:"0.2rem 0.6rem", borderRadius:20, fontWeight:700, alignSelf:"start" }}>● {p.status}</span>
                  </div>
                  <h3 style={{ fontFamily:"sans-serif", fontSize:"0.9rem", fontWeight:700, marginBottom:"0.2rem" }}>{p.title}</h3>
                  <p style={{ fontFamily:"sans-serif", fontSize:"0.72rem", color:"#7A7A7A", marginBottom:"0.75rem" }}>{p.url}</p>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ background:"rgba(107,127,94,0.1)", color:"#4A5A40", fontFamily:"sans-serif", fontSize:"0.68rem", padding:"0.2rem 0.6rem", borderRadius:20, fontWeight:600 }}>{p.tech}</span>
                    <span style={{ fontFamily:"sans-serif", fontSize:"0.68rem", color:"#7A7A7A", display:"flex", alignItems:"center", gap:"0.2rem" }}><TrendingUp size={10}/>{p.views}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AGENTS */}
        {tab==="agents" && (
          <div>
            <div style={{ marginBottom:"1.75rem" }}>
              <h2 style={{ fontSize:"1.4rem", fontWeight:400, marginBottom:"0.25rem" }}>AI Ofisi</h2>
              <p style={{ fontFamily:"sans-serif", fontSize:"0.8rem", color:"#7A7A7A" }}>
                {AGENTS.filter(a=>a.status==="active").length} aktif · {AGENTS.filter(a=>a.status==="busy").length} meşgul · {AGENTS.filter(a=>a.status==="idle").length} boşta
              </p>
            </div>

            {/* Office floor */}
            <div style={{ background:"white", borderRadius:20, padding:"1.75rem", boxShadow:"0 4px 30px rgba(0,0,0,0.05)", marginBottom:"1.5rem" }}>
              <div style={{ fontFamily:"sans-serif", fontSize:"0.68rem", color:"#7A7A7A", marginBottom:"1.25rem", letterSpacing:"0.1em", textTransform:"uppercase" as const, display:"flex", alignItems:"center", gap:"0.4rem" }}>
                🏢 KD Teknoloji Ofisi — Zemin Kat
              </div>
              {/* Corridor */}
              <div style={{ background:"rgba(107,127,94,0.04)", borderRadius:8, padding:"0.4rem", textAlign:"center" as const, fontFamily:"sans-serif", fontSize:"0.65rem", color:"#7A7A7A", letterSpacing:"0.1em", marginBottom:"1rem" }}>
                — KORIDOR —
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"0.9rem" }}>
                {AGENTS.map(agent => (
                  <div key={agent.id} onClick={()=>setSelAgent(selAgent?.id===agent.id?null:agent)}
                    style={{ background:selAgent?.id===agent.id?"rgba(107,127,94,0.1)":"rgba(245,240,235,0.6)", border:`2px solid ${selAgent?.id===agent.id?"#6B7F5E":"rgba(107,127,94,0.15)"}`, borderRadius:14, padding:"1.1rem", cursor:"pointer", transition:"all 0.2s", position:"relative" as const }}>
                    <div style={{ position:"absolute" as const, top:9, right:9, width:7, height:7, borderRadius:"50%", background:STATUS_COLORS[agent.status], boxShadow:`0 0 5px ${STATUS_COLORS[agent.status]}` }}/>
                    <div style={{ background:"white", borderRadius:9, padding:"0.65rem", marginBottom:"0.65rem", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.6rem", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", position:"relative" as const }}>
                      {agent.avatar}
                      <div style={{ position:"absolute" as const, bottom:-5, right:7, background:"#1A1A1A", borderRadius:4, padding:"1px 3px", fontSize:"0.45rem", color:STATUS_COLORS[agent.status], fontFamily:"monospace" }}>▮</div>
                    </div>
                    <div style={{ fontFamily:"sans-serif", fontSize:"0.75rem", fontWeight:700, color:"#1A1A1A", marginBottom:"0.1rem" }}>{agent.name}</div>
                    <div style={{ fontFamily:"sans-serif", fontSize:"0.65rem", color:"#7A7A7A", marginBottom:"0.4rem" }}>{agent.role}</div>
                    <div style={{ fontFamily:"sans-serif", fontSize:"0.6rem", color:STATUS_COLORS[agent.status], fontWeight:700, display:"flex", alignItems:"center", gap:"0.25rem" }}>
                      <span style={{ width:5, height:5, borderRadius:"50%", background:STATUS_COLORS[agent.status], display:"inline-block" }}/>
                      {STATUS_LABELS[agent.status]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Agent detail */}
            {selAgent && (
              <div style={{ background:"white", borderRadius:20, padding:"1.75rem", boxShadow:"0 4px 30px rgba(0,0,0,0.05)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"1.5rem" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
                    <div style={{ fontSize:"2.2rem", background:`${selAgent.color}15`, borderRadius:12, padding:"0.5rem 0.7rem" }}>{selAgent.avatar}</div>
                    <div>
                      <h3 style={{ fontFamily:"sans-serif", fontSize:"1rem", fontWeight:700, marginBottom:"0.2rem" }}>{selAgent.name}</h3>
                      <p style={{ fontFamily:"sans-serif", fontSize:"0.78rem", color:"#7A7A7A" }}>{selAgent.specialty}</p>
                    </div>
                  </div>
                  <button onClick={()=>setSelAgent(null)} style={{ background:"none", border:"none", cursor:"pointer", color:"#7A7A7A", padding:"0.25rem" }}><X size={16}/></button>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.5rem" }}>
                  <div>
                    <div style={{ fontFamily:"sans-serif", fontSize:"0.68rem", color:"#7A7A7A", marginBottom:"0.6rem", textTransform:"uppercase" as const, letterSpacing:"0.1em", fontWeight:600 }}>Aktif Görevler</div>
                    {selAgent.tasks.map(task => (
                      <div key={task} style={{ display:"flex", alignItems:"center", gap:"0.5rem", fontFamily:"sans-serif", fontSize:"0.82rem", color:"#4A4A4A", marginBottom:"0.4rem" }}>
                        {selAgent.status==="busy"?<Clock size={13} style={{ color:"#3b82f6" }}/>:selAgent.status==="active"?<CheckCircle size={13} style={{ color:"#22c55e" }}/>:<AlertCircle size={13} style={{ color:"#f59e0b" }}/>}
                        {task}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ fontFamily:"sans-serif", fontSize:"0.68rem", color:"#7A7A7A", marginBottom:"0.6rem", textTransform:"uppercase" as const, letterSpacing:"0.1em", fontWeight:600 }}>Durum</div>
                    <div style={{ background:`${STATUS_COLORS[selAgent.status]}15`, borderRadius:10, padding:"0.9rem", display:"flex", alignItems:"center", gap:"0.65rem" }}>
                      <div style={{ width:9, height:9, borderRadius:"50%", background:STATUS_COLORS[selAgent.status], boxShadow:`0 0 7px ${STATUS_COLORS[selAgent.status]}`, flexShrink:0 }}/>
                      <div>
                        <div style={{ fontFamily:"sans-serif", fontSize:"0.82rem", fontWeight:700, color:STATUS_COLORS[selAgent.status] }}>{STATUS_LABELS[selAgent.status]}</div>
                        <div style={{ fontFamily:"sans-serif", fontSize:"0.7rem", color:"#7A7A7A", marginTop:"0.1rem" }}>
                          {selAgent.status==="busy"?"Görev üzerinde çalışıyor":selAgent.status==="active"?"Hazır ve çalışıyor":"Görev bekliyor"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Legend */}
            <div style={{ display:"flex", gap:"1.25rem", marginTop:"0.75rem" }}>
              {Object.entries(STATUS_COLORS).map(([k,c]) => (
                <div key={k} style={{ display:"flex", alignItems:"center", gap:"0.35rem", fontFamily:"sans-serif", fontSize:"0.7rem", color:"#7A7A7A" }}>
                  <span style={{ width:7, height:7, borderRadius:"50%", background:c, display:"inline-block" }}/>
                  {STATUS_LABELS[k as AgentStatus]}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab==="settings" && (
          <div>
            <div style={{ marginBottom:"1.75rem" }}>
              <h2 style={{ fontSize:"1.4rem", fontWeight:400, marginBottom:"0.25rem" }}>Ayarlar</h2>
              <p style={{ fontFamily:"sans-serif", fontSize:"0.8rem", color:"#7A7A7A" }}>Site istatistiklerini buradan güncelleyebilirsin.</p>
            </div>
            <div style={{ background:"white", borderRadius:16, padding:"2rem", maxWidth:420, boxShadow:"0 2px 20px rgba(0,0,0,0.04)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", marginBottom:"1.25rem" }}>
                <span style={{ fontSize:"1.4rem" }}>📱</span>
                <div>
                  <div style={{ fontFamily:"sans-serif", fontWeight:700, fontSize:"0.9rem" }}>Instagram Takipçi Sayısı</div>
                  <div style={{ fontFamily:"sans-serif", fontSize:"0.75rem", color:"#7A7A7A" }}>Ana sayfada ve istatistiklerde gösterilir</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:"0.75rem", alignItems:"center" }}>
                <input
                  type="number"
                  value={igCount}
                  onChange={e => { setIgCount(e.target.value); setIgSaved(false); }}
                  placeholder="142"
                  style={{ flex:1, padding:"0.7rem 1rem", border:"1.5px solid rgba(107,127,94,0.25)", borderRadius:10, fontFamily:"sans-serif", fontSize:"1rem", color:"#2C2C2C", background:"#F5F0EB", outline:"none" }}
                />
                <button
                  onClick={() => { localStorage.setItem("kd_instagram_followers", igCount); setIgSaved(true); setTimeout(()=>setIgSaved(false),2000); }}
                  style={{ background:"#6B7F5E", color:"white", border:"none", borderRadius:10, padding:"0.7rem 1.25rem", fontFamily:"sans-serif", fontSize:"0.85rem", fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" as const }}
                >
                  {igSaved ? "✓ Kaydedildi" : "Kaydet"}
                </button>
              </div>
              {igSaved && <p style={{ fontFamily:"sans-serif", fontSize:"0.75rem", color:"#22c55e", marginTop:"0.75rem" }}>Ana sayfayı yenile — değişiklik görünecek.</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
