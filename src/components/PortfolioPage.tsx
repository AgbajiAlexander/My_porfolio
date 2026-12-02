"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  FileDown,
  Github,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import InteractiveConsole from "@/components/InteractiveConsole";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  METRICS,
  PROFILE,
  PROJECTS,
  STACK_CATEGORIES,
  type StackCategory,
} from "@/data/portfolio";

export default function PortfolioPage() {
  const [selectedStack, setSelectedStack] = useState<"all" | StackCategory["id"]>("all");
  const [copied, setCopied] = useState(false);

  const visibleCategories =
    selectedStack === "all"
      ? STACK_CATEGORIES
      : STACK_CATEGORIES.filter((cat) => cat.id === selectedStack);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid-pattern bg-[size:28px_28px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]"
      />

      <Navbar />

      <main className="relative mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        {/* ================= HERO SECTION ================= */}
        <section
          id="about"
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
              .
            </h1>

            <p className="mt-3 font-display text-xl font-medium text-slate-200 sm:text-2xl">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                {PROFILE.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:inline-block" />
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-4 w-4 text-emerald-400" />
                Python • TypeScript • Go
              </span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <FileDown className="h-4 w-4" />
                Download CV
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`tel:${PROFILE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Headshot Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              {/* Glow backdrop */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/35 via-teal-400/20 to-cyan-500/35 blur-xl"
              />

              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 p-3 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-800">
                  <img
                    src={PROFILE.headshotPath}
                    alt="Portrait of Alexander Agbaji, AI/ML and Software Developer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent p-5">
                    <p className="font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs font-medium text-emerald-300">
                      Tech Talent @ Learn2Earn / Talent Nation
                    </p>
                  </div>
                </div>

                {/* Bottom micro-bar */}
                <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    LLM &amp; Full-Stack
                  </span>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                    MIT • 3MTT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= IMPACT METRICS BAR ================= */}
        <section className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 backdrop-blur transition hover:border-emerald-500/30"
            >
              <p className="font-display text-3xl font-bold text-white">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                {metric.label}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400">
                {metric.sub}
              </p>
            </div>
          ))}
        </section>

        {/* ================= STACK & INTERACTIVE ARCHITECTURE ================= */}
        <section id="stack" className="mt-24 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Engineering Arsenal
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Full-Stack &amp; AI Architecture
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedStack("all")}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  selectedStack === "all"
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                }`}
              >
                All Layers
              </button>
              {STACK_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedStack(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedStack === cat.id
                      ? "bg-emerald-500 text-slate-950"
                      : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {cat.label.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Stack Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {visibleCategories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 transition hover:border-emerald-500/35"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-emerald-400" />
                    <h3 className="font-display text-base font-semibold text-white">
                      {category.label}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {category.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-xl border border-slate-800/70 bg-slate-950/60 p-3"
                      >
                        <p className="text-xs font-semibold text-slate-100">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Interactive Console */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <InteractiveConsole />
                <p className="mt-3 text-center font-mono text-[11px] text-slate-500">
                  Interactive blueprint — click tabs above to inspect architecture
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <section id="projects" className="mt-24 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Production Projects &amp; Systems
              </h2>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
            >
              View all on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-slate-900/90"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {project.badge}
                    </span>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} on GitHub`}
                        className="rounded-lg border border-slate-800 bg-slate-950 p-2 text-slate-400 transition hover:border-emerald-500/40 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                    {project.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
                    >
                      Inspect Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= EXPERIENCE & CREDENTIALS ================= */}
        <section
          id="experience"
          className="mt-24 grid gap-10 scroll-mt-24 lg:grid-cols-12"
        >
          {/* Left: Experience & Mentorship */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Career &amp; Mentorship
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Experience
            </h2>

            <div className="mt-7 space-y-5">
              {EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.role}-${exp.organization}`}
                  className="relative rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-300">
                        {exp.type === "Volunteer" ? (
                          <HeartHandshake className="h-4 w-4" />
                        ) : (
                          <Briefcase className="h-4 w-4" />
                        )}
                        {exp.organization}
                      </p>
                    </div>
                    <span className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-300">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education, Certifications & Languages */}
          <div id="credentials" className="scroll-mt-24 lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Academic &amp; Industry
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Education &amp; Credentials
            </h2>

            {/* Education Card */}
            <div className="mt-7 rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-slate-900/90 to-slate-900/50 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {EDUCATION.degree}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {EDUCATION.institution}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-300">
                  {EDUCATION.year}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {EDUCATION.note}
              </p>
            </div>

            {/* Certifications Grid */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-emerald-500/35"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Award className="h-4 w-4 text-emerald-400" />
                    <span className="font-mono text-[11px] text-slate-400">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-sm font-semibold text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-400">{cert.issuer}</p>
                </div>
              ))}
            </div>

            {/* Languages Card */}
            <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
              <div className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-emerald-400" />
                <h3 className="font-display text-sm font-semibold text-white">
                  Languages (Fluent)
                </h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT CTA ================= */}
        <section id="contact" className="mt-24 scroll-mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/95 to-emerald-950/30 p-8 sm:p-12">
            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  Let&apos;s Build Together
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Ready to ship your next AI-powered product?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Whether you&apos;re looking for an AI/ML engineer, a full-stack
                  TypeScript &amp; Go developer, or a technical mentor, I&apos;d
                  love to connect.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:min-w-[270px]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  Email Alexander
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950/80 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/50 px-6 py-2.5 text-xs font-medium text-slate-300 transition hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-400" />
                  {PROFILE.phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/70 bg-slate-950/80 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js 15,
            TypeScript &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
