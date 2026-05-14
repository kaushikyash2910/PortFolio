import { useState, useEffect, useRef } from "react";

/* ─────────────── DATA ─────────────── */
const NAV_LINKS = ["About","Experience","Projects","Skills","Certifications","Contact"];

const PROJECTS = [
  {
    num:"001",
    name:"PawsHeart",
    tagline:"Pet Rescue & Adoption Platform",
    github:"https://github.com/kaushikyash2910/Pet-Rescue",
    live:"https://pet-rescue-omega.vercel.app",
    accent:"#f59e0b",
    accentDim:"rgba(245,158,11,0.12)",
    accentBorder:"rgba(245,158,11,0.3)",
    icon:"🐾",
    desc:"A full-stack MERN web platform designed for animal welfare — connecting rescue organisations with adopters through a modern, interactive UI.",
    features:[
      "Pet adoption listings with photo gallery and breed filters",
      "Lost & found pet reporting with geo-tagging support",
      "Appointment scheduling for vet visits and adoption meetings",
      "JWT-based authentication with secure session management",
      "Razorpay payment gateway for donation & adoption fees",
      "Complete admin dashboard for managing listings and users",
      "Pet care tracking module for health records",
      "Responsive mobile-first design with 70+ commits",
    ],
    stack:["React.js","Node.js","Express.js","MongoDB","Razorpay","JWT","Vercel"],
    langs:"HTML 89% · JS 6% · CSS 5%",
  },
  {
    num:"002",
    name:"Sensei",
    tagline:"AI-Powered Career Development Platform",
    github:"https://github.com/kaushikyash2910/Sensei",
    live:null,
    accent:"#38bdf8",
    accentDim:"rgba(56,189,248,0.10)",
    accentBorder:"rgba(56,189,248,0.28)",
    icon:"🧠",
    desc:"An intelligent career coaching app built on Next.js that uses Groq AI to help users land jobs — from resume building to interview simulation.",
    features:[
      "AI-powered smart resume builder with real-time suggestions via Groq AI",
      "Mock interview simulator with AI-generated questions & feedback",
      "Clerk authentication — secure sign-up, OAuth & session management",
      "PostgreSQL + Prisma ORM for robust relational data handling",
      "Server-side rendering with Next.js App Router architecture",
      "Shadcn/UI component library for polished, accessible UI",
      "Career roadmap planner with industry-specific guidance",
      "Full TypeScript codebase (93% JS / 4.6% TS) with ESLint",
    ],
    stack:["Next.js","PostgreSQL","Prisma","Clerk","Groq AI","Tailwind","TypeScript","Shadcn/UI"],
    langs:"JS 93% · TS 4.6% · CSS 2.3%",
  },
  {
    num:"003",
    name:"Health Care TMG",
    tagline:"Pharmacy & Healthcare Management System",
    github:"https://github.com/kaushikyash2910/pharma-project",
    live:null,
    accent:"#4ade80",
    accentDim:"rgba(74,222,128,0.10)",
    accentBorder:"rgba(74,222,128,0.28)",
    icon:"⚕️",
    desc:"A full-stack healthcare and pharmacy management platform with secure patient data handling and a clean frontend for clinical workflows.",
    features:[
      "Patient registration and profile management system",
      "Secure login with session-based authentication",
      "Medicine inventory management with stock tracking",
      "Prescription management and order processing",
      "Pharmacy billing module with invoice generation",
      "MongoDB-backed data storage with Mongoose models",
      "Node.js + Express REST API with structured routing",
      "Responsive HTML/CSS frontend optimised for clinical use",
    ],
    stack:["Node.js","Express.js","MongoDB","HTML5","CSS3","JavaScript"],
    langs:"HTML 88% · CSS 8.4% · JS 3.6%",
  },
  {
    num:"004",
    name:"Netflix Clone",
    tagline:"Responsive Streaming UI Clone",
    github:"https://github.com/kaushikyash2910/Netflix-Clone",
    live:null,
    accent:"#f87171",
    accentDim:"rgba(248,113,113,0.10)",
    accentBorder:"rgba(248,113,113,0.28)",
    icon:"🎬",
    desc:"A pixel-perfect Netflix landing page clone built with pure HTML and CSS — demonstrating advanced layout, animation, and responsive design skills.",
    features:[
      "Pixel-perfect recreation of Netflix's hero landing section",
      "Fully responsive design across mobile, tablet, and desktop",
      "CSS-only animations for smooth UI transitions",
      "Netflix-style FAQ accordion with expand/collapse behaviour",
      "Custom CSS grid and flexbox multi-row content layout",
      "Language selector dropdown and email CTA form",
      "Footer with multi-column link grid matching Netflix structure",
      "Cross-browser compatible — tested on Chrome, Firefox, Safari",
    ],
    stack:["HTML5","CSS3","Responsive Design","CSS Grid","Flexbox"],
    langs:"HTML 58.8% · CSS 41.2%",
  },
];

