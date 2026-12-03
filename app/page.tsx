"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  profile,
  experience,
  projects,
  skills,
  education,
  certificates,
  type Certificate,
} from "./data";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

/* ---------- small icons (inline SVG, no external requests) ---------- */
type IconName = "github" | "linkedin" | "mail" | "phone" | "pin" | "download" | "external" | "close" | "menu";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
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
    case "external":
      return (
        <svg {...p}>
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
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
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
  }
}

/* ---------- decorative network behind the hero card ---------- */
const NODES: [number, number][] = [
  [40, 60], [150, 30], [260, 80], [360, 40], [90, 170], [210, 190],
  [330, 170], [40, 290], [160, 300], [280, 280], [370, 300], [120, 390], [300, 400],
];
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6],
  [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [7, 8], [8, 11], [9, 12], [10, 12], [11, 12], [8, 9],
];

function Network() {
  return (
    <svg className="network" viewBox="0 0 410 440" aria-hidden="true">
      {LINKS.map(([a, b], i) => (
        <line
          key={i}
          x1={NODES[a][0]}
          y1={NODES[a][1]}
          x2={NODES[b][0]}
          y2={NODES[b][1]}
          className={i % 4 === 0 ? "net-link net-link--live" : "net-link"}
          style={{ animationDelay: `${(i % 7) * 0.6}s` }}
        />
      ))}
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} className={i % 3 === 0 ? "net-node net-node--hub" : "net-node"} />
      ))}
    </svg>
  );
}

