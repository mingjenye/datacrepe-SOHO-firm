import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, ChevronDown, ExternalLink, Code2, Layers, Shield, Zap,
  Monitor, Database, Cloud, Brain, Eye, Terminal, Sparkles, Clock,
  CheckCircle, Mail, Phone, MapPin, Github, Linkedin, Award, Server,
  Globe, Smartphone, ShoppingCart, Building2, Rocket, Users, BarChart3,
  Lock, Cpu, Menu, X
} from "lucide-react";

/* ══════════════════════════════════════════════════════════════
   CUSTOM CURSOR
   ══════════════════════════════════════════════════════════════ */
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(null);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    const attachCursorListeners = () => {
      document.querySelectorAll("[data-cursor]").forEach((el) => {
        el.onmouseenter = () => setHovered(el.dataset.cursor);
        el.onmouseleave = () => setHovered(null);
      });
    };

    attachCursorListeners();
    const observer = new MutationObserver(attachCursorListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      observer.disconnect();
    };
  }, []);

  const size = hovered ? 56 : clicking ? 12 : 20;

  return (
    <div
      className="fixed pointer-events-none hidden md:block"
      style={{
        zIndex: 9999,
        left: pos.x - size / 2,
        top: pos.y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        border: "2px solid rgba(0,240,255,0.8)",
        background: hovered ? "rgba(0,240,255,0.1)" : "transparent",
        mixBlendMode: "difference",
        transition: "width 0.2s, height 0.2s, left 0.15s, top 0.15s, background 0.2s",
      }}
    >
      {hovered && (
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: 10,
            color: "#0ff",
            whiteSpace: "nowrap",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {hovered === "view" ? "👁" : hovered === "code" ? "</>" : "→"}
        </span>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   SCROLL REVEAL HOOK
   ══════════════════════════════════════════════════════════════ */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "", direction = "up" }) {
  const [ref, visible] = useReveal();
  const transforms = {
    up: "translateY(40px)",
    down: "translateY(-40px)",
    left: "translateX(40px)",
    right: "translateX(-40px)",
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0,0)" : transforms[direction],
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   FLOATING PARTICLES (canvas)
   ══════════════════════════════════════════════════════════════ */
function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#00f0ff", "#00ff88", "#a855f7"];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = 0.06 * (1 - dist / 120);
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════════
   GLASS CARD
   ══════════════════════════════════════════════════════════════ */
function GlassCard({ children, className = "", glow = "", hover = true, onClick, ...props }) {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        position: "relative",
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: glow
          ? `0 0 40px -10px ${glow}`
          : "0 4px 30px rgba(0,0,0,0.3)",
        overflow: "hidden",
        transition: hover ? "all 0.3s ease" : "none",
        ...(hover
          ? {}
          : {}),
        ...props.style,
      }}
      onMouseEnter={(e) => {
        if (hover) {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
          e.currentTarget.style.transform = "scale(1.01)";
        }
      }}
      onMouseLeave={(e) => {
        if (hover) {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
          e.currentTarget.style.transform = "scale(1)";
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   CODE BLOCK
   ══════════════════════════════════════════════════════════════ */
function CodeBlock({ code, lang = "tsx" }) {
  return (
    <div
      style={{
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(0,0,0,0.4)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(239,68,68,0.7)" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(234,179,8,0.7)" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(34,197,94,0.7)" }} />
        <span className="font-mono" style={{ marginLeft: 12, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{lang}</span>
      </div>
      <pre style={{ padding: 16, fontSize: 13, lineHeight: 1.7, overflowX: "auto", margin: 0 }}>
        <code className="font-mono" style={{ color: "rgba(52,211,153,0.9)" }}>{code}</code>
      </pre>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   ANIMATED COUNTER
   ══════════════════════════════════════════════════════════════ */
function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useReveal();

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [visible, end, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ══════════════════════════════════════════════════════════════
   SECTION HEADER HELPER
   ══════════════════════════════════════════════════════════════ */
function SectionHeader({ color, tag, title, highlight, desc }) {
  return (
    <Reveal>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ height: 1, width: 48, background: `linear-gradient(90deg, ${color}, transparent)` }} />
        <span className="font-mono" style={{ fontSize: 11, color: color + "99", letterSpacing: "0.15em" }}>{tag}</span>
      </div>
      <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: "#fff", marginBottom: desc ? 16 : 0, lineHeight: 1.2 }}>
        {title}<span style={{ color }}>{highlight}</span>
      </h2>
      {desc && <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 560, marginBottom: 64, fontSize: 15, lineHeight: 1.7 }}>{desc}</p>}
    </Reveal>
  );
}

/* ══════════════════════════════════════════════════════════════
   NAV
   ══════════════════════════════════════════════════════════════ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { label: "作品案例", href: "#work" },
    { label: "解決方案", href: "#solutions" },
    { label: "技術觀點", href: "#tech" },
    { label: "服務流程", href: "#process" },
    { label: "關於我們", href: "#about" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.5s ease",
        background: scrolled ? "rgba(15,23,42,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "linear-gradient(135deg, #00f0ff, #a855f7)",
          }}>
            <Cpu size={18} color="#0f172a" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>
            數萃<span style={{ color: "#00f0ff" }}>科技</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: 32 }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", textDecoration: "none", fontWeight: 500, letterSpacing: "0.03em", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.target.style.color = "#00f0ff")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            style={{
              padding: "8px 20px", borderRadius: 999, fontSize: 14, fontWeight: 700,
              color: "#0f172a", textDecoration: "none",
              background: "linear-gradient(135deg, #00f0ff, #00ff88)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            開始專案
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", padding: 4 }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden" style={{ padding: "0 24px 24px", display: "flex", flexDirection: "column", gap: 16, background: "rgba(15,23,42,0.95)" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", padding: "8px 0" }}
            >{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            style={{
              padding: "12px 20px", borderRadius: 999, fontSize: 14, fontWeight: 700,
              color: "#0f172a", textDecoration: "none", textAlign: "center",
              background: "linear-gradient(135deg, #00f0ff, #00ff88)",
            }}
          >開始專案</a>
        </div>
      )}
    </nav>
  );
}

/* ══════════════════════════════════════════════════════════════
   HERO
   ══════════════════════════════════════════════════════════════ */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  const fadeIn = (delayS) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(30px)",
    transition: `all 0.8s ease ${delayS}s`,
  });

  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", paddingTop: 80 }}>
      {/* Gradient orbs */}
      <div style={{ position: "absolute", top: "25%", left: "25%", width: 384, height: 384, borderRadius: "50%", opacity: 0.2, filter: "blur(80px)", background: "radial-gradient(circle, #00f0ff, transparent)" }} />
      <div style={{ position: "absolute", bottom: "25%", right: "25%", width: 320, height: 320, borderRadius: "50%", opacity: 0.15, filter: "blur(80px)", background: "radial-gradient(circle, #a855f7, transparent)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 256, height: 256, borderRadius: "50%", opacity: 0.1, filter: "blur(80px)", background: "radial-gradient(circle, #00ff88, transparent)" }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "8px 16px", borderRadius: 999,
          border: "1px solid rgba(0,240,255,0.2)",
          background: "rgba(0,240,255,0.05)",
          marginBottom: 32, ...fadeIn(0.2),
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", animation: "pulse 2s infinite" }} />
          <span className="font-mono" style={{ fontSize: 11, color: "rgba(0,240,255,0.8)", letterSpacing: "0.1em" }}>
            DATACREPE TECHNOLOGY // EST. 2019
          </span>
        </div>

        {/* Heading */}
        <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 24, ...fadeIn(0.4) }}>
          <span style={{ color: "#fff" }}>我們不只懂美學</span>
          <br />
          <span style={{
            backgroundImage: "linear-gradient(135deg, #00f0ff, #00ff88, #a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            更懂構建系統
          </span>
        </h1>

        {/* Sub */}
        <p style={{ maxWidth: 640, margin: "0 auto", fontSize: 17, color: "rgba(255,255,255,0.7)", marginBottom: 40, lineHeight: 1.8, ...fadeIn(0.6) }}>
          融合頂尖視覺設計與深度系統工程，為企業打造驅動商業成長的數位產品。
          <br />
          <span className="font-mono" style={{ color: "rgba(0,240,255,0.6)", fontSize: 13 }}>
            Brand Experience × System Engineering × E-Commerce
          </span>
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 16, ...fadeIn(0.8) }}>
          <a
            href="#work"
            data-cursor="view"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "16px 32px", borderRadius: 999, fontWeight: 700,
              color: "#0f172a", textDecoration: "none",
              background: "linear-gradient(135deg, #00f0ff, #00ff88)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            探索作品 <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            style={{
              padding: "16px 32px", borderRadius: 999, fontWeight: 700,
              color: "rgba(255,255,255,0.8)", textDecoration: "none",
              border: "1px solid rgba(0,240,255,0.6)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,240,255,0.8)"; e.currentTarget.style.color = "#00f0ff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(0,240,255,0.6)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
          >
            聯絡我們
          </a>
        </div>

        {/* Stats */}
        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, maxWidth: 720, margin: "80px auto 0", ...fadeIn(1.2) }}
          className="grid-cols-2 md:grid-cols-4"
        >
          {[
            { n: 120, s: "+", label: "專案交付" },
            { n: 99.9, s: "%", label: "系統穩定率" },
            { n: 50, s: "+", label: "企業客戶" },
            { n: 8, s: "年", label: "產業經驗" },
          ].map((d, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div className="font-mono" style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 900, color: "#fff" }}>
                <AnimatedCounter end={d.n} suffix={d.s} />
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 4, letterSpacing: "0.1em" }}>{d.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        animation: "bounce 2s infinite",
      }}>
        <span className="font-mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.2em" }}>SCROLL</span>
        <ChevronDown size={16} style={{ color: "rgba(255,255,255,0.4)" }} />
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-8px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   BENTO GRID - WORK
   ══════════════════════════════════════════════════════════════ */
