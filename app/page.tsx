"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

// =========================================================
// 1. ADVANCED GEOMETRIC PARALLAX BACKGROUND
// =========================================================
const GeometricParallaxBackground = ({ isDark }: { isDark: boolean }) => {
  const shapes = ['sphere', 'cube', 'ring'];
  const colors = [
    { border: 'border-purple-500/40', shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]', bg: 'bg-purple-500/5' },
    { border: 'border-pink-500/40', shadow: 'shadow-[0_0_20px_rgba(236,72,153,0.3)]', bg: 'bg-pink-500/5' },
    { border: 'border-cyan-500/40', shadow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]', bg: 'bg-cyan-500/5' }
  ];

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#020617]">
      {/* Light Trails (Data Flows) */}
      <motion.div 
        animate={{ x: ['-100vw', '100vw'] }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-0 w-[40vw] h-[2px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent blur-sm"
      />
      <motion.div 
        animate={{ y: ['-100vh', '100vh'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: 5 }}
        className="absolute top-0 right-1/3 w-[2px] h-[40vh] bg-gradient-to-b from-transparent via-pink-500/30 to-transparent blur-sm"
      />

      {/* Geometric Floating Elements */}
      {[...Array(25)].map((_, i) => {
        const shapeType = shapes[i % 3];
        const colorConfig = colors[i % 3];
        
        // Depth Logic (Parallax Layers)
        const layer = i % 3; // 0: back, 1: mid, 2: front
        const size = layer === 2 ? Math.random() * 60 + 80 : layer === 1 ? Math.random() * 40 + 40 : Math.random() * 20 + 20;
        const blurClass = layer === 2 ? 'blur-[4px]' : layer === 0 ? 'blur-[1px]' : '';
        const duration = layer === 2 ? Math.random() * 20 + 20 : layer === 1 ? Math.random() * 30 + 30 : Math.random() * 40 + 50;

        let shapeClasses = `absolute backdrop-blur-md ${colorConfig.border} ${colorConfig.shadow} ${colorConfig.bg} ${blurClass}`;
        
        if (shapeType === 'sphere') shapeClasses += ' rounded-full';
        else if (shapeType === 'cube') shapeClasses += ' rounded-2xl';
        else if (shapeType === 'ring') shapeClasses += ' rounded-full border-[4px] bg-transparent';

        return (
          <motion.div
            key={i}
            className={shapeClasses}
            style={{ width: `${size}px`, height: `${size}px` }}
            initial={{ 
              opacity: 0, 
              x: `${Math.random() * 100}vw`, 
              y: `${Math.random() * 100}vh`,
              rotate: Math.random() * 360
            }}
            animate={{
              y: ["0%", "100%", "0%"],
              x: ["0%", `${Math.random() * 40 - 20}%`, "0%"],
              rotate: [0, 180, 360],
              opacity: [0, layer === 2 ? 0.6 : 0.3, 0],
            }}
            transition={{ duration: duration, repeat: Infinity, ease: "linear" }}
          />
        );
      })}
    </div>
  );
};

// =========================================================
// 2. MOUSE CLICK PARTICLES
// =========================================================
const ClickParticles = ({ clickEvents }: { clickEvents: { id: number; x: number; y: number }[] }) => (
  <AnimatePresence>
    {clickEvents.map((click) => (
      <motion.div key={click.id} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} exit={{ opacity: 0 }} transition={{ duration: 3 }} className="absolute z-1 pointer-events-none" style={{ left: click.x, top: click.y }}>
        <div className="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]"></div>
        {[...Array(4)].map((_, idx) => (
          <motion.div key={idx} animate={{ x: [0, (idx % 2 === 0 ? 1 : -1) * (idx > 1 ? 50 : 25)], y: [0, (idx > 1 ? 50 : 25)], scale: [0.5, 1, 0.8] }} transition={{ duration: 1, ease: "easeOut" }} className="absolute origin-center flex items-center justify-center">
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.1, duration: 0.8 }} className="absolute left-0 top-1/2 h-[1px] bg-pink-500/60 origin-left" style={{ width: idx > 1 ? '50px' : '25px', transform: `rotate(${(idx % 2 === 0 ? -1 : 1) * (idx > 1 ? 30 : 60)}deg)` }} />
            <motion.div animate={{ x: idx > 1 ? '50px' : '25px', rotate: (idx % 2 === 0 ? -1 : 1) * (idx > 1 ? 30 : 60) }} className="relative">
              <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
              <motion.div animate={{ scale: [1.3, 1, 1.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute -top-1 -right-1 w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    ))}
  </AnimatePresence>
);

// =========================================================
// MAIN PORTFOLIO COMPONENT
// =========================================================
export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isDark, setIsDark] = useState(true);
  const [showResume, setShowResume] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0); 
  const [mounted, setMounted] = useState(false);
  const [clickEvents, setClickEvents] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => { setMounted(true); }, []);

  const handleGlobalClick = (e: React.MouseEvent) => {
    const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
    setClickEvents((prev) => [...prev, newClick]);
    setTimeout(() => { setClickEvents((prev) => prev.filter(click => click.id !== newClick.id)); }, 4000); 
  };

  const roles = ["Data Science Graduate", "AI/ML Engineer", "GenAI Developer", "Django Developer"];
  const [currentRole, setCurrentRole] = useState("");
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];
      setCurrentRole(isDeleting ? fullText.substring(0, currentRole.length - 1) : fullText.substring(0, currentRole.length + 1));
      setTypingSpeed(isDeleting ? 50 : 100);
      if (!isDeleting && currentRole === fullText) { setTimeout(() => setIsDeleting(true), 1500); } 
      else if (isDeleting && currentRole === "") { setIsDeleting(false); setLoopNum(loopNum + 1); }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentRole, isDeleting, loopNum, typingSpeed]);

  const sendContact = async (e: any) => {
    e.preventDefault();
    try {
      await fetch("http://127.0.0.1:8000/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
      alert("Message Sent Successfully!");
    } catch (error) { alert("Backend is offline. Could not send message."); }
  };

  const skillCategories = [
    {
      title: "AI & Data Science",
      skills: [
        { name: "Machine Learning", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
        { name: "Deep Learning", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
        { name: "Data Analysis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
        { name: "NLP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" }, 
        { name: "GenAI", icon: "https://raw.githubusercontent.com/gilbarbara/logos/e2ac97ff640576a88b50937a5089e17b88934440/logos/artificial-intelligence.svg" },
        { name: "AI/ML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
        { name: "EDA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
        { name: "Web Scraping", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" }
      ],
      border: "border-purple-500/30"
    },
    {
      title: "Languages & Web",
      skills: [
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
        { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
        { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
        { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }
      ],
      border: "border-pink-500/30"
    },
    {
      title: "Data Engineering",
      skills: [
        { name: "Data Eng.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "ETL Pipelines", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg" },
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
        { name: "SQLite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" }
      ],
      border: "border-cyan-500/30"
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
        { name: "Git & GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" }
      ],
      border: "border-blue-500/30"
    }
  ];

  const projects = [
    { title: "InsightDataMiner", desc: "Intelligent No-Code Data Science Platform. Automates EDA and trains ML models.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", tags: ["Django", "AutoML", "EDA"], github: "https://github.com/MuhammadHassanRaza63/InsightDataMiner.git" },
    { title: "Job Market ETL Pipeline", desc: "Automated data engineering pipeline for warehousing tech job market statistics.", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop", tags: ["Python", "PostgreSQL", "ETL"], github: "https://github.com/MuhammadHassanRaza63/Automated-Tech-Job-Market-ETL-Pipeline.git" },
    { title: "LegalMind AI", desc: "Generative AI assistant powered by Vector Embeddings for Pakistani Law queries.", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop", tags: ["GenAI", "RAG", "LLMs"], github: "https://github.com/MuhammadHassanRaza63/LegalMind_AI.git" },
    { title: "Karachi House Price", desc: "A predictive analytics tool that estimates real estate prices using Machine Learning.", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop", tags: ["Scikit-Learn", "FastAPI"], github: "https://github.com/MuhammadHassanRaza63/Karachi-House-Price-Estimator.git" },
    { title: "Cotton Disease Detection", desc: "Django-based web application for detecting cotton diseases using AI.", image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=800&auto=format&fit=crop", tags: ["Django", "Deep Learning"], github: "https://github.com/MuhammadHassanRaza63/Cotton-Disease-Detection-and-Treatment-Recommendation-System.git" }
  ];

  const education = [
    { degree: "BS Data Science", inst: "Khawaja Fareed University (KFUEIT)", year: "2022 - 2026" },
    { degree: "Intermediate (ICS)", inst: "Aspire Group of Colleges", year: "2020 - 2022" },
    { degree: "Matriculation (CS)", inst: "Alpine School", year: "2018 - 2020" }
  ];

  const certificates = [
    { title: "Top Performer of the Tenure (2024-25)", issuer: "Event Management, KEPSES Society KFUEIT" },
    { title: "Generative AI App Developer (Top Performer)", issuer: "UETIANS Lahore Endowment Foundation & NCEAC-HEC" },
    { title: "Basics of Python", issuer: "Cambridge International (CIQ) & UniAthena" },
    { title: "Basics of Data Science", issuer: "Cambridge International (CIQ) & UniAthena" }
  ];

  const bgClass = isDark ? "bg-[#020617] text-white" : "bg-[#F3F4F6] text-slate-900";
  const navClass = isDark ? "bg-[#020617]/70 border-white/5" : "bg-white/80 border-slate-200 shadow-sm";
  const cardClass = isDark ? "bg-[#0f172a]/40 border-white/10" : "bg-white border-slate-200 shadow-xl";
  const textMuted = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <main className={`min-h-screen font-sans overflow-x-hidden selection:bg-cyan-500/30 transition-colors duration-500 relative ${bgClass}`} onClick={handleGlobalClick}>
      
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b px-6 py-4 flex justify-between items-center transition-all ${navClass}`}>
        <div className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
          MHR.
        </div>
        <div className={`hidden md:flex gap-8 text-sm font-bold ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          <a href="#home" className="hover:text-pink-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-purple-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-pink-400 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-cyan-400 transition-colors">Journey</a>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsDark(!isDark)} className="p-2 rounded-full border border-slate-500/30 hover:bg-slate-500/10 transition-all text-xl">
            {isDark ? "☀️" : "🌙"}
          </button>
          <a href="#contact" className="hidden md:block px-6 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white rounded-full text-sm font-black shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all">
            Contact Me
          </a>
        </div>
      </nav>

      {/* BACKGROUND (Parallax Geometry + Mouse Particles + Constant Speed White Balls) */}
      {mounted && isDark && (
        <>
          <GeometricParallaxBackground isDark={isDark} />
          <ClickParticles clickEvents={clickEvents} />

          {/* ROTATING WHITE BALLS - SLOW AND CONSTANT SPEED */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
            {[...Array(25)].map((_, i) => {
              const radius = Math.random() * 40 + 10; 
              // Making speed constant: Duration is directly proportional to radius.
              // Bigger radius = more time taken to complete 360 degrees. 
              const constantSpeedDuration = radius * 4; // Constant very slow speed
              const reverse = i % 2 === 0 ? 1 : -1; 
              const size = Math.random() * 4 + 2; 

              return (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 rounded-full"
                  style={{
                    width: `${radius * 2}vw`,
                    height: `${radius * 2}vw`,
                    marginTop: `-${radius}vw`,
                    marginLeft: `-${radius}vw`,
                  }}
                  animate={{ rotate: 360 * reverse }}
                  transition={{ duration: constantSpeedDuration, repeat: Infinity, ease: "linear" }}
                >
                  <div
                    className="absolute rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      top: '0%', 
                      left: '50%',
                      transform: 'translateX(-50%)',
                      opacity: Math.random() * 0.4 + 0.2
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </>
      )}

      {/* HERO SECTION */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-20 relative z-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="text-center md:text-left flex-1">
            <div className={`inline-block px-5 py-2 rounded-full border text-sm font-bold mb-8 backdrop-blur-md ${isDark ? 'border-purple-500/30 bg-purple-500/10 text-purple-300' : 'border-purple-500 bg-purple-100 text-purple-700'}`}>
              Available for New Opportunities
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">Muhammad Hassan Raza</span>
            </h1>
            <h2 className={`text-2xl md:text-3xl font-bold h-10 ${textMuted}`}>
              {currentRole}
              <span className="inline-block w-[3px] h-[28px] bg-pink-500 ml-1 animate-pulse"></span>
            </h2>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-12">
              <a href="#projects" className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-black shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all hover:scale-105">
                View Projects
              </a>
              <button onClick={() => setShowResume(!showResume)} className={`px-8 py-3.5 border rounded-full font-bold transition-all hover:scale-105 ${isDark ? 'border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10' : 'border-slate-300 hover:bg-slate-200'}`}>
                {showResume ? "Hide Resume" : "View Resume"}
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="relative">
            {isDark && mounted && <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/30 to-cyan-500/30 blur-[60px] rounded-full"></div>}
            <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/20 shadow-[0_0_30px_rgba(168,85,247,0.4)] overflow-hidden backdrop-blur-xl transition-all ${isDark ? 'bg-white/5' : 'border-white'}`}>
              <Image src="https://github.com/MuhammadHassanRaza63.png" alt="Profile" fill className="object-cover" unoptimized />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-6xl mx-auto py-16 relative z-10 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`p-10 md:p-14 rounded-[3rem] border backdrop-blur-2xl transition-colors shadow-2xl ${cardClass}`}>
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-4xl font-black tracking-tight"><span className="text-cyan-400">About</span> Me</h2>
              <p className={`text-lg leading-relaxed font-medium ${textMuted}`}>
                I am an AI/ML Engineer and Data Science graduate with hands-on experience in Machine Learning, Deep Learning, Generative AI, and Django development. I specialize in building AI-powered web applications, predictive models, and intelligent data solutions using Python and modern AI frameworks.
              </p>
              <p className={`text-lg leading-relaxed font-medium ${textMuted}`}>
                As a Certified Generative AI Application Developer, I possess strong problem-solving, analytical, and leadership abilities. I am deeply passionate about creating scalable and impactful AI-driven products that solve real-world problems.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                {["AI Research", "Problem Solving", "Logical Puzzles", "Technology Exploration", "Coding"].map(interest => (
                  <span key={interest} className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-full text-sm font-bold shadow-sm">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="hidden lg:flex flex-1 justify-center relative">
               <div className="w-72 h-72 relative">
                  <div className="absolute inset-0 bg-cyan-500/20 blur-[60px] rounded-full animate-pulse"></div>
                  <div className="w-full h-full rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)] rotate-12 hover:rotate-0 transition-transform duration-700">
                     <div className="text-center">
                       <div className="text-6xl mb-4">🚀</div>
                       <div className="font-mono text-cyan-400 font-bold tracking-widest text-sm">INNOVATE</div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* RESUME VIEWER */}
      <AnimatePresence>
        {showResume && (
          <motion.section initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="max-w-5xl mx-auto px-4 mb-24 relative z-10 overflow-hidden">
            <div className={`p-4 rounded-3xl backdrop-blur-2xl ${cardClass}`}>
              <div className="flex justify-between items-center mb-4 px-4">
                <h3 className="font-bold text-xl">My Curriculum Vitae</h3>
                <a href="/cv.jpg" download="Muhammad_Hassan_Raza_CV.jpg" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-4 py-2 rounded-lg hover:opacity-80 transition-opacity shadow-lg">
                  Download CV
                </a>
              </div>
              <div className={`w-full max-h-[700px] overflow-y-auto rounded-xl border ${isDark ? 'border-white/10 bg-white/5' : 'border-slate-300 bg-slate-100'} p-2 custom-scrollbar`}>
                 <Image src="/cv.jpg" alt="Muhammad Hassan Raza CV" width={1200} height={1600} style={{ width: '100%', height: 'auto' }} className="rounded-lg shadow-lg" unoptimized />
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* SKILLS SECTION */}
      <section id="skills" className="max-w-7xl mx-auto py-16 relative z-10 px-4">
        <h2 className="text-4xl font-black text-center mb-16 tracking-tight">Technical Arsenal</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className={`p-8 rounded-[2rem] transition-colors border backdrop-blur-2xl ${cardClass} ${cat.border} hover:bg-white/5`}>
              <h3 className="font-extrabold text-xl mb-6">{cat.title}</h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className={`flex items-center gap-2 rounded-full px-4 py-2 shadow-sm transition-all border ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}>
                    <div className="w-5 h-5 flex items-center justify-center relative">
                      <Image src={skill.icon} alt={skill.name} width={20} height={20} className="object-contain" unoptimized />
                    </div>
                    <span className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3D COVERFLOW PROJECTS */}
      <section id="projects" className="max-w-7xl mx-auto py-24 relative z-10 px-4 overflow-hidden">
        <h2 className="text-4xl font-black text-center mb-4 tracking-tight">System Architecture</h2>
        <p className={`text-center mb-16 ${textMuted}`}>Click on side cards to bring them to the center.</p>
        
        <div className="relative h-[450px] w-full flex justify-center items-center perspective-[1200px]">
          {projects.map((proj, idx) => {
            let offset = idx - projectIndex;
            if (offset < -2) offset += projects.length;
            if (offset > 2) offset -= projects.length;

            const isCenter = offset === 0;
            const isHidden = Math.abs(offset) > 1;

            return (
              <motion.div
                key={idx}
                onClick={() => setProjectIndex(idx)}
                animate={{ x: offset * 320, scale: isCenter ? 1 : 0.8, rotateY: offset * -25, zIndex: 10 - Math.abs(offset), opacity: isHidden ? 0 : (isCenter ? 1 : 0.4) }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`absolute w-[320px] md:w-[400px] h-[400px] rounded-[2rem] overflow-hidden flex flex-col border backdrop-blur-2xl transition-colors ${cardClass} ${isCenter ? 'cursor-default shadow-[0_0_30px_rgba(236,72,153,0.2)] border-pink-500/50' : 'cursor-pointer hover:border-purple-500/40'}`}
                style={{ pointerEvents: isHidden ? 'none' : 'auto' }}
              >
                <div className="relative h-48 w-full border-b border-white/10">
                  <Image src={proj.image} alt={proj.title} fill className="object-cover" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-90"></div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow bg-white/5">
                  <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{proj.title}</h3>
                  <p className={`text-xs mb-4 line-clamp-2 ${textMuted}`}>{proj.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {proj.tags.map(tag => (
                      <span key={tag} className="bg-purple-500/10 text-purple-300 px-2 py-1 rounded text-[10px] font-mono border border-purple-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isCenter && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <a href={proj.github} target="_blank" className="text-cyan-400 hover:text-pink-400 text-sm font-bold flex items-center justify-between transition-colors">
                        View Source Code <span>→</span>
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="flex justify-center gap-3 mt-8">
          {projects.map((_, idx) => (
            <button key={idx} onClick={() => setProjectIndex(idx)} className={`w-3 h-3 rounded-full transition-all ${projectIndex === idx ? 'bg-pink-500 shadow-[0_0_10px_#ec4899] scale-125' : 'bg-slate-500/50'}`} />
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="max-w-4xl mx-auto py-16 relative z-10 px-4">
        <h2 className="text-4xl font-black text-center mb-16 tracking-tight">Professional Journey</h2>
        <div className="space-y-8 border-l-2 border-purple-500/30 ml-4 relative">
          <div className="relative pl-8">
            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]"></div>
            <div className={`border p-6 rounded-2xl backdrop-blur-2xl transition-colors ${cardClass} hover:border-cyan-500/30`}>
              <h3 className="text-xl font-bold">Machine Learning Intern</h3>
              <p className="text-cyan-400 font-bold text-sm mb-3">Evosoft | Remote</p>
              <p className={`text-sm leading-relaxed ${textMuted}`}>Developed Python-based ML models, EDA, and deep learning pipelines using Scikit-Learn, TensorFlow, and PyTorch.</p>
            </div>
          </div>
          <div className="relative pl-8">
            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.8)]"></div>
            <div className={`border p-6 rounded-2xl backdrop-blur-2xl transition-colors ${cardClass} hover:border-pink-500/30`}>
              <h3 className="text-xl font-bold">GenAI Developer Trainee</h3>
              <p className="text-pink-400 font-bold text-sm mb-3">Pak Angels & UETIANS Lahore</p>
              <p className={`text-sm leading-relaxed ${textMuted}`}>Hands-on RAG architectures, prompt engineering, and modern LLM application implementations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & CERTIFICATIONS */}
      <section id="certifications" className="max-w-7xl mx-auto py-16 relative z-10 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-black mb-10 flex items-center gap-3"><span className="text-cyan-400">🎓</span> Education</h2>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className={`border p-6 rounded-2xl backdrop-blur-2xl transition-colors ${cardClass} hover:border-cyan-500/30`}>
                  <h3 className="text-lg font-bold">{edu.degree}</h3>
                  <p className={`text-sm font-semibold mt-1 ${textMuted}`}>{edu.inst}</p>
                  <p className="text-xs font-bold mt-3 bg-cyan-500/10 text-cyan-400 inline-block px-3 py-1 rounded-full">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-black mb-10 flex items-center gap-3"><span className="text-pink-500">🏆</span> Certifications & Awards</h2>
            <div className="space-y-6">
              {certificates.map((cert, idx) => (
                <div key={idx} className={`border p-6 rounded-2xl backdrop-blur-2xl transition-colors ${cardClass} hover:border-pink-500/30`}>
                  <h3 className="text-lg font-bold">{cert.title}</h3>
                  <p className={`text-sm font-semibold mt-2 ${textMuted}`}>{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" className="max-w-2xl mx-auto py-20 relative z-10 px-4">
        <motion.form whileHover={{ scale: 1.01 }} onSubmit={sendContact} className={`p-8 md:p-12 rounded-[2.5rem] border backdrop-blur-3xl shadow-2xl space-y-6 hover:shadow-purple-900/30 transition-shadow ${cardClass}`}>
          <h2 className="text-4xl font-black text-center mb-4 tracking-tight">Let's Connect</h2>
          <p className={`text-center mb-8 font-semibold ${textMuted}`}>Ready to build something amazing? Send me a message.</p>
          <input type="text" onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full border p-4 rounded-xl outline-none focus:border-purple-500 ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-300 text-black'}`} placeholder="Your Name" required />
          <input type="email" onChange={e => setFormData({...formData, email: e.target.value})} className={`w-full border p-4 rounded-xl outline-none focus:border-purple-500 ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-300 text-black'}`} placeholder="Your Email" required />
          <textarea onChange={e => setFormData({...formData, message: e.target.value})} className={`w-full border p-4 rounded-xl h-36 outline-none focus:border-purple-500 ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-300 text-black'}`} placeholder="Your Message" required></textarea>
          <button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 py-4 rounded-xl font-black text-white text-lg transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)]">
            Send Message
          </button>
        </motion.form>
      </section>

      {/* FOOTER */}
      <footer className={`relative z-10 text-center py-12 border-t mt-10 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
        <div className="flex justify-center gap-6 mb-6">
           <a href="https://github.com/MuhammadHassanRaza63" target="_blank" className="opacity-70 hover:opacity-100 transition-opacity">
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" width={30} height={30} className={isDark ? "filter invert" : ""} unoptimized />
           </a>
           <a href="https://www.linkedin.com/in/muhammad-hassan-raza-832aa5411" target="_blank" className="opacity-70 hover:opacity-100 transition-opacity">
              <Image src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-plain.svg" alt="LinkedIn" width={30} height={30} className={isDark ? "filter invert" : ""} unoptimized />
           </a>
           <a href="https://www.kaggle.com/muhammadhassanshah" target="_blank" className="font-black text-xl opacity-70 hover:opacity-100 transition-opacity tracking-tighter pt-1 text-purple-400">Kaggle</a>
        </div>
        <p className={`text-sm font-bold ${textMuted}`}>
          © {new Date().getFullYear()} Muhammad Hassan Raza. Designed & Built for the Future.
        </p>
      </footer>
      
    </main>
  );
}