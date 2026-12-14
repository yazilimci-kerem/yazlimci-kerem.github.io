"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageSquare, FileText, FolderKanban, Home, Lock, Mail, Eye, Trash2, Settings, ExternalLink, CheckCircle, TrendingUp } from "lucide-react";

type Message = { id: number; name: string; email: string; subject?: string; message: string; date: string; read: boolean; };

const BLOG_POSTS = [
  { title: "Genç Yazılımcı Olmak", date: "14 Ara 2026", href: "/blog/genc-yazilimci" },
  { title: "Next.js ile İlk Proje Deneyimim", date: "2 Kas 2026", href: "/blog/nextjs-deneyim" },
  { title: "Sağlıklı Yaşam ve Üretkenlik", date: "18 Eki 2026", href: "/blog/saglik-uretkenlik" },
  { title: "Neden TypeScript?", date: "5 Eyl 2026", href: "/blog/typescript-neden" },
];

const PROJECTS = [
  { title: "Uzm. Dr. Mustafa Volkan Demir", url: "https://drmvolkandemir.com", tech: "Next.js", icon: "🏥" },
  { title: "Kerem'in Sağlıklı Dünyası Instagram", url: "https://instagram.com/kereminsagliklidunyasi", tech: "Instagram", icon: "📱" },
  { title: "Kerem'in Sağlıklı Dünyası Web Sitesi", url: "https://kereminsagliklidunyasi.vercel.app", tech: "Vercel", icon: "🌿" },
];