/* ---------- certificate artwork ---------- */
function CertificateArt({ cert, large = false }: { cert: Certificate; large?: boolean }) {
  if (cert.image) {
    return (
      <div className={large ? "cert-art cert-art--lg cert-art--img" : "cert-art cert-art--img"}>
        <Image src={cert.image} alt={`${cert.title} certificate`} fill sizes="(max-width: 800px) 100vw, 800px" style={{ objectFit: "contain" }} />
      </div>
    );
  }
  return (
    <div className={large ? "cert-art cert-art--lg" : "cert-art"}>
      <div className="cert-frame">
        <span className="cert-kind">{cert.kind}</span>
        <span className="cert-presented">presented to</span>
        <span className="cert-name">{profile.name}</span>
        <span className="cert-for">for successfully completing</span>
        <span className="cert-title">{cert.title}</span>
        <div className="cert-foot">
          <span className="cert-issuer">{cert.issuer}</span>
          <span className="cert-seal" aria-hidden="true">
            <svg viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="27" />
              <circle cx="30" cy="30" r="21" />
              <path d="M22 31l6 6 11-13" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function Home() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCert, setOpenCert] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  // Highlight the nav item for the section in view
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // Close the certificate viewer with Escape, and lock page scroll while it is open
  useEffect(() => {
    if (openCert === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenCert(null);
      if (e.key === "ArrowRight") setOpenCert((i) => (i === null ? i : (i + 1) % certificates.length));
      if (e.key === "ArrowLeft") setOpenCert((i) => (i === null ? i : (i - 1 + certificates.length) % certificates.length));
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
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const cert = openCert === null ? null : certificates[openCert];

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <div className="aurora aurora--a" />
        <div className="aurora aurora--b" />
        <div className="aurora aurora--c" />
        <div className="grain" />
      </div>

      <a href="#main" className="skip">Skip to content</a>

      {/* NAV */}
      <header className="nav-wrap">
        <nav className="nav glass" aria-label="Main">
          <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">HR</span>
            <span className="brand-name">Hassan Raza</span>
          </a>
          <ul className={menuOpen ? "nav-links is-open" : "nav-links"}>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? "is-active" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--small btn--primary nav-cv" href={profile.cv} target="_blank" rel="noopener noreferrer">
            <Icon name="download" size={16} /> CV
          </a>
          <button
            className="menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </nav>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="hero container">
          <div className="hero-copy">
            <p className="status load load--1">
              <span className="status-dot" /> Open to new opportunities
            </p>
            <h1 className="hero-name load load--2">
              Muhammad
              <br />
              Hassan Raza
            </h1>
            <p className="hero-role load load--3">{profile.role}</p>
            <p className="hero-summary load load--4">
              I build AI that people use at work: chatbots on network data, models that predict outages, and the
              dashboards and pipelines around them.
            </p>
            <div className="hero-actions load load--5">
              <a className="btn btn--primary" href={profile.cv} target="_blank" rel="noopener noreferrer">
                <Icon name="download" /> Download CV
              </a>
              <a className="btn btn--ghost" href="#projects">
                See my projects
              </a>
            </div>
            <ul className="hero-links load load--6">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Icon name="github" /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Icon name="linkedin" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Icon name="mail" /> Email
                </a>
              </li>
            </ul>
          </div>

          <div className="hero-visual load load--3">
            <Network />
            <div className="id-card glass glass--strong">
              <div className="id-photo">
                <Image
                  src={profile.photo}
                  alt="Portrait of Muhammad Hassan Raza"
                  fill
                  priority
                  sizes="(max-width: 900px) 80vw, 360px"
                  style={{ objectFit: "cover", objectPosition: "50% 22%" }}
                />
              </div>
              <div className="id-body">
                <p className="id-label">Currently</p>
                <p className="id-value">OSU Specialist, Mobiserve Pakistan</p>
                <p className="id-sub">Data Science &amp; AI initiatives for the Zong 5G (CMPak) PMO</p>
                <p className="id-loc">
                  <Icon name="pin" size={15} /> {profile.location}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section container">
          <div className="about glass">
            <h2 className="section-title">About me</h2>
            <div className="about-body">
              <p className="about-lead">{profile.summary}</p>
              {profile.about.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
            <dl className="facts">
              <div>
                <dt>Degree</dt>
                <dd>BS Data Science, KFUEIT (2026)</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>ML, Generative AI, data pipelines</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section container">
          <h2 className="section-title">Experience</h2>
          <ol className="timeline">
            {experience.map((x) => (
              <li key={x.title} className={x.current ? "tl-item tl-item--now" : "tl-item"}>
                <div className="tl-when">
                  <span>{x.period}</span>
                  {x.current && <span className="pill pill--live">Current role</span>}
                </div>
                <article className="tl-card glass">
                  <h3>{x.title}</h3>
                  <p className="tl-org">
                    {x.org}, {x.place}
                  </p>
                  <ul>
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
        <section id="projects" className="section container">
          <h2 className="section-title">Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.title} className="project glass">
                <p className="project-kind">{p.kind}</p>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <ul className="project-points">
                  {p.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Built with">
                  {p.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                <a className="project-link" href={p.github} target="_blank" rel="noopener noreferrer">
                  <Icon name="github" size={16} /> View code on GitHub
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS + EDUCATION */}
        <section id="skills" className="section container split">
          <div>
            <h2 className="section-title">Skills</h2>
            <div className="skills glass">
              {skills.map((g) => (
                <div key={g.group} className="skill-row">
                  <h3>{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((s) => (
                      <li key={s} className="chip chip--soft">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div id="education">
            <h2 className="section-title">Education</h2>
            <ol className="edu glass">
              {education.map((e) => (
                <li key={e.degree}>
                  <span className="edu-when">{e.period}</span>
                  <h3>{e.degree}</h3>
                  <p>
                    {e.inst}, {e.place}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section container">
          <h2 className="section-title">Certificates</h2>
          <p className="section-note">Select a certificate to view it larger.</p>
          <div className="certs">
            {certificates.map((c, i) => (
              <button key={c.title} className="cert-card" onClick={() => setOpenCert(i)} aria-label={`View ${c.title} certificate`}>
                <CertificateArt cert={c} />
                <span className="cert-meta">
                  <span className="cert-meta-title">{c.title}</span>
                  <span className="cert-meta-issuer">{c.issuer}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section container">
          <div className="contact glass">
            <div className="contact-info">
              <h2 className="section-title">Let&apos;s work together</h2>
              <p>
                Hiring for a data science or AI role, or want to talk about a project? Send a message and I&apos;ll
                reply by email.
              </p>
              <ul className="contact-list">
                <li>
                  <Icon name="mail" />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <Icon name="phone" />
                  <a href={profile.phoneHref}>{profile.phone}</a>
                </li>
                <li>
                  <Icon name="linkedin" />
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn profile
                  </a>
                </li>
                <li>
                  <Icon name="pin" />
                  <span>{profile.location}</span>
                </li>
              </ul>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <label>
                Your name
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
              </label>
              <label>
                Your email
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
              </label>
              <label>
                Message
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              <button className="btn btn--primary" type="submit">
                <Icon name="mail" /> Send message
              </button>
              {sent && <p className="form-note">Your email app opened with the message ready to send.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <p>© {new Date().getFullYear()} Muhammad Hassan Raza</p>
        <ul>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Icon name="github" />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" />
            </a>
          </li>
        </ul>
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
                <p className="viewer-title">{cert.title}</p>
                <p className="viewer-issuer">{cert.issuer}</p>
              </div>
              <div className="viewer-nav">
                <button
                  className="btn btn--small btn--ghost"
                  onClick={() => setOpenCert((openCert - 1 + certificates.length) % certificates.length)}
                >
                  Previous
                </button>
                <button className="btn btn--small btn--ghost" onClick={() => setOpenCert((openCert + 1) % certificates.length)}>
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
