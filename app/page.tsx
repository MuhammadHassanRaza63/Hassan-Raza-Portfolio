"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  profile,
  experience,
  projects,
  skills,
  skillGroups,
  education,
  certificates,
  type Certificate,
  type Project,
} from "./data";
import { initEffects } from "./effects";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

/* ---------------- icons ---------------- */
type IconName = "github" | "linkedin" | "mail" | "phone" | "pin" | "download" | "arrow" | "close" | "menu" | "spark";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "github":
      return (
        <svg {...p}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...p}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "mail":
      return (
        <svg {...p}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...p}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...p}>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "download":
      return (
        <svg {...p}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m7 10 5 5 5-5" />
          <path d="M12 15V3" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...p}>
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      );
    case "close":
      return (
        <svg {...p}>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      );
    case "menu":
      return (
        <svg {...p}>
          <path d="M4 8h16M4 16h16" />
        </svg>
      );
    case "spark":
      return (
        <svg {...p}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
        </svg>
      );
  }
}

/* ---------------- animated name ---------------- */
function SplitWord({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="split" aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="split-char"
          style={{
            transitionDelay: `${delay + i * 0.035}s`,
            backgroundSize: `${text.length * 100}% 100%`,
            backgroundPosition: `${text.length > 1 ? (i / (text.length - 1)) * 100 : 0}% 0`,
          }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/* ---------------- project visuals ---------------- */
function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "automl") {
    const bars = [38, 62, 48, 80, 56, 92, 70];
    return (
      <svg viewBox="0 0 320 220" className="pv" aria-hidden="true">
        <defs>
          <linearGradient id="g-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6ee7ff" />
            <stop offset="1" stopColor="#7c5cff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {[40, 80, 120, 160].map((y) => (
          <line key={y} x1="24" x2="300" y1={y} y2={y} className="pv-grid" />
        ))}
        {bars.map((b, i) => (
          <rect key={i} x={36 + i * 38} y={190 - b * 1.6} width="22" height={b * 1.6} rx="5" fill="url(#g-bar)" className="pv-bar" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
        <polyline points="47,150 85,118 123,128 161,80 199,104 237,52 275,72" className="pv-line" />
        {[[47, 150], [85, 118], [123, 128], [161, 80], [199, 104], [237, 52], [275, 72]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" className="pv-dot" />
        ))}
        <g className="pv-tag">
          <rect x="196" y="18" width="104" height="26" rx="13" />
          <text x="248" y="35" textAnchor="middle">best model</text>
        </g>
      </svg>
    );
  }
  if (kind === "rag") {
    return (
      <svg viewBox="0 0 320 220" className="pv" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${24 + i * 8} ${40 + i * 10})`}>
            <rect width="78" height="100" rx="8" className="pv-doc" />
            {[18, 32, 46, 60, 74].map((y) => (
              <line key={y} x1="12" x2={y === 74 ? 44 : 66} y1={y} y2={y} className="pv-docline" />
            ))}
          </g>
        ))}
        {Array.from({ length: 18 }).map((_, i) => {
          const x = 150 + (i % 6) * 14;
          const y = 70 + Math.floor(i / 6) * 22 + ((i * 7) % 5);
          return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 4 : 2.6} className={i % 5 === 0 ? "pv-vec pv-vec--hit" : "pv-vec"} style={{ animationDelay: `${i * 0.08}s` }} />;
        })}
        <path d="M120 100 C 135 100, 135 95, 146 95" className="pv-flow" />
        <path d="M232 95 C 246 95, 246 100, 256 100" className="pv-flow" />
        <g className="pv-chat">
          <rect x="250" y="66" width="56" height="30" rx="10" />
          <rect x="250" y="104" width="44" height="24" rx="10" className="pv-chat--b" />
        </g>
        <text x="186" y="160" textAnchor="middle" className="pv-cap">embeddings</text>
      </svg>
    );
  }
  if (kind === "etl") {
    const nodes = [
      { x: 56, label: "Extract" },
      { x: 160, label: "Transform" },
      { x: 264, label: "Load" },
    ];
    return (
      <svg viewBox="0 0 320 220" className="pv" aria-hidden="true">
        <path d="M84 100 H132 M188 100 H236" className="pv-pipe" />
        <path d="M84 100 H132 M188 100 H236" className="pv-pipe-flow" />
        {nodes.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy="100" r="28" className="pv-node" />
            <circle cx={n.x} cy="100" r="8" className="pv-node-core" />
            <text x={n.x} y="152" textAnchor="middle" className="pv-cap">{n.label}</text>
          </g>
        ))}
        <g className="pv-db" transform="translate(240 168)">
          <ellipse cx="24" cy="6" rx="24" ry="6" />
          <path d="M0 6 V26 C0 34 48 34 48 26 V6" />
        </g>
        <text x="200" y="196" textAnchor="end" className="pv-cap pv-cap--dim">PostgreSQL</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 220" className="pv" aria-hidden="true">
      <path d="M160 190 C 70 170, 60 70, 160 30 C 260 70, 250 170, 160 190 Z" className="pv-leaf" />
      <path d="M160 190 V40 M160 80 L120 60 M160 110 L200 86 M160 140 L118 118" className="pv-vein" />
      <circle cx="132" cy="104" r="9" className="pv-spot" />
      <circle cx="190" cy="132" r="6" className="pv-spot" />
      <circle cx="146" cy="150" r="5" className="pv-spot" />
      <rect x="112" y="84" width="96" height="84" rx="6" className="pv-box" />
      <g className="pv-tag">
        <rect x="112" y="60" width="96" height="20" rx="5" />
        <text x="160" y="74" textAnchor="middle">YOLOv8</text>
      </g>
      <line x1="40" x2="280" y1="0" y2="0" className="pv-scan" />
    </svg>
  );
}

/* ---------------- certificate artwork ---------------- */
function CertificateArt({ cert, large = false }: { cert: Certificate; large?: boolean }) {
  if (cert.image) {
    return (
      <div className={`cert cert--img${large ? " cert--lg" : ""}${large && cert.portrait ? " cert--portrait" : ""}`}>
        <Image src={cert.image} alt={`${cert.title} certificate`} fill sizes="(max-width: 900px) 100vw, 900px" style={{ objectFit: "contain" }} />
      </div>
    );
  }
  return (
    <div className={large ? "cert cert--lg" : "cert"}>
      <div className="cert-guilloche" aria-hidden="true" />
      <div className="cert-frame">
        <span className="cert-kind">{cert.kind}</span>
        <span className="cert-small">This is to certify that</span>
        <span className="cert-name">{profile.name}</span>
        <span className="cert-small">has successfully completed</span>
        <span className="cert-title">{cert.title}</span>
        <div className="cert-foot">
          <span className="cert-issuer">{cert.issuer}</span>
          <span className="cert-seal" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <path d="M32 2l5 6 8-2 2 8 8 2-2 8 6 5-6 5 2 8-8 2-2 8-8-2-5 6-5-6-8 2-2-8-8-2 2-8-6-5 6-5-2-8 8-2 2-8 8 2z" />
              <circle cx="32" cy="34" r="13" />
              <path d="M26 34l4 4 8-9" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- page ---------------- */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCert, setOpenCert] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => initEffects(), []);

  useEffect(() => {
    if (openCert === null) return;
    const n = certificates.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenCert(null);
      if (e.key === "ArrowRight") setOpenCert((i) => (i === null ? i : (i + 1) % n));
      if (e.key === "ArrowLeft") setOpenCert((i) => (i === null ? i : (i - 1 + n) % n));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openCert]);

  const sendMessage = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const cert = openCert === null ? null : certificates[openCert];
  const half = Math.ceil(skills.length / 2);
  const rowA = skills.slice(0, half);
  const rowB = skills.slice(half);

  return (
    <>
      {/* preloader */}
      <div id="preloader" className="preloader" aria-hidden="true">
        <div className="preloader-inner">
          <span className="preloader-name">Muhammad Hassan Raza</span>
          <span id="preloader-count" className="preloader-count">000</span>
        </div>
      </div>

      <div id="cursor-dot" className="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" className="cursor-ring" aria-hidden="true" />
      <div id="progress" className="progress" aria-hidden="true" />

      <div className="backdrop" aria-hidden="true">
        <div className="orb orb--1" />
        <div className="orb orb--2" />
        <div className="orb orb--3" />
      </div>
      <div className="grain" aria-hidden="true" />

      <a href="#main" className="skip">Skip to content</a>

      {/* NAV */}
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main">
          <a href="#top" className="brand" onClick={() => setMenuOpen(false)} aria-label="Back to top">
            <span className="brand-mark">MHR</span>
          </a>
          <ul className={menuOpen ? "nav-links is-open" : "nav-links"}>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} data-nav onClick={() => setMenuOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--light btn--sm" href={profile.cv} target="_blank" rel="noopener noreferrer" data-magnetic>
            <Icon name="download" size={16} /> Resume
          </a>
          <button className="menu-btn" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </nav>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="hero">
          <canvas id="field" className="hero-field" aria-hidden="true" />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="hero-grid shell">
            <div className="hero-copy">
              <p className="hero-badge intro intro--1">
                <span className="live-dot" /> Available for new opportunities
              </p>

              <h1 className="hero-name" aria-label={profile.name}>
                <span className="hero-line">
                  <SplitWord text={profile.first} delay={0.1} />
                </span>
                <span className="hero-line">
                  <SplitWord text={profile.last} delay={0.35} />
                </span>
              </h1>

              <p className="hero-role intro intro--2">
                <span className="serif">Data Scientist</span>
                <span className="hero-role-sep" aria-hidden="true" />
                <span className="serif">AI/ML Engineer</span>
              </p>

              <div className="hero-actions intro intro--3">
                <a className="btn btn--primary" href="#projects" data-magnetic>
                  <span>View my work</span>
                  <span className="btn-icon"><Icon name="arrow" size={16} /></span>
                </a>
                <a className="btn btn--glass" href={profile.cv} target="_blank" rel="noopener noreferrer" data-magnetic>
                  <Icon name="download" size={17} /> Download CV
                </a>
              </div>
            </div>

            <div className="hero-portrait intro intro--2">
              <div className="portrait spot" data-tilt>
                <div className="portrait-img">
                  <Image
                    src={profile.photo}
                    alt="Portrait of Muhammad Hassan Raza"
                    fill
                    priority
                    sizes="(max-width: 900px) 70vw, 380px"
                    style={{ objectFit: "cover", objectPosition: "50% 18%" }}
                  />
                </div>
                <div className="portrait-glass">
                  <span className="portrait-label">Currently</span>
                  <span className="portrait-value">OSU Specialist · Mobiserve Pakistan</span>
                  <span className="portrait-sub">PMO – Data Science &amp; AI Initiatives, Zong 5G (CMPak)</span>
                </div>
              </div>
              <div className="orbit-badge" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                  </defs>
                  <text>
                    <textPath href="#circ" textLength="272" lengthAdjust="spacing">DATA SCIENCE • MACHINE LEARNING • GEN AI • </textPath>
                  </text>
                </svg>
                <span className="orbit-core"><Icon name="spark" size={22} /></span>
              </div>
            </div>
          </div>

          <div className="hero-meta shell intro intro--4">
            <div>
              <span className="meta-k">Based in</span>
              <span className="meta-v"><Icon name="pin" size={15} /> {profile.location}</span>
            </div>
            <div>
              <span className="meta-k">Focus</span>
              <span className="meta-v">Machine Learning · Generative AI · Data Pipelines</span>
            </div>
            <div className="meta-social">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-magnetic><Icon name="github" /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-magnetic><Icon name="linkedin" /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email" data-magnetic><Icon name="mail" /></a>
            </div>
            <a href="#about" className="scroll-cue" aria-label="Scroll to About">
              <span className="scroll-cue-line" />
            </a>
          </div>
        </section>

        {/* ABOUT — bento */}
        <section id="about" className="section shell">
          <header className="sec-head" data-reveal>
            <span className="sec-index">About</span>
            <h2 className="sec-title">
              Turning data into <em className="serif">intelligent</em> products
            </h2>
          </header>

          <div className="bento">
            <article className="tile tile--summary glass spot" data-reveal>
              <p className="summary">{profile.summary}</p>
              <div className="summary-foot">
                <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="link-u">
                  Read the full CV <Icon name="arrow" size={15} />
                </a>
              </div>
            </article>

            <article className="tile tile--stat glass spot" data-reveal>
              <span className="stat-num"><span data-count={experience.length}>{experience.length}</span></span>
              <span className="stat-label">Roles in AI &amp; data</span>
            </article>
            <article className="tile tile--stat glass spot" data-reveal>
              <span className="stat-num"><span data-count={projects.length}>{projects.length}</span></span>
              <span className="stat-label">End-to-end AI projects</span>
            </article>
            <article className="tile tile--stat glass spot" data-reveal>
              <span className="stat-num"><span data-count={skills.length}>{skills.length}</span></span>
              <span className="stat-label">Skills &amp; tools</span>
            </article>
            <article className="tile tile--stat glass spot" data-reveal>
              <span className="stat-num"><span data-count={certificates.length}>{certificates.length}</span></span>
              <span className="stat-label">Certifications</span>
            </article>

            <article className="tile tile--edu glass spot" data-reveal>
              <span className="tile-k">Education</span>
              <span className="tile-v">{education[0].degree}</span>
              <span className="tile-s">{education[0].inst} · {education[0].period}</span>
            </article>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="marquee" aria-label="Skills">
          <div className="marquee-row">
            <div className="marquee-track">
              {[...rowA, ...rowA].map((s, i) => (
                <span key={i} className="marquee-item" aria-hidden={i >= rowA.length}>
                  {s}<span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          </div>
          <div className="marquee-row marquee-row--rev">
            <div className="marquee-track">
              {[...rowB, ...rowB].map((s, i) => (
                <span key={i} className="marquee-item marquee-item--outline" aria-hidden={i >= rowB.length}>
                  {s}<span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section shell">
          <header className="sec-head" data-reveal>
            <span className="sec-index">Experience</span>
            <h2 className="sec-title">
              Where I&apos;ve <em className="serif">built</em> and learned
            </h2>
          </header>

          <ol className="timeline">
            {experience.map((x) => (
              <li key={x.title} className={x.current ? "tl tl--now" : "tl"} data-reveal>
                <div className="tl-side">
                  <span className="tl-date">{x.period}</span>
                  {x.current && <span className="chip chip--live"><span className="live-dot" /> Current</span>}
                </div>
                <span className="tl-node" aria-hidden="true" />
                <article className="tl-card glass spot">
                  <h3 className="tl-title">{x.title}</h3>
                  <p className="tl-org">
                    {x.org} <span className="tl-place">· {x.place}</span>
                  </p>
                  <ul className="tl-points">
                    {x.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section shell">
          <header className="sec-head" data-reveal>
            <span className="sec-index">Projects</span>
            <h2 className="sec-title">
              Selected <em className="serif">work</em>
            </h2>
          </header>

          <div className="stack">
            {projects.map((p, i) => (
              <article key={p.title} className="stack-card" style={{ top: `${110 + i * 26}px` }}>
                <div className="stack-inner glass spot">
                  <div className="stack-copy">
                    <span className="stack-count">
                      {String(i + 1).padStart(2, "0")} <span>/ {String(projects.length).padStart(2, "0")}</span>
                    </span>
                    <h3 className="stack-title">{p.title}</h3>
                    <ul className="stack-points">
                      {p.points.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <ul className="chips" aria-label="Built with">
                      {p.stack.map((s) => (
                        <li key={s} className="chip">{s}</li>
                      ))}
                    </ul>
                    <a className="btn btn--glass btn--sm stack-link" href={p.github} target="_blank" rel="noopener noreferrer" data-magnetic>
                      <Icon name="github" size={16} /> View on GitHub
                    </a>
                  </div>
                  <div className={`stack-visual stack-visual--${p.visual}`}>
                    <ProjectVisual kind={p.visual} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section shell">
          <header className="sec-head" data-reveal>
            <span className="sec-index">Skills</span>
            <h2 className="sec-title">
              The <em className="serif">toolkit</em>
            </h2>
          </header>
          <div className="skills">
            {skillGroups.map((g) => (
              <div key={g.group} className="skill-card glass spot" data-reveal>
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.items.map((s) => (
                    <li key={s} className="chip chip--soft">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section shell">
          <header className="sec-head" data-reveal>
            <span className="sec-index">Education</span>
            <h2 className="sec-title">
              Academic <em className="serif">foundation</em>
            </h2>
          </header>
          <div className="edu">
            {education.map((e, i) => (
              <article key={e.degree} className={i === 0 ? "edu-card edu-card--main glass spot" : "edu-card glass spot"} data-reveal>
                <span className="edu-period">{e.period}</span>
                <h3>{e.degree}</h3>
                <p>{e.inst}</p>
                <p className="edu-place"><Icon name="pin" size={14} /> {e.place}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section shell">
          <header className="sec-head" data-reveal>
            <span className="sec-index">Certifications</span>
            <h2 className="sec-title">
              Verified <em className="serif">credentials</em>
            </h2>
            <p className="sec-note">Select a certificate to open it.</p>
          </header>

          <div className={`deck deck--${Math.min(certificates.length, 4)}`} data-reveal>
            {certificates.map((c, i) => (
              <button key={c.title} className={`deck-card deck-card--${i}`} onClick={() => setOpenCert(i)} aria-label={`Open ${c.title} certificate`} data-cursor>
                <span className="deck-rank" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <CertificateArt cert={c} />
              </button>
            ))}
          </div>

          <ul className="cert-list">
            {certificates.map((c, i) => (
              <li key={c.title} data-reveal>
                <button onClick={() => setOpenCert(i)} className="cert-row">
                  <span className="cert-row-title"><span className="cert-rank">{String(i + 1).padStart(2, "0")}</span>{c.title}</span>
                  <span className="cert-row-issuer">{c.issuer}</span>
                  <span className="cert-row-open">View <Icon name="arrow" size={15} /></span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section shell">
          <div className="contact glass spot" data-reveal>
            <div className="contact-copy">
              <span className="sec-index">Contact</span>
              <h2 className="contact-title">
                Let&apos;s build something <em className="serif">intelligent</em> together.
              </h2>
              <ul className="contact-list">
                <li><Icon name="mail" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li><Icon name="phone" /><a href={profile.phoneHref}>{profile.phone}</a></li>
                <li><Icon name="linkedin" /><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><Icon name="github" /><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><Icon name="pin" /><span>{profile.location}</span></li>
              </ul>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <div className="field">
                <input id="f-name" required placeholder=" " value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                <label htmlFor="f-name">Your name</label>
              </div>
              <div className="field">
                <input id="f-email" type="email" required placeholder=" " value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
                <label htmlFor="f-email">Your email</label>
              </div>
              <div className="field">
                <textarea id="f-msg" required rows={4} placeholder=" " value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <label htmlFor="f-msg">Your message</label>
              </div>
              <button className="btn btn--primary btn--block" type="submit" data-magnetic>
                <span>Send message</span>
                <span className="btn-icon"><Icon name="arrow" size={16} /></span>
              </button>
              {sent && <p className="form-note">Your email app has opened with the message ready to send.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
        <div className="footer-mark" aria-hidden="true">Hassan Raza</div>
      </footer>

      {/* CERTIFICATE VIEWER */}
      {cert && openCert !== null && (
        <div className="viewer" role="dialog" aria-modal="true" aria-label={`${cert.title} certificate`} onClick={() => setOpenCert(null)}>
          <div className="viewer-inner" onClick={(e) => e.stopPropagation()}>
            <button className="viewer-close" onClick={() => setOpenCert(null)} aria-label="Close" autoFocus>
              <Icon name="close" />
            </button>
            <CertificateArt cert={cert} large />
            <div className="viewer-bar">
              <div>
                <p className="viewer-title"><span className="cert-rank">{String(openCert + 1).padStart(2, "0")}</span>{cert.title}</p>
                <p className="viewer-issuer">{cert.issuer}</p>
                {(cert.date || cert.credentialId) && (
                  <p className="viewer-meta">
                    {cert.date && <span>Issued {cert.date}</span>}
                    {cert.credentialId && <span>Credential ID {cert.credentialId}</span>}
                  </p>
                )}
              </div>
              <div className="viewer-nav">
                <button className="btn btn--glass btn--sm" onClick={() => setOpenCert((openCert - 1 + certificates.length) % certificates.length)}>Previous</button>
                <button className="btn btn--glass btn--sm" onClick={() => setOpenCert((openCert + 1) % certificates.length)}>Next</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
