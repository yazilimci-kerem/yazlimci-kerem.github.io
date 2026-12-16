"use client";

export default function HeroMascot() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <style>{`
        @keyframes kd-float {
          0%,100% { transform: translateY(0px) rotate(-2deg); }
          50%      { transform: translateY(-22px) rotate(2deg); }
        }
        @keyframes kd-cape {
          0%,100% { transform: rotate(-4deg) skewY(0deg); }
          40%      { transform: rotate(6deg) skewY(5deg); }
          70%      { transform: rotate(-2deg) skewY(-2deg); }
        }
        @keyframes kd-blink {
          0%,90%,100% { transform: scaleY(1); }
          95%          { transform: scaleY(0.08); }
        }
        @keyframes kd-cursor {
          0%,49%  { opacity:1; }
          50%,100% { opacity:0; }
        }
        @keyframes kd-glow {
          0%,100% { opacity:.2; transform:scale(1); }
          50%     { opacity:.5; transform:scale(1.15); }
        }
        @keyframes kd-orbit1 {
          from { transform:rotate(0deg)   translateX(130px) rotate(0deg); }
          to   { transform:rotate(360deg) translateX(130px) rotate(-360deg); }
        }
        @keyframes kd-orbit2 {
          from { transform:rotate(120deg)  translateX(112px) rotate(-120deg); }
          to   { transform:rotate(480deg)  translateX(112px) rotate(-480deg); }
        }
        @keyframes kd-orbit3 {
          from { transform:rotate(240deg)  translateX(122px) rotate(-240deg); }
          to   { transform:rotate(600deg)  translateX(122px) rotate(-600deg); }
        }
        @keyframes kd-star {
          0%   { transform:rotate(0deg) scale(1); opacity:1; }
          50%  { transform:rotate(180deg) scale(1.4); opacity:.7; }
          100% { transform:rotate(360deg) scale(1); opacity:1; }
        }
        @keyframes kd-speed {
          0%,100% { opacity:.2; transform:translateX(0); }
          50%     { opacity:.45; transform:translateX(-8px); }
        }
        @keyframes kd-pulse {
          0%,100% { opacity:.12; }
          50%     { opacity:.3; }
        }
        .kd-body    { animation: kd-float  5s ease-in-out infinite; transform-origin: 50% 50%; }
        .kd-cape-g  { animation: kd-cape   3.5s ease-in-out infinite; transform-origin: 115px 150px; }
        .kd-eye-l   { animation: kd-blink  4s ease-in-out infinite; transform-origin: 100px 95px; }
        .kd-eye-r   { animation: kd-blink  4s ease-in-out infinite 0.1s; transform-origin: 130px 95px; }
        .kd-cur     { animation: kd-cursor 1.1s step-end infinite; }
        .kd-glow    { animation: kd-glow   3s ease-in-out infinite; }
        .kd-t1      { animation: kd-orbit1 7s linear infinite; }
        .kd-t2      { animation: kd-orbit2 10s linear infinite; }
        .kd-t3      { animation: kd-orbit3 14s linear infinite; }
        .kd-s1      { animation: kd-star   7s linear infinite; transform-origin: 32px 56px; }
        .kd-s2      { animation: kd-star   9s linear infinite reverse; transform-origin: 185px 70px; }
        .kd-s3      { animation: kd-star   11s linear infinite; transform-origin: 44px 190px; }
        .kd-spd     { animation: kd-speed  3s ease-in-out infinite; }
        .kd-ring    { animation: kd-pulse  2.5s ease-in-out infinite; }
      `}</style>

      {/* Glow halo */}
      <div className="kd-glow" style={{
        position: "absolute", inset: "0%", borderRadius: "50%",
        background: "radial-gradient(ellipse at 55% 60%, rgba(107,127,94,0.35) 0%, rgba(107,127,94,0.08) 50%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Orbit container */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div className="kd-t1">
          <span style={{ background:"#F7DF1E", color:"#111", fontFamily:"monospace", fontSize:"0.65rem", fontWeight:900, padding:"4px 9px", borderRadius:24, boxShadow:"0 3px 12px rgba(247,223,30,0.5)", whiteSpace:"nowrap" }}>{"</>"}</span>
        </div>
        <div className="kd-t2">
          <span style={{ background:"#3178C6", color:"#fff", fontFamily:"monospace", fontSize:"0.65rem", fontWeight:900, padding:"4px 9px", borderRadius:24, boxShadow:"0 3px 12px rgba(49,120,198,0.5)" }}>TS</span>
        </div>
        <div className="kd-t3">
          <span style={{ background:"#4A5A40", color:"#fff", fontFamily:"monospace", fontSize:"0.65rem", fontWeight:900, padding:"4px 9px", borderRadius:24, boxShadow:"0 3px 12px rgba(74,90,64,0.4)" }}>npm</span>
        </div>
      </div>

      <svg className="kd-body" viewBox="0 0 230 340" style={{ width:"100%", overflow:"visible", filter:"drop-shadow(0 30px 60px rgba(0,0,0,0.2))" }}>
        <defs>
          {/* Skin */}
          <radialGradient id="g-skin" cx="40%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFE0B5"/>
            <stop offset="70%" stopColor="#FFBE82"/>
            <stop offset="100%" stopColor="#E8984A"/>
          </radialGradient>
          {/* Suit main */}
          <linearGradient id="g-suit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8DB87E"/>
            <stop offset="45%" stopColor="#6B7F5E"/>
            <stop offset="100%" stopColor="#3A4D31"/>
          </linearGradient>
          {/* Suit dark */}
          <linearGradient id="g-suit-d" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5A7050"/>
            <stop offset="100%" stopColor="#2D3D26"/>
          </linearGradient>
          {/* Cape */}
          <linearGradient id="g-cape" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#A0C090"/>
            <stop offset="40%" stopColor="#6B7F5E"/>
            <stop offset="100%" stopColor="#243018"/>
          </linearGradient>
          {/* Hair */}
          <radialGradient id="g-hair" cx="45%" cy="20%" r="70%">
            <stop offset="0%" stopColor="#5C3D1E"/>
            <stop offset="100%" stopColor="#180E04"/>
          </radialGradient>
          {/* Laptop screen */}
          <linearGradient id="g-screen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F2545"/>
            <stop offset="100%" stopColor="#05101F"/>
          </linearGradient>
          {/* Eye iris */}
          <radialGradient id="g-iris" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#4A7A4A"/>
            <stop offset="100%" stopColor="#1C3A1C"/>
          </radialGradient>
          {/* Drop shadows */}
          <filter id="f-shadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#1a1a1a" floodOpacity="0.22"/>
          </filter>
          <filter id="f-glow">
            <feGaussianBlur stdDeviation="2.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="f-head" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="6" stdDeviation="6" floodColor="#1a1a1a" floodOpacity="0.18"/>
          </filter>
        </defs>

        {/* ── SPEED LINES ── */}
        <g className="kd-spd" fill="none" strokeLinecap="round">
          <line x1="4"  y1="148" x2="52" y2="145" stroke="#6B7F5E" strokeWidth="3" opacity=".28"/>
          <line x1="2"  y1="168" x2="46" y2="165" stroke="#6B7F5E" strokeWidth="2" opacity=".18"/>
          <line x1="8"  y1="188" x2="48" y2="186" stroke="#6B7F5E" strokeWidth="1.4" opacity=".12"/>
          <line x1="12" y1="130" x2="50" y2="128" stroke="#6B7F5E" strokeWidth="1.8" opacity=".15"/>
        </g>

        {/* ── CAPE ── */}
        <g className="kd-cape-g">
          <path d="M113,148 Q55,170 25,225 Q20,248 32,255 Q62,235 90,206 Q110,184 118,162 Z"
                fill="url(#g-cape)" opacity=".95"/>
          {/* Cape crease/fold shadow */}
          <path d="M113,150 Q72,174 50,206 Q46,218 56,224 Q78,200 102,175 Q112,163 116,153 Z"
                fill="#243018" opacity=".4"/>
          {/* Cape highlight edge */}
          <path d="M113,148 Q88,163 68,190 Q60,202 62,214" stroke="rgba(180,220,160,0.5)" strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* KD on cape */}
          <text x="62" y="202" fontFamily="'Arial Black',sans-serif" fontSize="12" fontWeight="900"
                fill="rgba(255,255,255,0.18)" textAnchor="middle" transform="rotate(-38,62,202)">KD</text>
        </g>

        {/* ── LEGS ── */}
        {/* Right leg (back) */}
        <path d="M120,218 Q132,255 136,284 Q127,289 118,284 Q114,258 108,222 Z" fill="url(#g-suit-d)"/>
        {/* Left leg (front) */}
        <path d="M100,218 Q92,255 88,282 Q97,288 108,284 Q112,258 116,222 Z" fill="url(#g-suit)"/>
        {/* Boots */}
        <ellipse cx="113" cy="285" rx="13" ry="7" fill="#18100A" transform="rotate(-4 113 285)"/>
        <ellipse cx="96"  cy="284" rx="13" ry="7" fill="#241A10" transform="rotate( 5  96 284)"/>
        {/* Boot shine */}
        <ellipse cx="110" cy="282" rx="5"  ry="2.2" fill="rgba(255,255,255,0.12)" transform="rotate(-4 110 282)"/>
        <ellipse cx="93"  cy="281" rx="5"  ry="2.2" fill="rgba(255,255,255,0.1)"  transform="rotate( 5  93 281)"/>

        {/* ── LEFT ARM (trailing/angled back) ── */}
        <path d="M95,158 Q62,142 46,130 Q40,135 43,142 Q60,156 90,172 Z" fill="url(#g-suit)"/>
        <ellipse cx="43" cy="137" rx="10" ry="8" fill="#3A4D31" transform="rotate(-28 43 137)"/>
        <ellipse cx="43" cy="134" rx="5" ry="3" fill="rgba(255,255,255,0.1)" transform="rotate(-28 43 134)"/>

        {/* ── TORSO ── */}
        <ellipse cx="112" cy="182" rx="34" ry="42" fill="url(#g-suit)" filter="url(#f-shadow)"/>
        {/* Torso highlight */}
        <ellipse cx="100" cy="165" rx="14" ry="20" fill="rgba(255,255,255,0.08)"/>
        {/* Suit seams */}
        <line x1="96"  y1="160" x2="96"  y2="215" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2"/>
        <line x1="128" y1="160" x2="128" y2="215" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2"/>

        {/* ── KD CHEST BADGE ── */}
        <circle cx="112" cy="174" r="15" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <circle cx="112" cy="174" r="12" fill="rgba(107,127,94,0.35)"/>
        <text x="112" y="178.5" fontFamily="'Arial Black',sans-serif" fontSize="9" fontWeight="900"
              fill="white" textAnchor="middle" filter="url(#f-glow)">KD</text>

        {/* ── BELT ── */}
        <rect x="80" y="216" width="64" height="10" rx="5" fill="#243018"/>
        <circle cx="112" cy="221" r="6" fill="#6B7F5E" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2"/>
        <circle cx="112" cy="221" r="3" fill="rgba(255,255,255,0.3)"/>

        {/* ── RIGHT ARM (forward, holding laptop) ── */}
        <path d="M129,160 Q156,178 172,196 Q167,203 161,201 Q143,185 120,170 Z" fill="url(#g-suit-d)"/>
        <ellipse cx="165" cy="199" rx="10" ry="8" fill="#3A4D31" transform="rotate(18 165 199)"/>

        {/* ── LAPTOP ── */}
        <g filter="url(#f-glow)" transform="translate(158,180)">
          {/* Body */}
          <rect x="-27" y="-5" width="50" height="32" rx="4.5" fill="#1a1a1a"/>
          {/* Screen */}
          <rect x="-24" y="-2" width="44" height="25" rx="3.5" fill="url(#g-screen)"/>
          {/* Code line 1 - yellow */}
          <rect x="-20" y="3"  width="26" height="3" rx="1.5" fill="#F7DF1E" opacity=".9"/>
          {/* Code line 2 - green */}
          <rect x="-20" y="9"  width="18" height="3" rx="1.5" fill="#6EC97A" opacity=".85"/>
          {/* Code line 3 - blue */}
          <rect x="-20" y="15" width="22" height="3" rx="1.5" fill="#6EB4F7" opacity=".85"/>
          {/* Cursor */}
          <rect className="kd-cur" x="4" y="15" width="2.5" height="3" rx=".8" fill="white"/>
          {/* Screen glow */}
          <ellipse cx="0" cy="11" rx="25" ry="15" fill="rgba(107,127,94,0.1)"/>
          {/* Laptop base */}
          <rect x="-29" y="27" width="54" height="6" rx="3" fill="#111"/>
        </g>

        {/* ── NECK ── */}
        <rect x="105" y="122" width="17" height="24" rx="6" fill="url(#g-skin)"/>

        {/* ── COLLAR ── */}
        <path d="M86,124 Q113,138 138,124 Q128,117 113,115 Q98,117 86,124 Z" fill="#3A4D31"/>
        <path d="M94,124 Q113,133 132,124" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none"/>

        {/* ── HEAD ── */}
        <ellipse cx="113" cy="90" rx="36" ry="38" fill="url(#g-skin)" filter="url(#f-head)"/>
        {/* Chin */}
        <path d="M82,108 Q88,134 113,138 Q138,134 144,108" fill="url(#g-skin)"/>

        {/* ── EAR ── */}
        <ellipse cx="77" cy="93" rx="7" ry="9" fill="url(#g-skin)"/>
        <ellipse cx="77" cy="93" rx="4"   ry="6" fill="#FFBE82"/>
        <ellipse cx="77" cy="93" rx="2.5" ry="4" fill="#E8984A" opacity=".5"/>

        {/* ── HAIR ── */}
        {/* Main mass */}
        <path d="M80,76 Q84,44 113,40 Q142,38 150,58 Q155,72 148,84 Q138,62 113,60 Q88,60 80,76 Z" fill="url(#g-hair)"/>
        {/* Side tuft */}
        <path d="M82,76 Q88,56 102,54 Q96,66 86,78 Z" fill="url(#g-hair)"/>
        {/* Temple */}
        <path d="M78,82 Q70,94 73,108 Q77,98 83,88 Z" fill="url(#g-hair)"/>
        {/* Swept-back hero flow */}
        <path d="M146,65 Q160,52 162,36 Q150,28 142,38 Q147,52 144,65 Z" fill="url(#g-hair)"/>
        {/* Hair shine */}
        <path d="M94,52 Q109,45 122,50" stroke="rgba(255,255,255,0.14)" strokeWidth="4" strokeLinecap="round" fill="none"/>

        {/* ── EYES ── */}
        {/* Left eye white */}
        <ellipse cx="98"  cy="91" rx="8.5" ry="9.5" fill="white"/>
        {/* Left iris */}
        <g className="kd-eye-l">
          <ellipse cx="99"  cy="92" rx="6"   ry="6.5" fill="url(#g-iris)"/>
          <ellipse cx="100" cy="91" rx="3.2" ry="3.5" fill="#06100A"/>
          <ellipse cx="102" cy="89" rx="1.6" ry="1.6" fill="white"/>
          <ellipse cx="98"  cy="93" rx="0.8" ry="0.8" fill="rgba(255,255,255,0.4)"/>
        </g>
        {/* Right eye white */}
        <ellipse cx="128" cy="91" rx="8.5" ry="9.5" fill="white"/>
        {/* Right iris */}
        <g className="kd-eye-r">
          <ellipse cx="129" cy="92" rx="6"   ry="6.5" fill="url(#g-iris)"/>
          <ellipse cx="130" cy="91" rx="3.2" ry="3.5" fill="#06100A"/>
          <ellipse cx="132" cy="89" rx="1.6" ry="1.6" fill="white"/>
          <ellipse cx="128" cy="93" rx="0.8" ry="0.8" fill="rgba(255,255,255,0.4)"/>
        </g>

        {/* ── EYEBROWS (angled, determined) ── */}
        <path d="M89,80 Q95,75 106,78" stroke="#2C1808" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
        <path d="M120,78 Q127,75 133,80" stroke="#2C1808" strokeWidth="3.5" strokeLinecap="round" fill="none"/>

        {/* ── NOSE ── */}
        <path d="M113,97 Q109,106 111,111 Q113,113 115,111 Q117,106 113,97" fill="#E8984A" opacity=".5"/>

        {/* ── MOUTH (confident smile) ── */}
        <path d="M101,122 Q113,130 125,122" stroke="#C07840" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        {/* Teeth */}
        <path d="M105,122 Q113,127 121,122 Q117,118 109,118 Z" fill="white" opacity=".6"/>

        {/* ── CHEEKS ── */}
        <ellipse cx="88"  cy="107" rx="9" ry="5.5" fill="rgba(255,130,80,0.14)"/>
        <ellipse cx="138" cy="107" rx="9" ry="5.5" fill="rgba(255,130,80,0.14)"/>

        {/* ── SPARKLE STARS ── */}
        <g className="kd-s1">
          <path d="M32,50 L34,43 L36,50 L43,52 L36,54 L34,61 L32,54 L25,52 Z" fill="#F7DF1E" opacity=".9"/>
        </g>
        <g className="kd-s2">
          <path d="M185,65 L186.5,60 L188,65 L193,66.5 L188,68 L186.5,73 L185,68 L180,66.5 Z" fill="#8DB87E" opacity=".8"/>
        </g>
        <g className="kd-s3">
          <path d="M44,186 L45.2,182 L46.4,186 L50,187.2 L46.4,188.4 L45.2,192 L44,188.4 L40,187.2 Z" fill="#3178C6" opacity=".7"/>
        </g>

        {/* ── BACKGROUND RING ── */}
        <circle className="kd-ring" cx="113" cy="195" r="90" fill="none" stroke="rgba(107,127,94,0.18)" strokeWidth="1.5"/>
        <circle className="kd-ring" cx="113" cy="185" r="68" fill="none" stroke="rgba(107,127,94,0.1)" strokeWidth="1" style={{ animationDelay: "1s" }}/>
      </svg>
    </div>
  );
}