export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<"messages"|"blog"|"projects"|"settings">("messages");
  const [igCount, setIgCount] = useState("142");
  const [igSaved, setIgSaved] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message|null>(null);
  const [siteTitle, setSiteTitle] = useState("Kerem Demir");
  const [titleSaved, setTitleSaved] = useState(false);

  useEffect(() => {
    if (auth) {
      setMessages(JSON.parse(localStorage.getItem("kd_messages") || "[]"));
      setIgCount(localStorage.getItem("kd_instagram_followers") || "142");
      setSiteTitle(localStorage.getItem("kd_site_title") || "Kerem Demir");
    }
  }, [auth]);

  const login = (e: React.FormEvent) => { e.preventDefault(); if (pw === "kerem2014") { setAuth(true); setErr(""); } else setErr("Hatalı şifre."); };
  const markRead = (id: number) => { const u = messages.map(m => m.id===id?{...m,read:true}:m); setMessages(u); localStorage.setItem("kd_messages",JSON.stringify(u)); };
  const del = (id: number) => { const u = messages.filter(m=>m.id!==id); setMessages(u); localStorage.setItem("kd_messages",JSON.stringify(u)); if(selected?.id===id) setSelected(null); };
  const unread = messages.filter(m=>!m.read).length;

  if (!auth) return (
    <div style={{minHeight:"100vh",background:"#F5F0EB",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{background:"white",borderRadius:24,padding:"3rem",width:"100%",maxWidth:400,boxShadow:"0 8px 60px rgba(0,0,0,0.08)",textAlign:"center" as const}}>
        <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={64} height={64} style={{borderRadius:12,margin:"0 auto 1.5rem",display:"block"}} unoptimized />
        <h1 style={{fontSize:"1.5rem",fontWeight:400,marginBottom:"0.5rem"}}>Admin Paneli</h1>
        <p style={{fontFamily:"sans-serif",fontSize:"0.85rem",color:"#7A7A7A",marginBottom:"2rem"}}>Erişim için şifrenizi girin</p>
        <form onSubmit={login} style={{display:"flex",flexDirection:"column" as const,gap:"1rem"}}>
          <div style={{position:"relative" as const}}>
            <Lock size={16} style={{position:"absolute" as const,left:12,top:"50%",transform:"translateY(-50%)",color:"#6B7F5E"}} />
            <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Şifre" style={{width:"100%",padding:"0.75rem 1rem 0.75rem 2.5rem",border:"1.5px solid rgba(107,127,94,0.2)",borderRadius:10,fontFamily:"sans-serif",fontSize:"0.9rem",background:"#F5F0EB",color:"#2C2C2C",outline:"none"}} />
          </div>
          {err && <p style={{color:"#ef4444",fontFamily:"sans-serif",fontSize:"0.8rem"}}>{err}</p>}
          <button type="submit" style={{background:"#6B7F5E",color:"white",border:"none",borderRadius:40,padding:"0.75rem",fontFamily:"sans-serif",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"}}>Giriş Yap</button>
        </form>
        <Link href="/" style={{display:"block",marginTop:"1.5rem",fontFamily:"sans-serif",fontSize:"0.8rem",color:"#7A7A7A",textDecoration:"none"}}>← Ana sayfaya dön</Link>
      </div>
    </div>
  );

  const TABS = [
    {id:"messages" as const,label:"Mesajlar",icon:<MessageSquare size={16}/>,badge:unread},
    {id:"blog" as const,label:"Blog",icon:<FileText size={16}/>},
    {id:"projects" as const,label:"Projeler",icon:<FolderKanban size={16}/>},
    {id:"settings" as const,label:"Ayarlar",icon:<Settings size={16}/>},
  ];

  const STAT = [
    {label:"Toplam Mesaj",value:messages.length,color:"#6B7F5E",icon:<MessageSquare size={18}/>},
    {label:"Okunmamış",value:unread,color:"#ef4444",icon:<Mail size={18}/>},
    {label:"Blog Yazısı",value:BLOG_POSTS.length,color:"#4A5A40",icon:<FileText size={18}/>},
    {label:"Aktif Proje",value:PROJECTS.length,color:"#8FA07E",icon:<FolderKanban size={18}/>},
  ];

  return (
    <div style={{minHeight:"100vh",background:"#F5F0EB",display:"flex"}}>
      <aside style={{width:220,background:"#1A1A1A",display:"flex",flexDirection:"column" as const,position:"fixed" as const,top:0,left:0,bottom:0}}>
        <div style={{padding:"1.25rem",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",gap:"0.75rem"}}>
          <Image src="/yazlimci-kerem.github.io/logo.jpg" alt="KD" width={34} height={34} style={{borderRadius:8}} unoptimized />
          <div>
            <div style={{color:"white",fontFamily:"sans-serif",fontSize:"0.8rem",fontWeight:700}}>Admin</div>
            <div style={{color:"rgba(255,255,255,0.3)",fontFamily:"sans-serif",fontSize:"0.65rem"}}>Kerem Demir</div>
          </div>
        </div>
        <nav style={{flex:1,padding:"0.75rem 0"}}>
          {TABS.map(t => (
            <button key={t.id} onClick={()=>setTab(t.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:"0.65rem",padding:"0.7rem 1.25rem",background:tab===t.id?"rgba(107,127,94,0.18)":"transparent",border:"none",borderLeft:tab===t.id?"3px solid #6B7F5E":"3px solid transparent",color:tab===t.id?"#8FA07E":"rgba(255,255,255,0.4)",cursor:"pointer",fontFamily:"sans-serif",fontSize:"0.82rem",textAlign:"left" as const,position:"relative" as const}}>
              {t.icon}{t.label}
              {t.badge ? <span style={{marginLeft:"auto",background:"#ef4444",color:"white",borderRadius:10,padding:"0.1rem 0.4rem",fontSize:"0.65rem",fontWeight:700}}>{t.badge}</span> : null}
            </button>
          ))}
        </nav>
        <div style={{padding:"1rem 1.25rem",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          {[{label:"Mesaj",value:messages.length,color:"#6B7F5E"},{label:"Okunmamış",value:unread,color:"#ef4444"}].map(s => (
            <div key={s.label} style={{display:"flex",justifyContent:"space-between",marginBottom:"0.4rem"}}>
              <span style={{fontFamily:"sans-serif",fontSize:"0.7rem",color:"rgba(255,255,255,0.3)"}}>{s.label}</span>
              <span style={{fontFamily:"sans-serif",fontSize:"0.7rem",color:s.color,fontWeight:700}}>{s.value}</span>
            </div>
          ))}
        </div>
        <div style={{padding:"0.75rem 1.25rem",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          <Link href="/" style={{display:"flex",alignItems:"center",gap:"0.5rem",color:"rgba(255,255,255,0.3)",textDecoration:"none",fontFamily:"sans-serif",fontSize:"0.75rem"}}>
            <Home size={12}/> Ana Sayfa
          </Link>
        </div>
      </aside>

      <main style={{marginLeft:220,flex:1,padding:"2rem"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1rem",marginBottom:"2rem"}}>
          {STAT.map(s => (
            <div key={s.label} style={{background:"white",borderRadius:14,padding:"1.25rem 1.5rem",boxShadow:"0 2px 20px rgba(0,0,0,0.04)",display:"flex",alignItems:"center",gap:"1rem"}}>
              <div style={{color:s.color,opacity:0.8}}>{s.icon}</div>
              <div>
                <div style={{fontFamily:"sans-serif",fontSize:"1.5rem",fontWeight:700,color:s.color,lineHeight:1}}>{s.value}</div>
                <div style={{fontFamily:"sans-serif",fontSize:"0.7rem",color:"#7A7A7A",marginTop:"0.2rem"}}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {tab==="messages" && (
          <div>
            <div style={{marginBottom:"1.75rem"}}>
              <h2 style={{fontSize:"1.4rem",fontWeight:400,marginBottom:"0.25rem"}}>Gelen Mesajlar</h2>
              <p style={{fontFamily:"sans-serif",fontSize:"0.8rem",color:"#7A7A7A"}}>{unread>0?`${unread} okunmamış mesaj`:"Tümü okundu"}</p>
            </div>
            {messages.length===0 ? (
              <div style={{background:"white",borderRadius:16,padding:"4rem",textAlign:"center" as const,color:"#7A7A7A"}}>
                <Mail size={36} style={{margin:"0 auto 1rem",color:"#6B7F5E",opacity:0.4,display:"block"}}/>
                <p style={{fontFamily:"sans-serif",fontSize:"0.9rem"}}>Henüz mesaj yok</p>
                <p style={{fontFamily:"sans-serif",fontSize:"0.8rem",marginTop:"0.4rem",opacity:0.7}}>İletişim formundan gelen mesajlar burada görünür</p>
              </div>
            ) : (
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}}>
                <div style={{display:"flex",flexDirection:"column" as const,gap:"0.6rem"}}>
                  {messages.map(msg => (
                    <div key={msg.id} onClick={()=>{setSelected(msg);markRead(msg.id);}}
                      style={{background:"white",borderRadius:12,padding:"1rem 1.25rem",cursor:"pointer",borderLeft:`3px solid ${msg.read?"transparent":"#6B7F5E"}`,boxShadow:selected?.id===msg.id?"0 0 0 2px #6B7F5E":"0 2px 10px rgba(0,0,0,0.04)"}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:"0.2rem"}}>
                        <span style={{fontFamily:"sans-serif",fontSize:"0.88rem",fontWeight:msg.read?400:700,color:"#1A1A1A"}}>{msg.name}</span>
                        <span style={{fontFamily:"sans-serif",fontSize:"0.68rem",color:"#7A7A7A"}}>{new Date(msg.date).toLocaleDateString("tr-TR")}</span>
                      </div>
                      {msg.subject && <div style={{fontFamily:"sans-serif",fontSize:"0.78rem",color:"#4A4A4A",marginBottom:"0.2rem",fontWeight:500}}>{msg.subject}</div>}
                      <p style={{fontFamily:"sans-serif",fontSize:"0.75rem",color:"#7A7A7A",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" as const}}>{msg.message}</p>
                    </div>
                  ))}
                </div>
                <div>
                  {selected ? (
                    <div style={{background:"white",borderRadius:16,padding:"1.5rem",position:"sticky" as const,top:"2rem"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:"1.5rem"}}>
                        <div>
                          <h3 style={{fontSize:"1rem",fontWeight:600,fontFamily:"sans-serif",marginBottom:"0.2rem"}}>{selected.name}</h3>
                          <a href={`mailto:${selected.email}`} style={{fontFamily:"sans-serif",fontSize:"0.78rem",color:"#6B7F5E",textDecoration:"none"}}>{selected.email}</a>
                        </div>
                        <button onClick={()=>del(selected.id)} style={{background:"rgba(239,68,68,0.1)",border:"none",borderRadius:8,padding:"0.4rem",cursor:"pointer",color:"#ef4444"}}><Trash2 size={15}/></button>
                      </div>
                      {selected.subject && <div style={{fontFamily:"sans-serif",fontSize:"0.8rem",fontWeight:600,color:"#4A4A4A",marginBottom:"0.75rem",padding:"0.4rem 0.75rem",background:"rgba(107,127,94,0.08)",borderRadius:8,display:"inline-block"}}>{selected.subject}</div>}
                      <p style={{fontFamily:"sans-serif",fontSize:"0.88rem",lineHeight:1.75,color:"#4A4A4A",marginBottom:"1.5rem"}}>{selected.message}</p>
                      <div style={{fontFamily:"sans-serif",fontSize:"0.7rem",color:"#7A7A7A"}}>{new Date(selected.date).toLocaleString("tr-TR")}</div>
                      <a href={`mailto:${selected.email}`} style={{display:"inline-block",marginTop:"1rem",background:"#6B7F5E",color:"white",padding:"0.5rem 1rem",borderRadius:40,textDecoration:"none",fontFamily:"sans-serif",fontSize:"0.8rem",fontWeight:600}}>Yanıtla</a>
                    </div>
                  ) : (
                    <div style={{background:"white",borderRadius:16,padding:"4rem",textAlign:"center" as const,color:"#7A7A7A"}}>
                      <Eye size={28} style={{margin:"0 auto 1rem",opacity:0.3,display:"block"}}/>
                      <p style={{fontFamily:"sans-serif",fontSize:"0.82rem"}}>Okumak için bir mesaj seçin</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {tab==="blog" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.75rem"}}>
              <div><h2 style={{fontSize:"1.4rem",fontWeight:400,marginBottom:"0.25rem"}}>Blog Yazıları</h2><p style={{fontFamily:"sans-serif",fontSize:"0.8rem",color:"#7A7A7A"}}>{BLOG_POSTS.length} yayınlanmış yazı</p></div>
              <Link href="/blog" target="_blank" style={{background:"#6B7F5E",color:"white",border:"none",borderRadius:40,padding:"0.55rem 1.1rem",fontFamily:"sans-serif",fontSize:"0.8rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"0.4rem",fontWeight:600,textDecoration:"none"}}>
                <ExternalLink size={14}/> Blogu Görüntüle
              </Link>
            </div>
            <div style={{background:"white",borderRadius:16,overflow:"hidden",boxShadow:"0 2px 20px rgba(0,0,0,0.04)"}}>
              {BLOG_POSTS.map((post,i) => (
                <div key={post.title} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"1rem 1.5rem",borderBottom:i<BLOG_POSTS.length-1?"1px solid rgba(107,127,94,0.08)":"none"}}>
                  <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
                    <CheckCircle size={16} style={{color:"#22c55e",flexShrink:0}}/>
                    <div>
                      <div style={{fontFamily:"sans-serif",fontSize:"0.88rem",fontWeight:600,marginBottom:"0.1rem"}}>{post.title}</div>
                      <div style={{fontFamily:"sans-serif",fontSize:"0.72rem",color:"#7A7A7A"}}>{post.date} · <span style={{color:"#22c55e",fontWeight:600}}>Yayında</span></div>
                    </div>
                  </div>
                  <Link href={post.href} target="_blank" style={{background:"rgba(107,127,94,0.1)",border:"none",borderRadius:8,padding:"0.35rem 0.7rem",fontFamily:"sans-serif",fontSize:"0.72rem",color:"#6B7F5E",cursor:"pointer",fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",gap:"0.3rem"}}>
                    <Eye size={12}/> Görüntüle
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="projects" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.75rem"}}>
              <div><h2 style={{fontSize:"1.4rem",fontWeight:400,marginBottom:"0.25rem"}}>Projeler</h2><p style={{fontFamily:"sans-serif",fontSize:"0.8rem",color:"#7A7A7A"}}>{PROJECTS.length} aktif proje</p></div>
              <Link href="/projeler" target="_blank" style={{background:"#6B7F5E",color:"white",border:"none",borderRadius:40,padding:"0.55rem 1.1rem",fontFamily:"sans-serif",fontSize:"0.8rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"0.4rem",fontWeight:600,textDecoration:"none"}}>
                <ExternalLink size={14}/> Projeleri Görüntüle
              </Link>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"1.25rem"}}>
              {PROJECTS.map(p => (
                <div key={p.title} style={{background:"white",borderRadius:16,padding:"1.5rem",boxShadow:"0 2px 20px rgba(0,0,0,0.04)"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:"0.75rem"}}>
                    <span style={{fontSize:"1.75rem"}}>{p.icon}</span>
                    <span style={{background:"rgba(34,197,94,0.1)",color:"#16a34a",fontFamily:"sans-serif",fontSize:"0.68rem",padding:"0.2rem 0.6rem",borderRadius:20,fontWeight:700}}>● Aktif</span>
                  </div>
                  <h3 style={{fontFamily:"sans-serif",fontSize:"0.88rem",fontWeight:700,marginBottom:"0.3rem",lineHeight:1.4}}>{p.title}</h3>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"1rem"}}>
                    <span style={{background:"rgba(107,127,94,0.1)",color:"#4A5A40",fontFamily:"sans-serif",fontSize:"0.68rem",padding:"0.2rem 0.6rem",borderRadius:20,fontWeight:600}}>{p.tech}</span>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" style={{color:"#6B7F5E",display:"flex",alignItems:"center",gap:"0.2rem",fontFamily:"sans-serif",fontSize:"0.72rem",textDecoration:"none",fontWeight:600}}>
                      Ziyaret <ExternalLink size={11}/>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="settings" && (
          <div>
            <div style={{marginBottom:"1.75rem"}}>
              <h2 style={{fontSize:"1.4rem",fontWeight:400,marginBottom:"0.25rem"}}>Ayarlar</h2>
              <p style={{fontFamily:"sans-serif",fontSize:"0.8rem",color:"#7A7A7A"}}>Site istatistiklerini buradan güncelleyebilirsin.</p>
            </div>
            <div style={{display:"flex",flexDirection:"column" as const,gap:"1.5rem",maxWidth:480}}>
              <div style={{background:"white",borderRadius:16,padding:"2rem",boxShadow:"0 2px 20px rgba(0,0,0,0.04)"}}>
                <div style={{display:"flex",alignItems:"center",gap:"0.75rem",marginBottom:"1.25rem"}}>
                  <span style={{fontSize:"1.4rem"}}>📱</span>
                  <div>
                    <div style={{fontFamily:"sans-serif",fontWeight:700,fontSize:"0.9rem"}}>Instagram Takipçi Sayısı</div>
                    <div style={{fontFamily:"sans-serif",fontSize:"0.75rem",color:"#7A7A7A"}}>Ana sayfada istatistik olarak gösterilir</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:"0.75rem",alignItems:"center"}}>
                  <input type="number" value={igCount} onChange={e=>{setIgCount(e.target.value);setIgSaved(false);}} placeholder="142"
                    style={{flex:1,padding:"0.7rem 1rem",border:"1.5px solid rgba(107,127,94,0.25)",borderRadius:10,fontFamily:"sans-serif",fontSize:"1rem",color:"#2C2C2C",background:"#F5F0EB",outline:"none"}} />
                  <button onClick={()=>{localStorage.setItem("kd_instagram_followers",igCount);setIgSaved(true);setTimeout(()=>setIgSaved(false),2000);}}
                    style={{background:igSaved?"#22c55e":"#6B7F5E",color:"white",border:"none",borderRadius:10,padding:"0.7rem 1.25rem",fontFamily:"sans-serif",fontSize:"0.85rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap" as const}}>
                    {igSaved?"✓ Kaydedildi":"Kaydet"}
                  </button>
                </div>
                {igSaved && <p style={{fontFamily:"sans-serif",fontSize:"0.75rem",color:"#22c55e",marginTop:"0.75rem"}}>Ana sayfayı yenile — değişiklik görünecek.</p>}
              </div>
              <div style={{background:"white",borderRadius:16,padding:"2rem",boxShadow:"0 2px 20px rgba(0,0,0,0.04)"}}>
                <div style={{display:"flex",alignItems:"center",gap:"0.75rem",marginBottom:"1.25rem"}}>
                  <span style={{fontSize:"1.4rem"}}>✏️</span>
                  <div>
                    <div style={{fontFamily:"sans-serif",fontWeight:700,fontSize:"0.9rem"}}>Site Başlığı</div>
                    <div style={{fontFamily:"sans-serif",fontSize:"0.75rem",color:"#7A7A7A"}}>Tarayıcı sekmesinde görünen ad</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:"0.75rem",alignItems:"center"}}>
                  <input type="text" value={siteTitle} onChange={e=>{setSiteTitle(e.target.value);setTitleSaved(false);}} placeholder="Kerem Demir"
                    style={{flex:1,padding:"0.7rem 1rem",border:"1.5px solid rgba(107,127,94,0.25)",borderRadius:10,fontFamily:"sans-serif",fontSize:"0.9rem",color:"#2C2C2C",background:"#F5F0EB",outline:"none"}} />
                  <button onClick={()=>{localStorage.setItem("kd_site_title",siteTitle);setTitleSaved(true);setTimeout(()=>setTitleSaved(false),2000);}}
                    style={{background:titleSaved?"#22c55e":"#6B7F5E",color:"white",border:"none",borderRadius:10,padding:"0.7rem 1.25rem",fontFamily:"sans-serif",fontSize:"0.85rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap" as const}}>
                    {titleSaved?"✓ Kaydedildi":"Kaydet"}
                  </button>
                </div>
              </div>
              <div style={{background:"white",borderRadius:16,padding:"2rem",boxShadow:"0 2px 20px rgba(0,0,0,0.04)"}}>
                <div style={{fontFamily:"sans-serif",fontWeight:700,fontSize:"0.9rem",marginBottom:"1rem"}}>Hızlı Bağlantılar</div>
                <div style={{display:"flex",flexDirection:"column" as const,gap:"0.6rem"}}>
                  {[{label:"Ana Sayfa",href:"/"},{label:"Blog",href:"/blog"},{label:"Projeler",href:"/projeler"},{label:"İletişim",href:"/iletisim"}].map(l => (
                    <Link key={l.href} href={l.href} target="_blank" style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0.6rem 0.9rem",background:"rgba(107,127,94,0.06)",borderRadius:8,textDecoration:"none",color:"#4A4A4A",fontFamily:"sans-serif",fontSize:"0.82rem",fontWeight:500}}>
                      {l.label} <ExternalLink size={12} style={{opacity:0.4}}/>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
