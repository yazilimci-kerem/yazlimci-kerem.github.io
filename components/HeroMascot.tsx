"use client";

export default function HeroMascot() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 340, margin: "0 auto" }}>
      <style>{`
        @keyframes kd-hero-float {
          0%,100% { transform: translateY(0px) rotate(-1.5deg); }
          50%      { transform: translateY(-18px) rotate(1.5deg); }
        }
        @keyframes kd-cape-sway {
          0%,100% { transform: skewY(0deg) scaleX(1); }
          40%      { transform: skewY(4deg) scaleX(1.06); }
          70%      { transform: skewY(-2deg) scaleX(0.97); }
        }
        @keyframes kd-screen-blink {
          0%,88%,100% { opacity:1; }
          92%,96%     { opacity:0; }
        }
        @keyframes kd-glow-pulse {
          0%,100% { opacity:.25; transform:scale(1); }
          50%     { opacity:.45; transform:scale(1.12); }
        }
        @keyframes kd-star-spin {
          0%   { transform:rotate(0deg) scale(1);   opacity:1; }
          50%  { transform:rotate(180deg) scale(1.3); opacity:.8; }
          100% { transform:rotate(360deg) scale(1);   opacity:1; }
        }
        @keyframes kd-tag-orbit1 {
          from { transform:rotate(0deg)   translateX(118px) rotate(0deg); }
          to   { transform:rotate(360deg) translateX(118px) rotate(-360deg); }
        }
        @keyframes kd-tag-orbit2 {
          from { transform:rotate(130deg)   translateX(100px) rotate(-130deg); }
          to   { transform:rotate(490deg)   translateX(100px) rotate(-490deg); }
        }
        @keyframes kd-tag-orbit3 {
          from { transform:rotate(255deg)   translateX(110px) rotate(-255deg); }
          to   { transform:rotate(615deg)   translateX(110px) rotate(-615deg); }
        }
        @keyframes kd-speed-line {
          0%,100% { opacity:.18; transform:translateX(0); }
          50%     { opacity:.35; transform:translateX(-6px); }
        }
        .kd-hero-wrap { animation: kd-hero-float 4.5s ease-in-out infinite; }
        .kd-cape-g    { animation: kd-cape-sway  3.2s ease-in-out infinite; transform-origin:50% 10%; }
        .kd-cursor    { animation: kd-screen-blink 2s step-end infinite; }
        .kd-glow-bg   { animation: kd-glow-pulse 3.5s ease-in-out infinite; }
        .kd-star      { animation: kd-star-spin 8s linear infinite; }
        .kd-star2     { animation: kd-star-spin 10s linear infinite reverse; }
        .kd-orbit1    { animation: kd-tag-orbit1 7s  linear infinite; }
        .kd-orbit2    { animation: kd-tag-orbit2 10s linear infinite; }
        .kd-orbit3    { animation: kd-tag-orbit3 13s linear infinite; }
        .kd-spd       { animation: kd-speed-line 3.2s ease-in-out infinite; }
      `}</style>

      {/* Background glow */}
      <div className="kd-glow-bg" style={{
        position: "absolute", inset: "5%", borderRadius: "50%",
        background: "radial-gradient(circle at 50% 55%, rgba(107,127,94,0.22) 0%, transparent 68%)",
        pointerEvents: "none",
      }} />

      {/* Orbiting code tags */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div className="kd-orbit1">
          <span style={{ background:"#F7DF1E", color:"#1a1a1a", fontFamily:"monospace", fontSize:"0.6rem", fontWeight:800, padding:"3px 7px", borderRadius:20, boxShadow:"0 2px 10px #F7DF1E60", whiteSpace:"nowrap" }}>{"</>"}</span>
        </div>
        <div className="kd-orbit2">
          <span style={{ background:"#3178C6", color:"white", fontFamily:"monospace", fontSize:"0.6rem", fontWeight:800, padding:"3px 7px", borderRadius:20, boxShadow:"0 2px 10px #3178C660", whiteSpace:"nowrap" }}>TS</span>
        </div>
        <div className="kd-orbit3">
          <span style={{ background:"#4A5A40", color:"white", fontFamily:"monospace", fontSize:"0.6rem", fontWeight:800, padding:"3px 7px", borderRadius:20, boxShadow:"0 2px 10px #4A5A4060", whiteSpace:"nowrap" }}>npm</span>
        </div>
      </div>

      {/* Main character */}
      <svg className="kd-hero-wrap" viewBox="0 0 240 320" style={{ width:"100%", filter:"drop-shadow(0 24px 48px rgba(0,0,0,0.18))", overflow:"visible" }}>
        <defs>
          <radialGradient id="kd-skin" cx="38%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FDDCB4"/>
            <stop offset="100%" stopColor="#E8A87C"/>
          </radialGradient>
          <radialGradient id="kd-suit" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#9AB58E"/>
            <stop offset="55%" stopColor="#6B7F5E"/>
            <stop offset="100%" stopColor="#3D4F34"/>
          </radialGradient>
          <radialGradient id="kd-suit-dark" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#7A9070"/>
            <stop offset="100%" stopColor="#3D4F34"/>
          </radialGradient>
          <linearGradient id="kd-cape" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#9AB58E"/>
            <stop offset="50%" stopColor="#6B7F5E"/>
            <stop offset="100%" stopColor="#2D3D26"/>
          </linearGradient>
          <radialGradient id="kd-hair" cx="50%" cy="15%" r="75%">
            <stop offset="0%" stopColor="#4A3220"/>
            <stop offset="100%" stopColor="#1E1008"/>
          </radialGradient>
          <linearGradient id="kd-laptop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d2040"/>
            <stop offset="100%" stopColor="#060e1c"/>
          </linearGradient>
          <filter id="kd-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="5" stdDeviation="5" floodColor="#1a1a1a" floodOpacity="0.25"/>
          </filter>
          <filter id="kd-glow-f">
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* ── Speed lines (behind everything) ── */}
        <g className="kd-spd" stroke="#6B7F5E" strokeLinecap="round" fill="none">
          <line x1="6"  y1="145" x2="48" y2="143" strokeWidth="2.5" opacity=".35"/>
          <line x1="4"  y1="162" x2="44" y2="159" strokeWidth="1.8" opacity=".22"/>
          <line x1="10" y1="178" x2="46" y2="176" strokeWidth="1.2" opacity=".15"/>
        </g>

        {/* ── CAPE (behind body) ── */}
        <g className="kd-cape-g">
          {/* Main cape */}
          <path d="M110,140 Q60,160 32,210 Q28,230 36,240 Q60,220 85,195 Q105,175 115,155 Z"
                fill="url(#kd-cape)" opacity=".96"/>
          {/* Cape inner shadow fold */}
          <path d="M110,142 Q75,165 55,195 Q52,205 60,210 Q80,188 100,168 Q110,158 114,148 Z"
                fill="#2D3D26" opacity=".45"/>
          {/* Cape highlight edge */}
          <path d="M110,140 Q90,155 72,180" stroke="#9AB58E" strokeWidth="1.5" fill="none" opacity=".5"/>
          {/* KD on cape */}
          <text x="62" y="192" fontFamily="'Arial Black',sans-serif" fontSize="11" fontWeight="900"
                fill="rgba(255,255,255,0.22)" textAnchor="middle" transform="rotate(-38,62,192)">KD</text>
        </g>

        {/* ── LEGS ── */}
        {/* Right leg (back, darker) */}
        <path d="M118,210 Q128,240 132,270 Q124,274 116,270 Q112,245 106,215 Z"
              fill="url(#kd-suit-dark)"/>
        {/* Left leg (front) */}
        <path d="M100,210 Q94,240 90,268 Q98,273 106,269 Q110,246 114,215 Z"
              fill="url(#kd-suit)"/>
        {/* Boots */}
        <ellipse cx="111" cy="271" rx="11" ry="6" fill="#1E1008" transform="rotate(-5 111 271)"/>
        <ellipse cx="98"  cy="270" rx="11" ry="6" fill="#2C1A10" transform="rotate( 5  98 270)"/>
        {/* Boot highlight */}
        <ellipse cx="108" cy="268" rx="4" ry="2" fill="rgba(255,255,255,0.1)" transform="rotate(-5 108 268)"/>
        <ellipse cx="95"  cy="267" rx="4" ry="2" fill="rgba(255,255,255,0.1)" transform="rotate( 5  95 267)"/>

        {/* ── LEFT ARM (trailing) ── */}
        <path d="M94,152 Q68,138 54,128 Q49,132 51,138 Q66,150 88,166 Z"
              fill="url(#kd-suit)"/>
        {/* Left glove */}
        <ellipse cx="52" cy="135" rx="9" ry="7" fill="#3D4F34" transform="rotate(-25 52 135)"/>
        <ellipse cx="52" cy="133" rx="4" ry="2.5" fill="rgba(255,255,255,0.1)" transform="rotate(-25 52 133)"/>

        {/* ── TORSO ── */}
        <ellipse cx="110" cy="175" rx="32" ry="40" fill="url(#kd-suit)" filter="url(#kd-shadow)"/>
        {/* Suit highlight */}
        <ellipse cx="100" cy="160" rx="13" ry="18" fill="rgba(255,255,255,0.09)"/>
        {/* Suit seam lines */}
        <path d="M96,155 L96,205" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none"/>
        <path d="M124,155 L124,205" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none"/>

        {/* ── KD CHEST BADGE ── */}
        <circle cx="110" cy="168" r="13" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2"/>
        <circle cx="110" cy="168" r="10" fill="rgba(107,127,94,0.3)"/>
        <text x="110" y="172" fontFamily="'Arial Black',sans-serif" fontSize="8" fontWeight="900"
              fill="white" textAnchor="middle" filter="url(#kd-glow-f)">KD</text>

        {/* ── BELT ── */}
        <rect x="80" y="208" width="60" height="9" rx="4.5" fill="#2D3D26"/>
        <circle cx="110" cy="212" r="5" fill="#6B7F5E" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>

        {/* ── RIGHT ARM (forward, holding laptop) ── */}
        <path d="M126,155 Q150,170 164,185 Q160,191 155,190 Q140,177 118,166 Z"
              fill="url(#kd-suit-dark)"/>
        {/* Right glove */}
        <ellipse cx="158" cy="188" rx="9" ry="7" fill="#3D4F34" transform="rotate(15 158 188)"/>

        {/* ── LAPTOP ── */}
        <g filter="url(#kd-glow-f)" transform="translate(148,170)">
          {/* Laptop back/base */}
          <rect x="-24" y="-4" width="44" height="28" rx="4" fill="#222"/>
          {/* Screen */}
          <rect x="-21" y="-1" width="38" height="22" rx="3" fill="url(#kd-laptop)"/>
          {/* Code lines on screen */}
          <rect x="-17" y="3"  width="22" height="2.5" rx="1.2" fill="#F7DF1E" opacity=".85"/>
          <rect x="-17" y="8"  width="16" height="2.5" rx="1.2" fill="#6B7F5E" opacity=".85"/>
          <rect x="-17" y="13" width="20" height="2.5" rx="1.2" fill="#3178C6" opacity=".85"/>
          {/* Blinking cursor */}
          <rect className="kd-cursor" x="5" y="13" width="2" height="2.5" rx=".5" fill="white"/>
          {/* Screen glow */}
          <ellipse cx="0" cy="10" rx="22" ry="13" fill="rgba(107,127,94,0.12)"/>
          {/* Laptop base */}
          <rect x="-26" y="24" width="48" height="5" rx="2.5" fill="#111"/>
          {/* Hinge line */}
          <line x1="-21" y1="24" x2="21" y2="24" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        </g>

        {/* ── NECK ── */}
        <rect x="104" y="116" width="16" height="22" rx="5" fill="url(#kd-skin)"/>

        {/* ── COLLAR ── */}
        <path d="M88,118 Q112,132 134,118 Q124,112 112,110 Q100,112 88,118 Z" fill="#3D4F34"/>
        <path d="M94,118 Q112,128 130,118" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none"/>

        {/* ── HEAD ── */}
        <ellipse cx="112" cy="90" rx="34" ry="36" fill="url(#kd-skin)" filter="url(#kd-shadow)"/>
        {/* Chin/jaw shape */}
        <path d="M82,105 Q88,130 112,133 Q136,130 142,105" fill="url(#kd-skin)"/>

        {/* ── EAR ── */}
        <ellipse cx="78" cy="92" rx="6" ry="8" fill="url(#kd-skin)"/>
        <ellipse cx="78" cy="92" rx="3.5" ry="5" fill="#E8A87C"/>

        {/* ── HAIR ── */}
        {/* Main hair mass */}
        <path d="M80,74 Q84,46 112,42 Q140,40 148,58 Q152,70 146,80 Q136,60 112,58 Q88,58 80,74 Z"
              fill="url(#kd-hair)"/>
        {/* Front hair detail / tuft */}
        <path d="M82,74 Q88,56 100,54 Q95,65 86,76 Z" fill="url(#kd-hair)"/>
        {/* Side sideburn */}
        <path d="M78,80 Q72,90 74,104 Q78,96 82,86 Z" fill="url(#kd-hair)"/>
        {/* Swept-back hero flow */}
        <path d="M144,62 Q156,50 158,36 Q148,30 140,38 Q144,50 142,62 Z" fill="url(#kd-hair)"/>
        {/* Hair highlight */}
        <path d="M94,52 Q108,46 118,50" stroke="rgba(255,255,255,0.12)" strokeWidth="3" strokeLinecap="round" fill="none"/>

        {/* ── EYES ── */}
        {/* Left eye */}
        <ellipse cx="98"  cy="90" rx="7.5" ry="8.5" fill="white"/>
        <ellipse cx="99"  cy="91" rx="5"   ry="5.5" fill="#2C4A2C"/>
        <ellipse cx="100" cy="90" rx="2.8" ry="3.2" fill="#0a1a0a"/>
        <ellipse cx="101.5" cy="88.5" rx="1.3" ry="1.3" fill="white"/>
        {/* Right eye */}
        <ellipse cx="124" cy="90" rx="7.5" ry="8.5" fill="white"/>
        <ellipse cx="125" cy="91" rx="5"   ry="5.5" fill="#2C4A2C"/>
        <ellipse cx="126" cy="90" rx="2.8" ry="3.2" fill="#0a1a0a"/>
        <ellipse cx="127.5" cy="88.5" rx="1.3" ry="1.3" fill="white"/>

        {/* ── EYEBROWS (heroic / determined) ── */}
        <path d="M91,81 Q97,77 105,79" stroke="#2C1A10" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M118,79 Q124,77 130,81" stroke="#2C1A10" strokeWidth="3" strokeLinecap="round" fill="none"/>

        {/* ── NOSE ── */}
        <path d="M112,96 Q108,104 110,108 Q112,110 114,108 Q116,104 112,96" fill="#E8A87C" opacity=".45"/>

        {/* ── MOUTH (confident half-smile) ── */}
        <path d="M101,117 Q112,124 123,117" stroke="#C47A4A" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M109,117 Q112,120 115,117" stroke="#C47A4A" strokeWidth="1.2" fill="none" opacity=".5"/>

        {/* ── CHEEK BLUSH ── */}
        <ellipse cx="90"  cy="104" rx="8" ry="5" fill="rgba(255,140,100,0.13)"/>
        <ellipse cx="134" cy="104" rx="8" ry="5" fill="rgba(255,140,100,0.13)"/>

        {/* ── SPARKLE STARS ── */}
        <g className="kd-star" style={{ transformOrigin: "38px 60px" }}>
          <path d="M38,54 L40,47 L42,54 L49,56 L42,58 L40,65 L38,58 L31,56 Z" fill="#F7DF1E" opacity=".8"/>
        </g>
        <g className="kd-star2" style={{ transformOrigin: "172px 115px" }}>
          <path d="M172,110 L173.5,105 L175,110 L180,111.5 L175,113 L173.5,118 L172,113 L167,111.5 Z" fill="#6B7F5E" opacity=".7"/>
        </g>
        <g className="kd-star" style={{ transformOrigin: "50px 200px", animationDelay: "1.5s" }}>
          <path d="M50,196 L51.5,192 L53,196 L57,197.5 L53,199 L51.5,203 L50,199 L46,197.5 Z" fill="#3178C6" opacity=".6"/>
        </g>
      </svg>
    </div>
  );
}
