"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const stack = [
  { label: "Python (expert)", level: 94 },
  { label: "OpenAI API / LangChain", level: 88 },
  { label: "Playwright / Selenium", level: 90 },
  { label: "Pandas / NumPy", level: 85 },
  { label: "Zapier / Make", level: 82 },
  { label: "FastAPI", level: 80 },
  { label: "Vector DBs (Chroma, Pinecone)", level: 75 },
  { label: "Prompt engineering", level: 88 },
];

const missions = [
  {
    client: "Relay Commerce",
    sector: "E-commerce B2B · Amsterdam",
    period: "Jan. 2026 — Mar. 2026",
    tags: ["LangChain", "GPT-4", "FastAPI", "RAG"],
    bullets: [
      "Agent LangChain de réponse email support : classification d'intention + réponse brouillon GPT-4, 72% des tickets traités sans intervention humaine.",
      "RAG sur 1 200 fiches produits (Chroma + embeddings text-embedding-3-small) pour réponses contextualisées.",
      "Dashboard FastAPI + métriques temps de réponse / taux d'escalade.",
    ],
  },
  {
    client: "ImmoVeille",
    sector: "PropTech · Paris",
    period: "Oct. 2025 — Déc. 2025",
    tags: ["Playwright", "Pandas", "scikit-learn", "Telegram"],
    bullets: [
      "Scraper Playwright distribué sur 14 portails immobiliers (anti-bot + proxies rotatifs) — 85 000 annonces/jour.",
      "Pipeline Pandas de déduplication géo-sémantique (adresse + embeddings), précision 97%.",
      "Scoring ML (scikit-learn) : estimation de sous-évaluation de prix, alertes Telegram temps réel.",
    ],
  },
  {
    client: "Juriflow",
    sector: "LegalTech · Lyon",
    period: "Juil. 2025 — Sep. 2025",
    tags: ["Claude", "Make", "Streamlit", "pdfplumber"],
    bullets: [
      "Automatisation analyse contrats PDF : extraction via pdfplumber + summarization Claude + détection de clauses à risque.",
      "Workflow Make : Gmail → parsing → GPT-4 classification → Notion + Slack (gain : 22 h/semaine équipe juridique).",
      "Interface Streamlit pour validation humaine avant signature.",
    ],
  },
  {
    client: "Studio Kallisto",
    sector: "Production audiovisuelle · Montréal",
    period: "Avr. 2025 — Juin 2025",
    tags: ["Whisper", "GPT-4", "n8n", "Python"],
    bullets: [
      "Pipeline de transcription + résumé automatique (Whisper + GPT-4) pour 300 h de rushs vidéo.",
      "Scripts Python de renommage et classement intelligent des fichiers (prompt-based).",
      "Agent n8n : génération de posts LinkedIn + Instagram à partir d'un seul brief.",
    ],
  },
];

const tools = [
  "OpenAI", "LangChain", "Playwright", "Pandas",
  "FastAPI", "Zapier", "Make", "n8n", "Chroma", "Pinecone",
];

