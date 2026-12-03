// Client-side interaction layer. Works on plain DOM via data attributes so the
// markup stays server-renderable. Returns a cleanup function.

export function initEffects(): () => void {
  const cleanups: Array<() => void> = [];
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    window.addEventListener(t, fn as EventListener, opts);
    cleanups.push(() => window.removeEventListener(t, fn as EventListener));
  };

  /* ---------- preloader ---------- */
  const pre = document.getElementById("preloader");
  const count = document.getElementById("preloader-count");
  if (pre && count) {
    const start = performance.now();
    const dur = reduce ? 200 : 1500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      count.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        root.classList.add("is-loaded");
        setTimeout(() => { pre.style.visibility = "hidden"; }, 1200);
      }
    };
    raf = requestAnimationFrame(tick);
    cleanups.push(() => cancelAnimationFrame(raf));
  } else {
    root.classList.add("is-loaded");
  }

  /* ---------- neural field canvas (hero) ---------- */
  const canvas = document.getElementById("field") as HTMLCanvasElement | null;
  if (canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      type P = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean };
      let pts: P[] = [];
      let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
      const mouse = { x: -9999, y: -9999 };

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = rect.width; h = rect.height;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round(Math.min(130, Math.max(45, (w * h) / 11000)));
        pts = Array.from({ length: n }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.4 + 0.6,
          hub: Math.random() < 0.08,
        }));
      };

      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        const LINK = 140;
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i];
          if (!reduce) {
            // gentle attraction to the cursor
            const dxm = mouse.x - a.x, dym = mouse.y - a.y;
            const dm = Math.hypot(dxm, dym);
            if (dm < 220 && dm > 1) {
              a.vx += (dxm / dm) * 0.012;
              a.vy += (dym / dm) * 0.012;
            }
            a.vx *= 0.985; a.vy *= 0.985;
            a.vx += (Math.random() - 0.5) * 0.01;
            a.vy += (Math.random() - 0.5) * 0.01;
            a.x += a.vx; a.y += a.vy;
            if (a.x < -20) a.x = w + 20; if (a.x > w + 20) a.x = -20;
            if (a.y < -20) a.y = h + 20; if (a.y > h + 20) a.y = -20;
          }
          for (let j = i + 1; j < pts.length; j++) {
            const b = pts[j];
            const dx = a.x - b.x, dy = a.y - b.y;
            const d = dx * dx + dy * dy;
            if (d < LINK * LINK) {
              const o = 1 - Math.sqrt(d) / LINK;
              const near = Math.hypot(mouse.x - (a.x + b.x) / 2, mouse.y - (a.y + b.y) / 2) < 180;
              ctx.strokeStyle = near ? `rgba(110, 231, 255, ${o * 0.7})` : `rgba(140, 150, 255, ${o * 0.22})`;
              ctx.lineWidth = near ? 1 : 0.7;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
        }
        for (const p of pts) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.hub ? p.r + 1.6 : p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.hub ? "rgba(110, 231, 255, 0.95)" : "rgba(200, 205, 255, 0.55)";
          if (p.hub) { ctx.shadowColor = "rgba(110,231,255,0.9)"; ctx.shadowBlur = 12; }
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      };

      const loop = () => {
        if (visible) draw();
        raf = requestAnimationFrame(loop);
      };

      resize();
      if (reduce) draw(); else raf = requestAnimationFrame(loop);
      on("resize", () => { resize(); if (reduce) draw(); });
      on("pointermove", (e) => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      }, { passive: true });
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
      io.observe(canvas);
      cleanups.push(() => { cancelAnimationFrame(raf); io.disconnect(); });
    }
  }

  /* ---------- custom cursor ---------- */
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (dot && ring && finePointer && !reduce) {
    root.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    on("pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const t = e.target as Element | null;
      ring.classList.toggle("is-hover", !!t?.closest("a, button, [data-cursor]"));
    }, { passive: true });
    const follow = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(follow);
    };
    raf = requestAnimationFrame(follow);
    cleanups.push(() => { cancelAnimationFrame(raf); root.classList.remove("has-cursor"); });
  }

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${mx * 0.25}px, ${my * 0.35}px)`;
      };
      const leave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
    });
  }

  /* ---------- spotlight + tilt on glass cards ---------- */
  document.querySelectorAll<HTMLElement>(".spot").forEach((el) => {
    const tilt = el.hasAttribute("data-tilt") && finePointer && !reduce;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      if (tilt) el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 8}deg)`;
    };
    const leave = () => { if (tilt) el.style.transform = ""; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
  });

  /* ---------- reveal on scroll ---------- */
  const revealIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
    }),
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revealIO.observe(el));
  cleanups.push(() => revealIO.disconnect());

  /* ---------- count-up numbers ---------- */
  const countIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target as HTMLElement;
    countIO.unobserve(el);
    const to = Number(el.dataset.count || 0);
    const s = performance.now(), d = reduce ? 1 : 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - s) / d);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));
  cleanups.push(() => countIO.disconnect());

  /* ---------- scroll: progress bar, nav state, timeline fill, active link ---------- */
  const bar = document.getElementById("progress");
  const timeline = document.querySelector<HTMLElement>(".timeline");
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
  const sections = links
    .map((a) => document.getElementById(a.getAttribute("href")!.slice(1)))
    .filter((s): s is HTMLElement => !!s);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      root.classList.toggle("is-scrolled", scrollY > 40);
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
        timeline.style.setProperty("--progress", String(p));
      }
      let current = "";
      for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`));
    });
  };
  on("scroll", onScroll, { passive: true });
  onScroll();

  return () => cleanups.forEach((fn) => fn());
}