function BentoSection() {
  const cases = [
    {
      title: "EVERYDAY SHOP 智慧電商平台",
      tag: "E-Commerce × System",
      desc: "為台灣領先的生活品牌打造高流量電商平台，整合 OMO 虛實整合與智慧推薦系統。",
      stats: "轉化率 +180%",
      color: "#00ff88",
      gridArea: "1 / 1 / 3 / 3",
      mobileGridArea: "auto",
      img: "🛒",
      techs: ["Next.js", "Node.js", "Redis", "AWS"],
    },
    {
      title: "資產管理公司 數位核心系統",
      tag: "FinTech × ERP",
      desc: "為傳統金融公司重構核心報表系統，處理百萬等級單據資料。",
      stats: "效能提升 300%",
      color: "#00f0ff",
      img: "🏦",
      techs: ["React", "Python", "PostgreSQL"],
    },
    {
      title: "系統穩定率",
      tag: "REAL-TIME MONITORING",
      isMetric: true,
      color: "#00f0ff",
    },
    {
      title: "旅文文旅 品牌官網",
      tag: "Brand × WebGL",
      desc: "以 3D 沈浸式體驗展現五星體驗度假獨特魅力。",
      stats: "Awwwards Level",
      color: "#a855f7",
      img: "🏨",
      techs: ["Three.js", "GSAP", "Sanity"],
    },
    {
      title: "BaselineMed 醫療媒合系統",
      tag: "Healthcare × System",
      desc: "為醫診雙方打造高併發媒合系統，可承載同時 10 萬人在線。",
      stats: "零宕機",
      color: "#00ff88",
      img: "🏥",
      techs: ["Vite.js", "Node.js", "Kubernetes"],
    },
    {
      title: "技術生態系",
      isTechBar: true,
      gridArea: "3 / 3 / 4 / 5",
      mobileGridArea: "auto",
    },
  ];

  return (
    <section id="work" style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <SectionHeader
          color="#00f0ff"
          tag="FEATURED WORK"
          title="精選"
          highlight="作品"
          desc="每一個專案，都是視覺美學與系統工程的完美結合。"
        />

        {/* Bento grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: 200,
          gap: 16,
        }}
          className="!grid-cols-1 md:!grid-cols-4"
        >
          {cases.map((c, i) => {
            const baseStyle = {};
            if (c.gridArea && window.innerWidth >= 768) {
              baseStyle.gridArea = c.gridArea;
            }

            if (c.isMetric) {
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <GlassCard className="h-full" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", height: "100%" }} glow={c.color + "33"}>
                    <div className="font-mono" style={{ fontSize: 48, fontWeight: 900, color: c.color, marginBottom: 8 }}>
                      <AnimatedCounter end={99.99} suffix="%" />
                    </div>
                    <div className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.15em" }}>{c.tag}</div>
                    <div style={{ marginTop: 12, display: "flex", gap: 4 }}>
                      {[...Array(4)].map((_, j) => (
                        <div key={j} style={{
                          width: 8, height: 32, borderRadius: 999, background: c.color,
                          opacity: 0.3 + j * 0.2,
                          animation: `pulse 2s ${j * 0.3}s infinite`,
                        }} />
                      ))}
                    </div>
                  </GlassCard>
                </Reveal>
              );
            }

            if (c.isTechBar) {
              return (
                <Reveal key={i} delay={i * 0.08} className="md:col-span-2">
                  <GlassCard style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "center" }}>
                      {["React", "Vue", "Next.js", "Node.js", "Python", "Go", "Laravel", "AWS", "GCP", "Docker", "K8s", "PostgreSQL", "Redis", "MongoDB"].map((t, j) => (
                        <span
                          key={j}
                          className="font-mono"
                          style={{
                            padding: "6px 12px", borderRadius: 8, fontSize: 12,
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.02)",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => { e.target.style.color = "#00f0ff"; e.target.style.borderColor = "rgba(0,240,255,0.3)"; }}
                          onMouseLeave={(e) => { e.target.style.color = "rgba(255,255,255,0.5)"; e.target.style.borderColor = "rgba(255,255,255,0.08)"; }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </Reveal>
              );
            }

            const isLarge = i === 0;
            return (
              <Reveal key={i} delay={i * 0.08} className={isLarge ? "md:col-span-2 md:row-span-2" : ""}>
                <GlassCard
                  data-cursor="view"
                  style={{
                    padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between",
                    height: "100%", minHeight: isLarge ? 400 : 200,
                    cursor: "pointer",
                  }}
                  glow={c.color + "22"}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span className="font-mono" style={{ fontSize: 10, letterSpacing: "0.08em", padding: "4px 8px", borderRadius: 6, color: c.color, background: c.color + "15" }}>
                        {c.tag}
                      </span>
                      <span style={{ fontSize: isLarge ? 48 : 32 }}>{c.img}</span>
                    </div>
                    <h3 style={{ fontSize: isLarge ? 22 : 17, fontWeight: 700, color: "#fff", marginBottom: 8, transition: "color 0.2s" }}>{c.title}</h3>
                    {c.desc && <p style={{ fontSize: isLarge ? 14 : 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{c.desc}</p>}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24 }}>
                    <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: c.color }}>{c.stats}</span>
                    {c.techs && (
                      <div style={{ display: "flex", gap: 4 }}>
                        {c.techs.map((t, j) => (
                          <span key={j} className="font-mono" style={{
                            fontSize: 9, padding: "2px 6px", borderRadius: 4,
                            border: "1px solid rgba(255,255,255,0.12)",
                            color: "rgba(255,255,255,0.4)",
                          }}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   SOLUTIONS
   ══════════════════════════════════════════════════════════════ */
function Solutions() {
  const [active, setActive] = useState(0);
  const solutions = [
    {
      icon: <Monitor size={28} />,
      title: "品牌體驗",
      sub: "Brand Experience",
      color: "#a855f7",
      items: ["企業形象官網", "互動式活動網站", "3D WebGL 沈浸體驗", "UI/UX 設計顧問"],
      desc: "從策略到設計，打造令人難忘的品牌數位接觸點。我們運用前沿的視覺技術與使用者研究方法，確保每一個介面都能精準傳達品牌價值。",
    },
    {
      icon: <Database size={28} />,
      title: "系統工程",
      sub: "System Engineering",
      color: "#00f0ff",
      items: ["客製化 ERP / CRM", "SaaS 平台開發", "API 中台建置", "Legacy 系統現代化"],
      desc: "以穩健的架構設計與現代化的開發流程，構建企業核心業務系統。我們專精於高併發、高可用的分散式系統架構。",
    },
    {
      icon: <ShoppingCart size={28} />,
      title: "電子商務",
      sub: "E-Commerce",
      color: "#00ff88",
      items: ["高流量商城架構", "B2B 採購系統", "OMO 虛實整合", "金物流串接"],
      desc: "從購物車到倉儲物流，打造完整的電商生態系。整合綠界、藍新等台灣主流金物流，支援高峰期百萬級流量。",
    },
  ];

  return (
    <section id="solutions" style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <SectionHeader color="#a855f7" tag="SOLUTIONS" title="解決" highlight="方案" />

        <div style={{ display: "grid", gap: 16, marginTop: 48 }} className="grid-cols-1 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <GlassCard
                onClick={() => setActive(i)}
                style={{
                  padding: 32, cursor: "pointer", height: "100%",
                  borderColor: active === i ? "rgba(255,255,255,0.2)" : undefined,
                }}
                glow={active === i ? s.color + "30" : ""}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 12,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: s.color + "15", color: s.color,
                  }}>
                    {s.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>{s.title}</h3>
                    <span className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{s.sub}</span>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: 24 }}>{s.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
                      <CheckCircle size={14} color={s.color} style={{ flexShrink: 0 }} />
                      {item}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   TECH STACK
   ══════════════════════════════════════════════════════════════ */
function TechStack() {
  const [hovered, setHovered] = useState(null);
  const stacks = [
    {
      quadrant: "Frontend", sub: "前端交互", color: "#00f0ff", icon: <Layers size={20} />,
      techs: [
        { name: "React", desc: "構建高響應式、組件化的現代介面" },
        { name: "Vue.js", desc: "漸進式框架，適合快速迭代的中小型專案" },
        { name: "Next.js", desc: "支援 SSR/SSG 的全棧框架，SEO 極佳" },
        { name: "Tailwind CSS", desc: "原子化 CSS，加速 UI 開發效率" },
      ],
    },
    {
      quadrant: "Backend", sub: "核心邏輯", color: "#00ff88", icon: <Terminal size={20} />,
      techs: [
        { name: "Node.js", desc: "非阻塞式 I/O，適合高併發即時應用" },
        { name: "Python", desc: "Django/FastAPI，數據密集型服務首選" },
        { name: "Go", desc: "高效能微服務，低資源消耗" },
        { name: "Laravel", desc: "企業級 PHP 框架，快速交付複雜業務" },
      ],
    },
    {
      quadrant: "Infrastructure", sub: "雲端基建", color: "#a855f7", icon: <Cloud size={20} />,
      techs: [
        { name: "AWS", desc: "全球最大雲端平台，企業級基建首選" },
        { name: "GCP", desc: "AI/ML 整合優勢，BigQuery 數據分析" },
        { name: "Docker", desc: "容器化部署，確保環境一致性" },
        { name: "Kubernetes", desc: "容器編排，自動擴縮與故障自癒" },
      ],
    },
    {
      quadrant: "Data & AI", sub: "數據智能", color: "#f59e0b", icon: <Brain size={20} />,
      techs: [
        { name: "PostgreSQL", desc: "企業級關聯式資料庫，ACID 保證" },
        { name: "MongoDB", desc: "彈性 NoSQL，適合非結構化數據" },
        { name: "OpenAI API", desc: "GPT 整合，智能客服與內容生成" },
        { name: "Redis", desc: "記憶體快取，微秒級數據存取" },
      ],
    },
  ];

  return (
    <section id="tech" style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <SectionHeader
          color="#00ff88"
          tag="TECH ECOSYSTEM"
          title="技術"
          highlight="生態系"
          desc="我們不只是「會用」，我們「懂用」。精選最適技術，為每個專案量身打造最優解。"
        />

        <div style={{ display: "grid", gap: 16 }} className="grid-cols-1 md:grid-cols-2">
          {stacks.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <GlassCard style={{ padding: 24 }} glow={s.color + "15"}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: s.color + "15", color: s.color,
                  }}>{s.icon}</div>
                  <div>
                    <h3 style={{ fontWeight: 700, color: "#fff" }}>{s.quadrant}</h3>
                    <span className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{s.sub}</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {s.techs.map((t, j) => {
                    const key = `${i}-${j}`;
                    const isHovered = hovered === key;
                    return (
                      <div
                        key={j}
                        style={{
                          padding: 12, borderRadius: 12,
                          border: `1px solid ${isHovered ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)"}`,
                          background: "rgba(255,255,255,0.02)",
                          transition: "border-color 0.2s",
                        }}
                        onMouseEnter={() => setHovered(key)}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <span className="font-mono" style={{ fontSize: 13, fontWeight: 600, color: s.color }}>{t.name}</span>
                        <div style={{
                          maxHeight: isHovered ? 60 : 0,
                          opacity: isHovered ? 1 : 0,
                          overflow: "hidden",
                          transition: "all 0.3s ease",
                        }}>
                          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 4, lineHeight: 1.5 }}>{t.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   CASE STUDY DEEP DIVE
   ══════════════════════════════════════════════════════════════ */
function CaseStudy() {
  const [mode, setMode] = useState("story");

  const tabStyle = (isActive, color) => ({
    flex: 1, padding: "16px 0", fontSize: 14, fontWeight: 600, letterSpacing: "0.03em",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    background: isActive ? `${color}08` : "transparent",
    color: isActive ? color : "rgba(255,255,255,0.3)",
    border: "none", borderBottom: isActive ? `2px solid ${color}` : "2px solid transparent",
    cursor: "pointer", transition: "all 0.2s",
  });

  return (
    <section style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <SectionHeader color="#00f0ff" tag="DEEP DIVE" title="案例" highlight="深度解析" />

        <Reveal delay={0.1}>
          <GlassCard hover={false} style={{ marginTop: 48 }}>
            {/* Tabs */}
            <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
              <button style={tabStyle(mode === "story", "#00f0ff")} onClick={() => setMode("story")}>
                <Eye size={16} /> 設計故事 Story Mode
              </button>
              <button style={tabStyle(mode === "tech", "#00ff88")} onClick={() => setMode("tech")}>
                <Terminal size={16} /> 技術細節 Tech Specs
              </button>
            </div>

            <div style={{ padding: "32px clamp(24px, 4vw, 48px)" }}>
              {/* Header */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start", marginBottom: 32 }}>
                <div style={{ flex: 1, minWidth: 280 }}>
                  <span className="font-mono" style={{ fontSize: 11, color: "rgba(0,240,255,0.6)", letterSpacing: "0.12em" }}>EVERYDAY OBJECT 智慧電商平台</span>
                  <h3 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 900, color: "#fff", margin: "8px 0 16px" }}>
                    從 0 到月營收破千萬的電商旅程
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["E-Commerce", "OMO", "AI 推薦", "高併發"].map((t, i) => (
                      <span key={i} className="font-mono" style={{
                        fontSize: 11, padding: "4px 12px", borderRadius: 999,
                        border: "1px solid rgba(0,240,255,0.2)", color: "rgba(0,240,255,0.7)",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
                  {[
                    { n: "180%", l: "轉化率提升" },
                    { n: "0.8s", l: "首屏載入" },
                    { n: "10萬+", l: "峰值同時在線" },
                  ].map((d, i) => (
                    <div key={i} style={{ textAlign: "center" }}>
                      <div className="font-mono" style={{ fontSize: 24, fontWeight: 900, color: "#34d399" }}>{d.n}</div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{d.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              {mode === "story" ? (
                <div style={{ display: "grid", gap: 16 }} className="grid-cols-1 md:grid-cols-3">
                  {[
                    { step: "01 挑戰", text: "客戶原有的 Shopify 商城面臨三大瓶頸：客製化受限、大促期間頻繁崩潰、無法與線下 POS 系統即時同步庫存。" },
                    { step: "02 策略", text: "我們提出 Headless Commerce 架構，前端使用 Next.js 實現極致效能，後端以微服務拆分 — 訂單、庫存、推薦引擎各自獨立部署。" },
                    { step: "03 成果", text: "上線首月即達到 99.99% 穩定率。AI 推薦引擎讓客單價提升 35%，OMO 整合讓線上線下庫存誤差降至 0.1% 以下。" },
                  ].map((s, i) => (
                    <GlassCard key={i} style={{ padding: 20 }}>
                      <span className="font-mono" style={{ fontSize: 11, color: "rgba(0,240,255,0.6)" }}>{s.step}</span>
                      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 8, lineHeight: 1.7 }}>{s.text}</p>
                    </GlassCard>
                  ))}
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  {/* Architecture */}
                  <div style={{ padding: 24, borderRadius: 12, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.3)" }}>
                    <h4 className="font-mono" style={{ fontSize: 13, color: "#34d399", marginBottom: 16 }}>// 系統架構概覽</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
                      {[
                        { layer: "CDN", tech: "CloudFront", icon: <Globe size={16} /> },
                        { layer: "Frontend", tech: "Next.js + Vercel", icon: <Monitor size={16} /> },
                        { layer: "API Gateway", tech: "Kong", icon: <Zap size={16} /> },
                        { layer: "Microservices", tech: "Node.js + Go", icon: <Server size={16} /> },
                        { layer: "Cache", tech: "Redis Cluster", icon: <Cpu size={16} /> },
                        { layer: "Database", tech: "PostgreSQL + MongoDB", icon: <Database size={16} /> },
                        { layer: "Queue", tech: "RabbitMQ", icon: <Layers size={16} /> },
                        { layer: "Infra", tech: "AWS EKS (K8s)", icon: <Cloud size={16} /> },
                      ].map((a, i) => (
                        <div key={i} style={{
                          padding: 12, borderRadius: 8, textAlign: "center",
                          border: "1px solid rgba(52,211,153,0.2)",
                          background: "rgba(0,255,136,0.03)",
                        }}>
                          <div style={{ color: "rgba(52,211,153,0.7)", display: "flex", justifyContent: "center", marginBottom: 4 }}>{a.icon}</div>
                          <div className="font-mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>{a.layer}</div>
                          <div className="font-mono" style={{ fontSize: 12, color: "rgba(52,211,153,0.8)", fontWeight: 600 }}>{a.tech}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <CodeBlock
                    lang="typescript // 高併發庫存扣減 — Redis Lua Atomic Script"
                    code={`const deductInventory = async (sku: string, qty: number) => {
  const luaScript = \`
    local stock = tonumber(redis.call('GET', KEYS[1]))
    if stock >= tonumber(ARGV[1]) then
      redis.call('DECRBY', KEYS[1], ARGV[1])
      return 1
    end
    return 0
  \`;
  const result = await redis.eval(luaScript, 1, 
    \`inventory:\${sku}\`, qty
  );
  if (result === 0) throw new InsufficientStockError(sku);
};`}
                  />
                </div>
              )}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   PROCESS
   ══════════════════════════════════════════════════════════════ */
function Process() {
  const steps = [
    { icon: <Users size={22} />, title: "需求訪談", sub: "Requirement", desc: "深入了解商業目標、使用者輪廓與技術限制，定義專案範疇與 KPI。", tools: ["Notion", "Miro"], color: "#a855f7" },
    { icon: <Eye size={22} />, title: "UX/UI 設計", sub: "Design Sprint", desc: "從線框稿到高保真原型，快速迭代驗證設計假說。", tools: ["Figma", "Framer"], color: "#00f0ff" },
    { icon: <Code2 size={22} />, title: "敏捷開發", sub: "Agile Dev", desc: "兩週一個 Sprint，持續交付可運行的增量版本。", tools: ["GitHub", "Jira"], color: "#00ff88" },
    { icon: <Shield size={22} />, title: "測試與資安", sub: "QA & Security", desc: "自動化測試 + OWASP Top 10 防護 + 滲透測試。", tools: ["Cypress", "SonarQube"], color: "#f59e0b" },
    { icon: <Rocket size={22} />, title: "部署上線", sub: "Deploy", desc: "CI/CD 自動化部署，藍綠部署策略確保零停機。", tools: ["Docker", "K8s"], color: "#00f0ff" },
    { icon: <BarChart3 size={22} />, title: "維運優化", sub: "SLA & Ops", desc: "24/7 監控、每日備份、2 小時緊急回應 SLA。", tools: ["Grafana", "PagerDuty"], color: "#a855f7" },
  ];

  return (
    <section id="process" style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <SectionHeader
          color="#f59e0b"
          tag="PROCESS"
          title="服務"
          highlight="流程"
          desc="透明、敏捷、可控——告別黑箱作業，全程與您並肩協作。"
        />

        <div style={{ display: "grid", gap: 16 }} className="grid-cols-1 lg:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.08} direction={i % 2 === 0 ? "right" : "left"}>
              <GlassCard style={{ padding: 24, display: "flex", gap: 20 }} glow={s.color + "10"}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: s.color + "15", color: s.color,
                  }}>{s.icon}</div>
                  <span className="font-mono" style={{ fontSize: 11, fontWeight: 700, color: s.color }}>0{i + 1}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff" }}>{s.title}</h3>
                    <span className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{s.sub}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 12, lineHeight: 1.7 }}>{s.desc}</p>
                  <div style={{ display: "flex", gap: 8 }}>
                    {s.tools.map((t, j) => (
                      <span key={j} className="font-mono" style={{
                        fontSize: 10, padding: "4px 8px", borderRadius: 6,
                        border: "1px solid rgba(255,255,255,0.12)",
                        color: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.02)",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   PRICING
   ══════════════════════════════════════════════════════════════ */
function Pricing() {
  const plans = [
    {
      tier: "品牌形象方案", sub: "Brand Presence", price: "15-30 萬", color: "#a855f7", target: "新創 / 中小企業",
      features: ["RWD 響應式形象官網", "Headless CMS 內容管理", "SEO 基礎架構建置", "GA4 數據追蹤設定", "SSL 安全憑證", "3 個月免費維護"],
    },
    {
      tier: "電商功能方案", sub: "E-Commerce", price: "30-80 萬", color: "#00f0ff", target: "零售品牌 / 活動網站", popular: true,
      features: ["客製化購物車系統", "會員等級與點數模組", "綠界 / 藍新金物流串接", "行銷活動模組", "庫存管理後台", "6 個月免費維護"],
    },
    {
      tier: "企業系統客製", sub: "Enterprise", price: "100 萬起", color: "#00ff88", target: "大型企業 / 政府單位",
      features: ["全客製化業務流程", "ERP / CRM 系統整合", "高併發分散式架構", "資安檢測與滲透測試", "SLA 保固服務合約", "源碼完整移交"],
    },
  ];

  return (
    <section style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.15em" }}>PRICING RANGE</span>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: "#fff", marginTop: 12 }}>
              方案<span style={{ color: "#00f0ff" }}>區間</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", marginTop: 16, maxWidth: 480, margin: "16px auto 0", fontSize: 14 }}>以下為參考區間，實際報價依專案複雜度與需求範疇調整。</p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gap: 24 }} className="grid-cols-1 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <GlassCard
                style={{
                  padding: 32, position: "relative",
                  border: p.popular ? "2px solid rgba(0,240,255,0.8)" : undefined,
                  borderRadius: p.popular ? 20 : undefined,
                }}
                glow={p.popular ? p.color + "25" : ""}
                onMouseEnter={p.popular ? (e) => {
                  e.currentTarget.style.border = "2px solid rgba(0,240,255,1)";
                  e.currentTarget.style.transform = "scale(1.01)";
                } : undefined}
                onMouseLeave={p.popular ? (e) => {
                  e.currentTarget.style.border = "2px solid rgba(0,240,255,0.8)";
                  e.currentTarget.style.transform = "scale(1)";
                } : undefined}
              >
                {p.popular && (
                  <div className="font-mono" style={{
                    position: "absolute", top: 0, right: 24,
                    padding: "4px 12px", borderRadius: "0 0 8px 8px",
                    fontSize: 10, fontWeight: 700, color: "#0f172a",
                    background: p.color,
                  }}>POPULAR</div>
                )}
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{p.target}</span>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginTop: 4 }}>{p.tier}</h3>
                  <span className="font-mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>{p.sub}</span>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <span className="font-mono" style={{ fontSize: 28, fontWeight: 900, color: p.color }}>{p.price}</span>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginLeft: 4 }}>TWD</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "rgba(255,255,255,0.65)" }}>
                      <CheckCircle size={14} color={p.color} style={{ flexShrink: 0 }} /> {f}
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  style={{
                    display: "block", textAlign: "center", padding: 12, borderRadius: 12,
                    fontWeight: 700, fontSize: 14, textDecoration: "none",
                    background: "transparent",
                    color: p.color,
                    border: `1px solid ${p.color}40`,
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  開始諮詢
                </a>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   ABOUT
   ══════════════════════════════════════════════════════════════ */
function About() {
  return (
    <section id="about" style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gap: 64, alignItems: "center" }} className="grid-cols-1 lg:grid-cols-2">
          <Reveal>
            <SectionHeader color="#a855f7" tag="ABOUT US" title="關於" highlight="數萃" />
            <p className="mt-0 md:-mt-0" style={{ color: "rgba(255,255,255,0.7)", lineHeight: 2, marginBottom: 24, fontSize: 15 }}>
              「數萃」取自「數位精萃」——我們萃取數位技術的精華，為企業釀造出驅動商業成長的數位產品。
            </p>
            <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 32, fontSize: 14 }}>
              我們是一群同時熱愛像素級設計細節與乾淨程式碼的跨域團隊。在數萃，設計師理解 API、工程師在意間距——這就是我們能交付「視覺既強又穩定」產品的秘密。
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {[
                { icon: <Award size={18} />, label: "FWA / Awwwards Style" },
                { icon: <Shield size={18} />, label: "ISO 27001 standards" },
                { icon: <Cloud size={18} />, label: "AWS Cloud" },
              ].map((b, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "8px 16px", borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: 14, color: "rgba(255,255,255,0.7)",
                }}>
                  <span style={{ color: "#00f0ff" }}>{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { role: "Design Lead", name: "YuChen", skill: "UI/UX, Branding", color: "#a855f7" },
                { role: "Tech Lead", name: "Po", skill: "Architecture, DevOps", color: "#00f0ff" },
                { role: "Full-Stack", name: "Michael", skill: "React, Node.js", color: "#00ff88" },
                { role: "PM / Strategy", name: "SiHan", skill: "Agile, FinTech", color: "#f59e0b" },
              ].map((m, i) => (
                <GlassCard key={i} style={{ padding: 20, textAlign: "center" }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: "50%", margin: "0 auto 12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 28, background: m.color + "15",
                  }}>👤</div>
                  <h4 style={{ fontWeight: 700, color: "#fff", fontSize: 14 }}>{m.name}</h4>
                  <span className="font-mono" style={{ fontSize: 10, color: m.color, display: "block", marginTop: 4 }}>{m.role}</span>
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", display: "block", marginTop: 4 }}>{m.skill}</span>
                </GlassCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   CONTACT
   ══════════════════════════════════════════════════════════════ */
function Contact() {
  const [step, setStep] = useState(0);
  const [selectedNeed, setSelectedNeed] = useState("");
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const needs = ["全新網站建置", "系統開發 / 優化", "App 開發", "電商平台", "其他"];

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.12)", color: "#fff",
    fontSize: 14, outline: "none", transition: "border-color 0.2s",
    background: "rgba(255,255,255,0.03)",
    fontFamily: "inherit",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // 验证必填字段
    if (!formData.email || !formData.name) {
      setError("請填寫姓名和 Email");
      setLoading(false);
      return;
    }

    try {
      // 使用 Web3Forms API
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "e79e4437-dd4a-4052-ac67-f0ba26bd4729",
          subject: `Datacrepe 新諮詢 - ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: `
需求類型：${selectedNeed}
公司名稱：${formData.company || "未提供"}
聯絡人：${formData.name}
Email：${formData.email}
電話：${formData.phone || "未提供"}

專案簡述：
${formData.message || "未提供"}
          `.trim(),
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setSuccess(true);
        setFormData({ company: "", name: "", email: "", phone: "", message: "" });
        setTimeout(() => {
          setSuccess(false);
          setStep(0);
          setSelectedNeed("");
        }, 3000);
      } else {
        throw new Error(result.message || "發送失敗");
      }
    } catch (err) {
      setError("發送失敗，請稍後再試或直接聯繫我們");
      console.error("Email send error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ position: "relative", padding: "128px 0", zIndex: 10 }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="font-mono" style={{ fontSize: 11, color: "rgba(0,240,255,0.7)", letterSpacing: "0.15em" }}>START A PROJECT</span>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: "#fff", marginTop: 12 }}>
              開始您的<span style={{ color: "#00f0ff" }}>專案</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", marginTop: 16, maxWidth: 480, margin: "16px auto 0", fontSize: 14 }}>告訴我們您的需求，我們將在 24 小時內回覆您。</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard hover={false} style={{ padding: "clamp(24px, 4vw, 48px)" }}>
            {step === 0 ? (
              <div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 24 }}>您的需求是？</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
                  {needs.map((n, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedNeed(n); setStep(1); }}
                      style={{
                        padding: 16, borderRadius: 12, textAlign: "left",
                        border: "1px solid rgba(255,255,255,0.08)", fontSize: 14,
                        color: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.02)",
                        cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit",
                      }}
                      onMouseEnter={(e) => { e.target.style.color = "#00f0ff"; e.target.style.borderColor = "rgba(0,240,255,0.3)"; }}
                      onMouseLeave={(e) => { e.target.style.color = "rgba(255,255,255,0.5)"; e.target.style.borderColor = "rgba(255,255,255,0.08)"; }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ) : success ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#00f0ff", marginBottom: 12 }}>送出成功！</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>我們將在 24 小時內回覆您</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="font-mono"
                  style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0, fontFamily: "inherit" }}
                >
                  ← 返回
                </button>
                <div style={{ display: "grid", gap: 16 }} className="grid-cols-1 md:grid-cols-2">
                  {[
                    { label: "公司名稱", ph: "貴公司名稱", field: "company" },
                    { label: "聯絡人", ph: "您的姓名", field: "name", required: true },
                    { label: "Email", ph: "email@company.com", field: "email", required: true, type: "email" },
                    { label: "電話", ph: "09xx-xxx-xxx", field: "phone" },
                  ].map((f, i) => (
                    <div key={i}>
                      <label className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 6, display: "block" }}>
                        {f.label} {f.required && <span style={{ color: "#ff4444" }}>*</span>}
                      </label>
                      <input
                        type={f.type || "text"}
                        placeholder={f.ph}
                        value={formData[f.field]}
                        onChange={(e) => setFormData({ ...formData, [f.field]: e.target.value })}
                        required={f.required}
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(0,240,255,0.4)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.12)")}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 6, display: "block" }}>專案簡述</label>
                  <textarea
                    rows={4}
                    placeholder="請簡述您的專案需求、預算區間與預期時程..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(0,240,255,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.12)")}
                  />
                </div>
                {error && (
                  <div style={{ padding: 12, borderRadius: 8, background: "rgba(255,68,68,0.1)", border: "1px solid rgba(255,68,68,0.3)", color: "#ff4444", fontSize: 13 }}>
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%", padding: 16, borderRadius: 12,
                    fontWeight: 700, fontSize: 14, color: "#0f172a",
                    background: loading ? "rgba(255,255,255,0.2)" : "linear-gradient(135deg, #00f0ff, #00ff88)",
                    border: "none", cursor: loading ? "not-allowed" : "pointer", transition: "transform 0.2s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    fontFamily: "inherit", opacity: loading ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = "scale(1.01)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  {loading ? "發送中..." : "送出諮詢"} {!loading && <ArrowRight size={16} />}
                </button>
              </form>
            )}
          </GlassCard>
        </Reveal>

        {/* LINE CTA */}
        <Reveal delay={0.2}>
          <div style={{ marginTop: 32, textAlign: "center" }}>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 12 }}>或直接透過 LINE 與我們聯繫</p>
            <button style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "12px 24px", borderRadius: 999, fontSize: 14, fontWeight: 600,
              color: "#fff", border: "1px solid rgba(52,211,153,0.3)",
              background: "transparent", cursor: "pointer", transition: "background 0.2s",
              fontFamily: "inherit",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(52,211,153,0.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              💬 LINE 官方帳號 @datacrepe
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   FOOTER
   ══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.3)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "grid", gap: 48, marginBottom: 48 }} className="grid-cols-1 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(135deg, #00f0ff, #a855f7)",
              }}>
                <Cpu size={16} color="#0f172a" />
              </div>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>
                數萃<span style={{ color: "#00f0ff" }}>科技</span>
              </span>
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: 16 }}>
              DataCrepe Technology Co., Ltd.
              <br />融合設計美學與系統工程的混合型數位公司。
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {[<Github size={16} />, <Linkedin size={16} />].map((ic, i) => (
                <a key={i} href="#" style={{
                  width: 32, height: 32, borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.5)", textDecoration: "none",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#00f0ff"; e.currentTarget.style.borderColor = "rgba(0,240,255,0.3)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                >{ic}</a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.12em", marginBottom: 16 }}>SOLUTIONS</h4>
            {["品牌體驗設計", "系統工程開發", "電子商務平台", "App 開發", "AI 智能整合"].map((l, i) => (
              <a key={i} href="#solutions" style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,0.45)", textDecoration: "none", marginBottom: 8, transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target.style.color = "#00f0ff")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.45)")}
              >{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.12em", marginBottom: 16 }}>CONTACT</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 13, color: "rgba(255,255,255,0.55)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Mail size={14} style={{ color: "rgba(255,255,255,0.45)" }} /> datacrepe.info@gmail.com</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Phone size={14} style={{ color: "rgba(255,255,255,0.45)" }} /> 0900-605-416</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><MapPin size={14} style={{ color: "rgba(255,255,255,0.45)" }} /> 台北市信義區信義路五段 109 號 5F </div>
            </div>
          </div>

          {/* Tech */}
          <div>
            <h4 className="font-mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.12em", marginBottom: 16 }}>TECH KEYWORDS</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {["React", "Vue", "Next.js", "Node.js", "Python", "Go", "Laravel", "AWS", "GCP", "Docker", "K8s", "PostgreSQL", "Redis", "TypeScript", "GraphQL"].map((t, i) => (
                <span key={i} className="font-mono" style={{
                  fontSize: 10, padding: "2px 8px", borderRadius: 4,
                  border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.55)",
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 24, padding: "32px 0", borderTop: "1px solid rgba(255,255,255,0.12)", borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: 32 }}>
          {["ISO 27001 standards", "AWS Cloud", "Google Cloud Platform", "Awwwards Style", "OWASP Best Practice"].map((b, i) => (
            <span key={i} className="font-mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", letterSpacing: "0.12em" }}>{b}</span>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, fontSize: 11, color: "rgba(255,255,255,0.55)" }}>
          <span>© 2026 DataCrepe Technology Co., Ltd. 數萃科技股份有限公司 | 23088358</span>
          <div style={{ display: "flex", gap: 16 }}>
            {["隱私權政策", "服務條款", "Sitemap"].map((l, i) => (
              <a key={i} href="#" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target.style.color = "rgba(255,255,255,0.8)")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.55)")}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN APP
   ══════════════════════════════════════════════════════════════ */
export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      color: "#fff",
      position: "relative",
      background: "linear-gradient(180deg, #0a0e1a 0%, #0f172a 30%, #0b1120 60%, #0a0e1a 100%)",
    }}>
      <CustomCursor />
      <Particles />
      <Nav />
      <Hero />
      <BentoSection />
      <Solutions />
      <TechStack />
      <CaseStudy />
      <Process />
      <Pricing />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