function SkillBar({ label, level }: { label: string; level: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(level);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-dark-text/80">{label}</span>
        <span className="text-sm font-semibold text-electric-blue-light">
          {level}%
        </span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function FloatingOrb({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-20 animate-pulse-slow pointer-events-none ${className}`}
    />
  );
}

export default function Page() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id || "hero");
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans overflow-x-hidden">
      {/* BACKGROUND ORBS */}
      <FloatingOrb className="w-96 h-96 bg-electric-blue top-0 -left-24" />
      <FloatingOrb className="w-80 h-80 bg-electric-violet top-48 right-0" />
      <FloatingOrb className="w-64 h-64 bg-electric-cyan bottom-48 left-1/3" />

      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-dark-border bg-dark-bg/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-electric animate-pulse-slow" />
            <span className="font-semibold text-white text-sm tracking-wide">
              Bayane
            </span>
          </div>
          <div className="flex items-center gap-8">
            {["stack", "missions", "contact"].map((s) => (
              <a
                key={s}
                href={`#${s}`}
                className={`nav-pill capitalize ${
                  activeSection === s ? "text-electric-blue-light" : ""
                }`}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="relative pt-32 pb-24 px-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center gap-12 md:gap-16 mb-16">
          {/* TEXT */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-electric-indigo/30 bg-electric-indigo/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse" />
              <span className="text-xs text-electric-blue-light tracking-wider">
                AVAILABLE · FREELANCE ONLY · REMOTE GMT+3
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
              Bayane Miguel
              <br />
              <span className="gradient-text">Singcol</span>
            </h1>

            <h2 className="text-lg md:text-xl font-medium text-dark-text/60 mb-6">
              Développeur IA & Automatisation — Python
            </h2>

            <p className="text-base text-dark-text/50 max-w-xl leading-relaxed mb-10">
              J'élimine vos tâches répétitives avec des agents IA et des pipelines
              Python. LLMs, web scraping avancé, pipelines de données — je livre
              des workflows qui économisent des dizaines d'heures par semaine.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-3 rounded-full bg-gradient-electric text-white font-semibold text-sm hover:shadow-glow-blue transition-all duration-300"
                style={{ backgroundSize: "200% 200%" }}
              >
                Me contacter
              </a>
              <a
                href="#missions"
                className="px-8 py-3 rounded-full border border-dark-border text-dark-text/70 text-sm hover:border-electric-indigo/50 transition-colors duration-200"
              >
                Voir les projets
              </a>
            </div>
          </div>

          {/* PORTRAIT — gradient border + glassmorphism */}
          <div className="flex-shrink-0 flex justify-center md:justify-end">
            <div className="relative animate-float">
              {/* Bordure gradient animée */}
              <div
                className="absolute -inset-[2px] rounded-3xl"
                style={{
                  background: "linear-gradient(135deg, #3B82F6, #7C3AED, #06B6D4)",
                  backgroundSize: "200% 200%",
                }}
              />
              {/* Halo derrière */}
              <div className="absolute inset-0 rounded-3xl blur-xl opacity-40"
                   style={{ background: "linear-gradient(135deg,#3B82F6,#7C3AED)" }} />
              <div className="relative w-52 md:w-60 overflow-hidden rounded-3xl"
                   style={{ aspectRatio: "3/4" }}>
                <Image
                  src="/profile.png"
                  alt="Bayane Miguel Singcol"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Overlay glass bottom */}
                <div className="absolute bottom-0 inset-x-0 h-1/4"
                     style={{ background: "linear-gradient(to top, rgba(13,13,20,0.7), transparent)" }} />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full border border-electric-indigo/40 bg-dark-card/90 backdrop-blur-sm">
                <span className="text-[10px] text-electric-blue-light tracking-widest">
                  ● available_now
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Missions réalisées", value: "04" },
            { label: "Agents en production", value: "16+" },
            { label: "Heures économisées/sem", value: "22h+" },
            { label: "Tickets auto-traités", value: "72%" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 rounded-xl text-center">
              <div className="text-2xl font-bold gradient-text mb-1">
                {s.value}
              </div>
              <div className="text-xs text-dark-text/40">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="py-20 px-6 max-w-5xl mx-auto">
        <p className="text-electric-blue text-xs tracking-widest uppercase mb-2">
          Compétences
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">
          Stack technique
        </h2>
        <div className="grid md:grid-cols-2 gap-x-16">
          {stack.map((s) => (
            <SkillBar key={s.label} label={s.label} level={s.level} />
          ))}
        </div>
        <div className="mt-10">
          <p className="text-dark-text/40 text-xs tracking-widest uppercase mb-4">
            Outils & services
          </p>
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <span key={t} className="tag-badge">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MISSIONS */}
      <section id="missions" className="py-20 px-6 max-w-5xl mx-auto">
        <p className="text-electric-blue text-xs tracking-widest uppercase mb-2">
          Expérience
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">
          Missions freelance
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {missions.map((m) => (
            <div key={m.client} className="glass-card p-6 rounded-2xl">
              <p className="text-dark-text/40 text-xs mb-2">{m.period}</p>
              <h3 className="text-white font-bold text-lg mb-0.5">
                {m.client}
              </h3>
              <p className="text-electric-blue/60 text-xs mb-3">{m.sector}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {m.tags.map((t) => (
                  <span key={t} className="tag-badge text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="space-y-2">
                {m.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-xs text-dark-text/60 leading-relaxed"
                  >
                    <span className="text-electric-violet shrink-0 mt-0.5">
                      ›
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="glass-card p-10 rounded-3xl max-w-xl mx-auto text-center">
          <div className="w-12 h-12 rounded-full bg-gradient-electric mx-auto mb-6 flex items-center justify-center">
            <span className="text-white text-xl">✦</span>
          </div>
          <p className="text-electric-blue text-xs tracking-widest uppercase mb-2">
            Contact
          </p>
          <h2 className="text-2xl font-bold text-white mb-4">
            Travaillons ensemble
          </h2>
          <p className="text-dark-text/40 text-sm mb-8">
            Disponible pour missions freelance remote. Réponse sous 24h.
          </p>
          <div className="space-y-3 mb-8 text-left">
            {[
              { label: "Email", value: "baymi312@gmail.com", href: "mailto:baymi312@gmail.com" },
              { label: "Téléphone", value: "+261 34 83 498 86", href: "tel:+261348349886" },
              { label: "GitHub", value: "Bayane-max219", href: "https://github.com/Bayane-max219" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.label === "GitHub" ? "_blank" : undefined}
                rel={c.label === "GitHub" ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between px-4 py-3 rounded-xl border border-dark-border hover:border-electric-indigo/40 transition-colors duration-200 group"
              >
                <span className="text-xs text-dark-text/40">{c.label}</span>
                <span className="text-sm text-dark-text/70 group-hover:text-electric-blue-light transition-colors duration-200">
                  {c.value}
                </span>
              </a>
            ))}
          </div>
          <a
            href="mailto:baymi312@gmail.com"
            className="inline-block w-full py-3 rounded-full bg-gradient-electric text-white font-semibold text-sm hover:shadow-glow-violet transition-all duration-300 text-center"
          >
            Envoyer un message
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-dark-border py-8 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-dark-text/30 text-xs">
            bayane_singcol.ai · 2026
          </span>
          <span className="text-xs gradient-text font-medium">
            ◉ active_inference
          </span>
        </div>
      </footer>
    </div>
  );
}