const SKILLS = [
  { label:"Languages", items:["JavaScript","TypeScript","C / C++","Python (Basic)"] },
  { label:"Frontend", items:["React.js","Next.js","Tailwind CSS","HTML5 / CSS3","Bootstrap"] },
  { label:"Backend", items:["Node.js","Express.js","REST API Design","JWT Auth","Session Mgmt"] },
  { label:"Databases", items:["MongoDB","PostgreSQL","Prisma ORM"] },
  { label:"Cloud & DevOps", items:["AWS (EC2, S3, IAM, Lambda)","Microsoft Azure","CI/CD Pipelines","Cloud Deployment"] },
  { label:"Tools", items:["Git / GitHub","Postman","VS Code"] },
];

const CERTS = [
  { provider:"Coding Blocks", name:"DevOps — Cloud Computing", dur:"6 months" },
  { provider:"Coding Blocks", name:"Full Stack Web Developer (MERN)", dur:"6 months" },
  { provider:"IBM SkillsBuild", name:"Web Development — Frontend", dur:"1 month" },
  { provider:"AlgoUniversity", name:"Competitive Programming & Graph Algorithms", dur:"1 month" },
  { provider:"Scaler Topics", name:"Data Science Fundamentals", dur:"1 month" },
];

/* ─────────────── HOOKS ─────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─────────────── COMPONENTS ─────────────── */
function Reveal({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.75s ${delay}s cubic-bezier(0.22,1,0.36,1), transform 0.75s ${delay}s cubic-bezier(0.22,1,0.36,1)`,
      ...style,
    }}>{children}</div>
  );
}

function TypewriterText({ words }) {
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      if (!del) {
        if (char < words[idx].length) setChar(c => c + 1);
        else { setTimeout(() => setDel(true), 2000); return; }
      } else {
        if (char > 0) setChar(c => c - 1);
        else { setDel(false); setIdx(i => (i + 1) % words.length); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [char, del, idx, words]);
  return (
    <span style={{ color:"#f59e0b" }}>
      {words[idx].slice(0, char)}
      <span style={{ borderRight:"2px solid #f59e0b", marginLeft:1, display:"inline-block", animation:"caretBlink 1s steps(1) infinite" }}>&#8203;</span>
    </span>
  );
}

function Particles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.35 + 0.08,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x = (p.x + p.vx + W) % W;
        p.y = (p.y + p.vy + H) % H;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,158,11,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 130) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(245,158,11,${0.08 * (1 - d / 130)})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", opacity:0.7 }} />;
}

function ProjectCard({ p, i }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.7s ${i * 0.1}s ease, transform 0.7s ${i * 0.1}s ease`,
    }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "rgba(15,18,28,0.98)" : "rgba(10,13,22,0.95)",
          border: `1px solid ${hovered ? p.accentBorder.replace("0.28","0.6") : p.accentBorder}`,
          borderRadius: 20,
          overflow: "hidden",
          transition: "all 0.4s cubic-bezier(0.23,1,0.32,1)",
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered ? `0 24px 60px ${p.accentDim}, 0 0 0 1px ${p.accentBorder}` : "none",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div style={{ height: 3, background: `linear-gradient(90deg, ${p.accent}, ${p.accent}44)` }} />

        <div style={{ padding: "36px 40px 0" }}>
          {/* Header row */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom: 20 }}>
            <div style={{ display:"flex", alignItems:"center", gap: 14 }}>
              <div style={{ width:48, height:48, borderRadius:14, background:p.accentDim, border:`1px solid ${p.accentBorder}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{p.icon}</div>
              <div>
                <div style={{ fontFamily:"Outfit,sans-serif", fontSize:22, fontWeight:800, color:"#f1f5f9", lineHeight:1.1 }}>{p.name}</div>
                <div style={{ fontSize:11, color: p.accent, letterSpacing:1.5, textTransform:"uppercase", marginTop:3 }}>{p.tagline}</div>
              </div>
            </div>
            <div style={{ fontSize:11, color:"#334155", fontFamily:"mono", letterSpacing:2 }}>{p.num}</div>
          </div>

          {/* Desc */}
          <p style={{ fontSize:14, color:"#64748b", lineHeight:1.8, marginBottom:24 }}>{p.desc}</p>

          {/* Features — always show 4, rest on expand */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"#475569", marginBottom:14 }}>Key Features</div>
            <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:10 }}>
              {(expanded ? p.features : p.features.slice(0,4)).map((f,fi) => (
                <li key={fi} style={{ display:"flex", gap:10, fontSize:13, color:"#94a3b8", lineHeight:1.6 }}>
                  <span style={{ color: p.accent, marginTop:3, flexShrink:0, fontSize:10 }}>◆</span>
                  {f}
                </li>
              ))}
            </ul>
            {p.features.length > 4 && (
              <button onClick={() => setExpanded(e => !e)} style={{
                marginTop:12, background:"none", border:`1px solid ${p.accentBorder}`,
                color: p.accent, fontSize:11, letterSpacing:2, textTransform:"uppercase",
                padding:"6px 16px", borderRadius:100, cursor:"pointer",
                fontFamily:"Inter,sans-serif", transition:"all 0.2s",
              }}>{expanded ? `− Show Less` : `+ ${p.features.length - 4} More Features`}</button>
            )}
          </div>

          {/* Stack */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:24 }}>
            {p.stack.map(s => (
              <span key={s} style={{
                fontSize:10, letterSpacing:1.5, textTransform:"uppercase",
                padding:"5px 12px", border:`1px solid ${p.accentBorder}`,
                borderRadius:100, color:"#64748b", background:p.accentDim,
                fontFamily:"Inter,sans-serif",
              }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding:"20px 40px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", borderTop:"1px solid rgba(255,255,255,0.04)" }}>
          <span style={{ fontSize:10, color:"#334155", fontFamily:"mono" }}>{p.langs}</span>
          <div style={{ display:"flex", gap:12 }}>
            <a href={p.github} target="_blank" rel="noreferrer" style={{
              fontSize:11, letterSpacing:1.5, textTransform:"uppercase", color:"#64748b",
              textDecoration:"none", display:"flex", alignItems:"center", gap:6,
              border:"1px solid rgba(255,255,255,0.08)", padding:"7px 16px", borderRadius:8,
              transition:"all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = p.accent; e.currentTarget.style.borderColor = p.accentBorder; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#64748b"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            >
              ⌥ GitHub
            </a>
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" style={{
                fontSize:11, letterSpacing:1.5, textTransform:"uppercase", color:p.accent,
                textDecoration:"none", display:"flex", alignItems:"center", gap:6,
                background:p.accentDim, border:`1px solid ${p.accentBorder}`,
                padding:"7px 16px", borderRadius:8, transition:"all 0.2s",
              }}>↗ Live Demo</a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── MAIN ─────────────── */
export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mouse, setMouse] = useState({ x:-999, y:-999 });

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    const m = e => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", s);
    window.addEventListener("mousemove", m);
    return () => { window.removeEventListener("scroll", s); window.removeEventListener("mousemove", m); };
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  const S = { /* shorthand inline style helper */
    sec: (extra={}) => ({ padding:"120px 80px", position:"relative", zIndex:2, ...extra }),
    hdr: { display:"flex", alignItems:"center", gap:20, marginBottom:72 },
    secNum: { fontSize:11, color:"#f59e0b", letterSpacing:3, fontFamily:"mono" },
    secTitle: { fontFamily:"Outfit,sans-serif", fontWeight:800, letterSpacing:-1.5, color:"#f8fafc", fontSize:"clamp(32px,5vw,52px)" },
    divLine: { flex:1, height:1, background:"linear-gradient(90deg,rgba(245,158,11,0.3),transparent)", maxWidth:320 },
  };

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(160deg,#070b12 0%,#0a0e1a 35%,#090c16 65%,#06080f 100%)",
      color:"#e2e8f0",
      fontFamily:"'Inter',system-ui,sans-serif",
      overflowX:"hidden",
      position:"relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@500;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        @keyframes caretBlink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes slowFloat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-14px) rotate(1deg)}}
        @keyframes orb{0%,100%{opacity:0.35;transform:scale(1)}50%{opacity:0.65;transform:scale(1.08)}}
        @keyframes scrollLine{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}50.01%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
        @keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        @keyframes borderGlow{0%,100%{border-color:rgba(245,158,11,0.25)}50%{border-color:rgba(245,158,11,0.7)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#070b12}::-webkit-scrollbar-thumb{background:#f59e0b;border-radius:2px}
        .nav-a{background:none;border:none;cursor:pointer;color:#64748b;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-family:Inter,sans-serif;position:relative;padding-bottom:2px;transition:color 0.2s}
        .nav-a::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:#f59e0b;transition:width 0.3s}
        .nav-a:hover{color:#f59e0b}.nav-a:hover::after{width:100%}
      `}</style>

      <Particles />

      {/* Mouse spotlight */}
      <div style={{ position:"fixed", zIndex:0, pointerEvents:"none", width:480, height:480, borderRadius:"50%", background:"radial-gradient(circle,rgba(245,158,11,0.055) 0%,transparent 70%)", left:mouse.x-240, top:mouse.y-240, transition:"left 0.08s,top 0.08s" }} />

      {/* Ambient orbs */}
      <div style={{ position:"fixed", width:700, height:700, top:-200, right:-250, borderRadius:"50%", background:"rgba(245,158,11,0.055)", filter:"blur(100px)", pointerEvents:"none", zIndex:0, animation:"orb 7s ease-in-out infinite" }} />
      <div style={{ position:"fixed", width:500, height:500, bottom:100, left:-200, borderRadius:"50%", background:"rgba(56,189,248,0.04)", filter:"blur(80px)", pointerEvents:"none", zIndex:0, animation:"orb 9s ease-in-out infinite 3s" }} />

      {/* Grid */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(245,158,11,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.025) 1px,transparent 1px)", backgroundSize:"72px 72px" }} />

      {/* ── NAV ── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, height:64, padding:"0 64px", display:"flex", alignItems:"center", justifyContent:"space-between", backdropFilter:scrolled?"blur(24px)":"none", background:scrolled?"rgba(7,11,18,0.88)":"transparent", borderBottom:scrolled?"1px solid rgba(245,158,11,0.12)":"1px solid transparent", transition:"all 0.4s" }}>
        <div style={{ fontFamily:"Outfit,sans-serif", fontWeight:900, fontSize:22, letterSpacing:-0.5 }}>
          <span style={{ color:"#f8fafc" }}>YK</span><span style={{ color:"#f59e0b" }}>.</span>
        </div>
        <ul style={{ display:"flex", gap:36, listStyle:"none" }}>
          {NAV_LINKS.map(l => <li key={l}><button onClick={() => scrollTo(l.toLowerCase())} className="nav-a">{l}</button></li>)}
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"120px 80px 80px", position:"relative", zIndex:2 }}>
        <div style={{ maxWidth:860 }}>
          {/* Live badge */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:10, padding:"8px 22px", borderRadius:100, border:"1px solid rgba(245,158,11,0.35)", background:"rgba(245,158,11,0.07)", fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"#fbbf24", marginBottom:40, animation:"borderGlow 3s ease-in-out infinite" }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#4ade80", boxShadow:"0 0 10px #4ade80", display:"inline-block", animation:"orb 2s infinite" }} />
            Open to Opportunities
          </div>

          <h1 style={{ fontFamily:"Outfit,sans-serif", fontWeight:900, fontSize:"clamp(60px,9.5vw,110px)", lineHeight:0.93, letterSpacing:"-3px", marginBottom:28 }}>
            <span style={{ display:"block", color:"#f8fafc" }}>Yash</span>
            <span style={{ display:"block", background:"linear-gradient(135deg,#f59e0b 0%,#fbbf24 40%,#f97316 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundSize:"200% 200%", animation:"gradShift 5s ease infinite" }}>Kaushik</span>
          </h1>

          <div style={{ fontSize:20, color:"#94a3b8", marginBottom:32, fontWeight:300 }}>
            I engineer&nbsp;
            <TypewriterText words={["full-stack web apps.","scalable REST APIs.","cloud-native systems.","AI-powered products.","delightful user experiences."]} />
          </div>

          <p style={{ fontSize:15, color:"#475569", lineHeight:1.95, maxWidth:580, marginBottom:52 }}>
            Full Stack Developer specialising in React · Node.js · Next.js · AWS. B.Tech IT @ GGSIPU Delhi (2026).
            Ex-Frontend Intern at <span style={{ color:"#94a3b8" }}>Harman International</span>.
          </p>

          <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            <button onClick={() => scrollTo("projects")} style={{ padding:"15px 36px", borderRadius:10, border:"1px solid rgba(245,158,11,0.6)", background:"rgba(245,158,11,0.12)", color:"#fbbf24", fontSize:12, letterSpacing:2, textTransform:"uppercase", cursor:"pointer", fontFamily:"Inter,sans-serif", fontWeight:500, transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.background="rgba(245,158,11,0.22)"; e.currentTarget.style.boxShadow="0 0 32px rgba(245,158,11,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="rgba(245,158,11,0.12)"; e.currentTarget.style.boxShadow="none"; }}>
              View Projects →
            </button>
            <button onClick={() => scrollTo("contact")} style={{ padding:"15px 36px", borderRadius:10, border:"1px solid rgba(255,255,255,0.1)", background:"transparent", color:"#64748b", fontSize:12, letterSpacing:2, textTransform:"uppercase", cursor:"pointer", fontFamily:"Inter,sans-serif", fontWeight:500, transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.color="#94a3b8"; e.currentTarget.style.borderColor="rgba(255,255,255,0.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.color="#64748b"; e.currentTarget.style.borderColor="rgba(255,255,255,0.1)"; }}>
              Get In Touch
            </button>
          </div>

          <div style={{ display:"flex", gap:64, marginTop:72, paddingTop:48, borderTop:"1px solid rgba(245,158,11,0.1)" }}>
            {[["5+","Projects Built"],["5+","Certifications"],["1 yr","Work Exp."],["MERN","Stack Expert"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"Outfit,sans-serif", fontSize:34, fontWeight:900, background:"linear-gradient(135deg,#f59e0b,#fbbf24)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1 }}>{n}</div>
                <div style={{ fontSize:10, color:"#334155", letterSpacing:2, textTransform:"uppercase", marginTop:6 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative element */}
        <div style={{ position:"absolute", right:80, top:"50%", transform:"translateY(-50%)", animation:"slowFloat 6s ease-in-out infinite" }}>
          <div style={{ width:340, height:340, borderRadius:"50%", border:"1px solid rgba(245,158,11,0.12)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <div style={{ width:260, height:260, borderRadius:"50%", border:"1px solid rgba(245,158,11,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ width:180, height:180, borderRadius:"50%", background:"radial-gradient(circle,rgba(245,158,11,0.15),transparent)", border:"1px solid rgba(245,158,11,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column" }}>
                <div style={{ fontFamily:"Outfit,sans-serif", fontSize:52, fontWeight:900, background:"linear-gradient(135deg,#f59e0b,#fbbf24)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>YK</div>
                <div style={{ fontSize:9, color:"#475569", letterSpacing:3, textTransform:"uppercase", marginTop:4 }}>Dev</div>
              </div>
            </div>
          </div>
          {/* Orbiting dot */}
          <div style={{ position:"absolute", top:"50%", left:"50%", width:340, height:340, marginLeft:-170, marginTop:-170, animation:"spin 12s linear infinite" }}>
            <div style={{ width:10, height:10, borderRadius:"50%", background:"#f59e0b", boxShadow:"0 0 12px #f59e0b", position:"absolute", top:0, left:"50%", marginLeft:-5, marginTop:-5 }} />
          </div>
        </div>

        <div style={{ position:"absolute", bottom:40, left:80, display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <div style={{ width:1, height:60, background:"linear-gradient(to bottom,#f59e0b,transparent)", animation:"scrollLine 2s ease-in-out infinite" }} />
          <span style={{ fontSize:9, letterSpacing:3, textTransform:"uppercase", color:"#334155" }}>Scroll</span>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={S.sec({ background:"rgba(245,158,11,0.018)", borderTop:"1px solid rgba(245,158,11,0.08)" })}>
        <Reveal><div style={S.hdr}><span style={S.secNum}>01 /</span><h2 style={S.secTitle}>About Me</h2><div style={S.divLine}/></div></Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"start" }}>
          <Reveal delay={0.1}>
            <div>
              {[
                <span>I'm a <span style={{ color:"#fbbf24" }}>B.Tech IT & Engineering student</span> at Guru Gobind Singh Indraprastha University, New Delhi, graduating in 2026. I build full-stack web apps with clean architecture and great UX.</span>,
                <span>My internship at <span style={{ color:"#fbbf24" }}>Harman International</span> gave me production-grade experience — building real frontend systems, integrating MongoDB backends, and working in cross-functional teams.</span>,
                <span>I love the whole stack — whether it's architecting a <span style={{ color:"#fbbf24" }}>scalable API</span>, wiring AI into a product, or perfecting UI performance and responsive layouts across devices.</span>,
              ].map((t, i) => (
                <p key={i} style={{ fontSize:15, color:"#64748b", lineHeight:1.9, marginBottom:20 }}>{t}</p>
              ))}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, marginTop:40 }}>
                {[["Location","Rohtak, Haryana, India"],["Degree","B.Tech — IT & Eng."],["Email","kaushikyash2910@gmail.com"],["Graduating","2026"]].map(([k,v]) => (
                  <div key={k}>
                    <div style={{ fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"#f59e0b", marginBottom:6 }}>{k}</div>
                    <div style={{ fontSize:13, color:"#cbd5e1" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div style={{ background:"rgba(245,158,11,0.05)", border:"1px solid rgba(245,158,11,0.18)", borderRadius:16, padding:40, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:"linear-gradient(90deg,#f59e0b,#f97316,transparent)" }} />
              <h3 style={{ fontFamily:"Outfit,sans-serif", fontSize:20, fontWeight:700, marginBottom:28, color:"#f8fafc" }}>Education</h3>
              {[
                ["B.Tech — Information Technology & Engineering","Guru Gobind Singh Indraprastha University","2022 – 2026 · New Delhi"],
                ["Senior Secondary (Class XII)","The Vivekanand School, Delhi","2020 – 2022 · 73%"],
                ["Secondary Education (Class X)","S.B Model School, Haryana","2018 – 2020 · 89.5%"],
              ].map(([d,s,y], i) => (
                <div key={i} style={{ padding:"20px 0", borderBottom: i < 2 ? "1px solid rgba(245,158,11,0.1)" : "none" }}>
                  <div style={{ fontSize:14, fontWeight:500, color:"#e2e8f0", marginBottom:5 }}>{d}</div>
                  <div style={{ fontSize:13, color:"#f59e0b", marginBottom:4 }}>{s}</div>
                  <div style={{ fontSize:11, color:"#334155", letterSpacing:1 }}>{y}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={S.sec()}>
        <Reveal><div style={S.hdr}><span style={S.secNum}>02 /</span><h2 style={S.secTitle}>Experience</h2><div style={S.divLine}/></div></Reveal>
        <Reveal delay={0.1}>
          <div style={{ display:"grid", gridTemplateColumns:"260px 1fr", border:"1px solid rgba(245,158,11,0.2)", borderRadius:20, overflow:"hidden", background:"rgba(245,158,11,0.03)" }}>
            <div style={{ padding:"48px 36px", borderRight:"1px solid rgba(245,158,11,0.1)", background:"rgba(245,158,11,0.06)" }}>
              <div style={{ fontFamily:"Outfit,sans-serif", fontSize:26, fontWeight:800, color:"#f1f5f9", lineHeight:1.15, marginBottom:14 }}>Harman<br/>International</div>
              <div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"#f59e0b", marginBottom:20 }}>June 2024 — Aug 2024</div>
              <div style={{ display:"inline-block", padding:"4px 16px", border:"1px solid rgba(245,158,11,0.4)", borderRadius:100, color:"#fbbf24", fontSize:10, letterSpacing:2, textTransform:"uppercase" }}>Internship</div>
              <div style={{ fontSize:11, color:"#334155", marginTop:28 }}>India</div>
            </div>
            <div style={{ padding:"48px 52px" }}>
              <div style={{ fontFamily:"Outfit,sans-serif", fontSize:20, fontWeight:700, color:"#f1f5f9", marginBottom:32 }}>Frontend Developer Intern</div>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:18 }}>
                {[
                  "Developed and maintained responsive web interfaces using HTML, CSS, JavaScript, and React.js, improving user experience and application performance across multiple product screens.",
                  "Integrated MongoDB backend services for efficient data handling and optimised API retrieval operations, reducing frontend latency.",
                  "Collaborated with cross-functional development teams to enhance UI/UX and implement responsive design features across mobile and desktop environments.",
                  "Improved application responsiveness and cross-browser compatibility, ensuring consistent accessibility across Chrome, Firefox, and Edge.",
                ].map((b,i) => (
                  <li key={i} style={{ fontSize:14, color:"#64748b", lineHeight:1.75, paddingLeft:22, position:"relative" }}>
                    <span style={{ position:"absolute", left:0, color:"#f59e0b" }}>▸</span>{b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={S.sec({ background:"rgba(245,158,11,0.018)", borderTop:"1px solid rgba(245,158,11,0.08)" })}>
        <Reveal><div style={S.hdr}><span style={S.secNum}>03 /</span><h2 style={S.secTitle}>Projects</h2><div style={S.divLine}/></div></Reveal>
        <p style={{ fontSize:14, color:"#475569", marginTop:-48, marginBottom:56 }}>
          {PROJECTS.length} projects built — click "More Features" on any card to expand the full feature list.
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          {PROJECTS.map((p,i) => <ProjectCard key={p.num} p={p} i={i} />)}
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={S.sec()}>
        <Reveal><div style={S.hdr}><span style={S.secNum}>04 /</span><h2 style={S.secTitle}>Skills</h2><div style={S.divLine}/></div></Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:2, background:"rgba(245,158,11,0.08)", border:"1px solid rgba(245,158,11,0.15)", borderRadius:16, overflow:"hidden" }}>
          {SKILLS.map((sg,i) => (
            <Reveal key={sg.label} delay={i*0.07}>
              <div style={{ background:"rgba(7,11,18,0.97)", padding:"36px" }}>
                <div style={{ fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"#f59e0b", marginBottom:20, paddingBottom:12, borderBottom:"1px solid rgba(245,158,11,0.12)" }}>{sg.label}</div>
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {sg.items.map(it => (
                    <div key={it} style={{ display:"flex", alignItems:"center", gap:12, fontSize:13, color:"#64748b", cursor:"default", transition:"color 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.color="#e2e8f0"}
                      onMouseLeave={e => e.currentTarget.style.color="#64748b"}
                    >
                      <span style={{ width:4, height:4, borderRadius:"50%", background:"#f59e0b", flexShrink:0 }}/>{it}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" style={S.sec({ background:"rgba(245,158,11,0.018)", borderTop:"1px solid rgba(245,158,11,0.08)" })}>
        <Reveal><div style={S.hdr}><span style={S.secNum}>05 /</span><h2 style={S.secTitle}>Certifications</h2><div style={S.divLine}/></div></Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:16 }}>
          {CERTS.map((c,i) => (
            <Reveal key={c.name} delay={i*0.07}>
              <div style={{ background:"rgba(245,158,11,0.04)", border:"1px solid rgba(245,158,11,0.16)", borderRadius:16, padding:32, transition:"all 0.3s", cursor:"default" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.borderColor="rgba(245,158,11,0.5)"; e.currentTarget.style.background="rgba(245,158,11,0.09)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.borderColor="rgba(245,158,11,0.16)"; e.currentTarget.style.background="rgba(245,158,11,0.04)"; }}
              >
                <div style={{ fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"#f59e0b", marginBottom:12 }}>{c.provider}</div>
                <div style={{ fontFamily:"Outfit,sans-serif", fontSize:17, fontWeight:700, color:"#f1f5f9", lineHeight:1.3, marginBottom:8 }}>{c.name}</div>
                <div style={{ fontSize:11, color:"#475569" }}>{c.dur}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding:"140px 80px", position:"relative", zIndex:2, textAlign:"center" }}>
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(245,158,11,0.07),transparent)", pointerEvents:"none" }} />
        <Reveal>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontWeight:900, fontSize:"clamp(44px,7vw,90px)", letterSpacing:-3, lineHeight:0.95, marginBottom:24 }}>
            <span style={{ color:"#f8fafc" }}>Let's Build</span><br/>
            <span style={{ background:"linear-gradient(135deg,#f59e0b,#fbbf24,#f97316)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundSize:"200% 200%", animation:"gradShift 4s ease infinite" }}>Something Great.</span>
          </h2>
          <p style={{ fontSize:15, color:"#475569", lineHeight:1.85, maxWidth:520, margin:"0 auto 56px" }}>
            Actively looking for opportunities — internships, full-time roles, or interesting projects. 
            If we'd be a good match, reach out anytime.
          </p>
          <div style={{ display:"flex", justifyContent:"center", gap:16, flexWrap:"wrap" }}>
            {[
              { label:"kaushikyash2910@gmail.com", href:"mailto:kaushikyash2910@gmail.com", icon:"✉" },
              { label:"LinkedIn", href:"https://linkedin.com/in/yash-kaushik", icon:"in" },
              { label:"GitHub", href:"https://github.com/kaushikyash2910", icon:"⌥" },
              { label:"+91 890-124-2369", href:"tel:+918901242369", icon:"✆" },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:10, padding:"14px 26px", border:"1px solid rgba(245,158,11,0.22)", borderRadius:12, color:"#64748b", textDecoration:"none", fontSize:12, letterSpacing:1.5, background:"rgba(245,158,11,0.05)", transition:"all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(245,158,11,0.7)"; e.currentTarget.style.background="rgba(245,158,11,0.12)"; e.currentTarget.style.color="#fbbf24"; e.currentTarget.style.transform="translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(245,158,11,0.22)"; e.currentTarget.style.background="rgba(245,158,11,0.05)"; e.currentTarget.style.color="#64748b"; e.currentTarget.style.transform="translateY(0)"; }}
              >
                <span style={{ color:"#f59e0b", fontSize:14 }}>{l.icon}</span>{l.label}
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer style={{ position:"relative", zIndex:2, padding:"24px 80px", borderTop:"1px solid rgba(245,158,11,0.1)", display:"flex", justifyContent:"space-between", alignItems:"center", background:"rgba(7,11,18,0.7)", backdropFilter:"blur(12px)" }}>
        <p style={{ fontSize:11, color:"#1e293b", letterSpacing:1 }}>© 2025 <span style={{ color:"#f59e0b" }}>Yash Kaushik</span>. All rights reserved.</p>
        <p style={{ fontSize:11, color:"#1e293b", letterSpacing:1 }}>Built with React · Tailwind · ♥</p>
      </footer>
    </div>
  );
}