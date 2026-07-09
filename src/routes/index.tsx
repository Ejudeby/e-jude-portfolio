import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Send,
  Sparkles,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ---------- utilities ---------- */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function useTypewriter(words: string[], speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = words[i % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            setTimeout(() => setDeleting(true), pause);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDeleting(false);
            setI((v) => v + 1);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, i, words, speed, pause]);
  return text;
}

/* ---------- components ---------- */

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setP(Math.max(0, Math.min(1, scrolled)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent">
      <div
        className="h-full gradient-primary transition-[width] duration-100 ease-out"
        style={{ width: `${p * 100}%` }}
      />
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full glass-strong text-foreground transition-all duration-300 hover:scale-110 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const items = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-3 z-40 mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-500 ${
        scrolled ? "top-2" : "top-4"
      }`}
    >
      <div className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${scrolled ? "glass-strong" : ""}`}>
        <a href="#home" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full gradient-primary text-primary-foreground font-bold">
            J
          </span>
          <span className="hidden sm:inline">E Jude</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {items.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full gradient-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
        >
          Let's talk
        </a>
      </div>
    </header>
  );
}

/* Animated glowing background */
function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full opacity-60 blur-3xl animate-float-slow"
        style={{ background: "radial-gradient(circle, oklch(0.55 0.25 275 / 0.5), transparent 60%)" }}
      />
      <div
        className="absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full opacity-50 blur-3xl animate-float-slow"
        style={{
          background: "radial-gradient(circle, oklch(0.6 0.22 240 / 0.45), transparent 60%)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full opacity-45 blur-3xl animate-float-slow"
        style={{
          background: "radial-gradient(circle, oklch(0.6 0.25 310 / 0.45), transparent 60%)",
          animationDelay: "-12s",
        }}
      />
      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />
      <Particles />
    </div>
  );
}

function Particles() {
  const dots = Array.from({ length: 30 }).map((_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    delay: `${(i % 10) * 0.7}s`,
    size: 2 + ((i * 3) % 4),
  }));
  return (
    <div className="absolute inset-0">
      {dots.map((d, idx) => (
        <span
          key={idx}
          className="absolute rounded-full animate-float"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background: "oklch(0.85 0.14 260 / 0.7)",
            boxShadow: "0 0 12px oklch(0.7 0.2 280 / 0.7)",
            animationDelay: d.delay,
            animationDuration: `${6 + (idx % 5)}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const typed = useTypewriter([
    "Python Developer",
    "AI Enthusiast",
    "Creative Designer",
    "Problem Solver",
  ]);
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center px-4 pt-32">
      <div className="mx-auto w-full max-w-5xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
            </span>
            Available for opportunities
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl">
            <span className="block">Hi, I'm</span>
            <span className="gradient-text animate-gradient block">E Jude</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            AI &amp; Data Science Graduate &nbsp;·&nbsp;{" "}
            <span className="text-foreground">
              {typed}
              <span className="animate-blink text-brand-cyan">|</span>
            </span>
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground/80">
            I design and build AI-powered applications, Python projects, web apps, and IoT solutions —
            with a strong eye for UI/UX and digital craft.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105 glow"
            >
              <Rocket className="h-4 w-4" />
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-foreground transition-transform hover:scale-105"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-accent"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </Reveal>
        <Reveal delay={600}>
          <div className="mt-16 flex justify-center">
            <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
              <span className="h-2 w-1 rounded-full bg-foreground/70 animate-float" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <Reveal>
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="gradient-text">{title}</span>
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={140}>
          <p className="mt-4 text-muted-foreground">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

function About() {
  const stats = [
    { k: "4+", v: "Featured Projects" },
    { k: "10+", v: "Technologies" },
    { k: "AI/DS", v: "B.Tech Focus" },
    { k: "∞", v: "Curiosity" },
  ];
  return (
    <section id="about" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="About" title="Building intelligent, human experiences" />
        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="glass gradient-border rounded-3xl p-8 sm:p-10">
              <p className="text-lg leading-relaxed text-foreground/90">
                I'm a <span className="text-foreground font-medium">B.Tech graduate in Artificial Intelligence and Data Science</span> from
                Karunya Institute of Technology and Sciences. I love turning ideas into products —
                whether that's an AI-powered chatbot, a data-driven dashboard, or a delightful web app.
              </p>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                My work sits at the intersection of engineering and design. Beyond code, I dive into
                UI/UX, video editing, and crafting digital experiences that feel considered and premium.
                I'm looking to join a team where I can ship meaningful AI products and grow as an engineer.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["AI Applications", "Python", "Web Development", "IoT", "UI/UX", "Data Science"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-background/40 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-2">
            <div className="grid h-full grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.v}
                  className="glass hover-lift rounded-2xl p-6 text-center"
                >
                  <div className="gradient-text text-3xl font-bold">{s.k}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    {
      icon: Code2,
      title: "Programming",
      items: ["Python", "Java", "SQL", "HTML", "CSS", "JavaScript"],
    },
    {
      icon: Database,
      title: "AI & Data",
      items: ["Machine Learning", "Pandas", "NumPy", "Scikit-learn"],
    },
    {
      icon: Layers,
      title: "Frameworks",
      items: ["Flask", "Django", "Streamlit"],
    },
    {
      icon: Wrench,
      title: "Tools",
      items: ["Git", "GitHub", "VS Code", "Power BI", "Google Colab"],
    },
  ];
  return (
    <section id="skills" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Skills"
          title="A well-rounded toolkit"
          sub="From core programming to modern AI stacks — the tools I reach for."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <div className="glass hover-lift group h-full rounded-2xl p-6">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-primary text-primary-foreground">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{g.title}</h3>
                <ul className="mt-4 space-y-2">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground/90"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Vehicle Recommendation Chatbot",
      summary:
        "Conversational assistant that recommends vehicles based on budget, preferences, and use case using NLP and structured data.",
      tech: ["Python", "NLP", "Flask", "Machine Learning"],
      accent: "from-blue-500/30 to-purple-500/30",
    },
    {
      title: "Crop Yield Prediction",
      summary:
        "ML model predicting crop yield from weather, soil, and historical data — helping farmers plan smarter seasons.",
      tech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
      accent: "from-emerald-500/30 to-cyan-500/30",
    },
    {
      title: "Smart Irrigation System",
      summary:
        "IoT-based irrigation that monitors soil moisture and automates watering — saving water and effort with real-time telemetry.",
      tech: ["IoT", "Arduino", "Python", "Sensors"],
      accent: "from-cyan-500/30 to-blue-500/30",
    },
    {
      title: "Student Networking Website",
      summary:
        "Web platform for students to connect, share projects, and collaborate across departments and campuses.",
      tech: ["HTML", "CSS", "JavaScript", "Django"],
      accent: "from-fuchsia-500/30 to-purple-500/30",
    },
  ];
  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work"
          sub="A few of the projects I've built end-to-end."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="glass hover-lift group relative flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative h-48 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.accent}`} />
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 20% 30%, oklch(1 0 0 / 0.15), transparent 40%), radial-gradient(circle at 80% 70%, oklch(1 0 0 / 0.1), transparent 40%)",
                    }}
                  />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl glass-strong">
                      <Sparkles className="h-7 w-7 text-foreground" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full glass-strong px-2.5 py-0.5 text-[10px] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-accent"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 rounded-full gradient-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-transform hover:scale-105"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="relative px-4 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Education" title="Academic foundation" />
        <Reveal>
          <div className="glass gradient-border rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl gradient-primary text-primary-foreground">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold">
                    Bachelor of Technology — AI &amp; Data Science
                  </h3>
                  <span className="rounded-full glass px-3 py-1 text-xs text-muted-foreground">
                    B.Tech
                  </span>
                </div>
                <p className="mt-1 text-muted-foreground">
                  Karunya Institute of Technology and Sciences
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Coursework spanning machine learning, deep learning, data structures,
                  databases, computer vision, and software engineering — paired with hands-on
                  projects and research.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    {
      role: "AI/ML Internship",
      org: "Add company name",
      period: "Add period",
      points: [
        "Describe what you built or shipped.",
        "Highlight the impact or metrics you drove.",
        "List the technologies you worked with.",
      ],
    },
    {
      role: "Web Development Project",
      org: "Add organization",
      period: "Add period",
      points: [
        "Describe the scope of the project.",
        "Your role and key contributions.",
        "Outcomes and learnings.",
      ],
    },
  ];
  return (
    <section id="experience" className="relative px-4 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Experience" title="Hands-on practice" />
        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand-blue/60 via-brand-purple/60 to-transparent md:left-1/2" />
          <div className="space-y-8">
            {items.map((e, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`relative grid md:grid-cols-2 md:gap-8 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`}>
                  <div className="glass hover-lift ml-10 rounded-2xl p-6 md:ml-0">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-brand-cyan" />
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">
                        {e.period}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold">{e.role}</h3>
                    <p className="text-sm text-muted-foreground">{e.org}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      {e.points.map((p, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-cyan" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full gradient-primary md:left-1/2 glow"
                    aria-hidden
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    { title: "Machine Learning Fundamentals", org: "Coursera / Add issuer" },
    { title: "Python for Data Science", org: "Add issuer" },
    { title: "Deep Learning Specialization", org: "Add issuer" },
    { title: "SQL & Databases", org: "Add issuer" },
    { title: "UI/UX Design Basics", org: "Add issuer" },
    { title: "Cloud Foundations", org: "Add issuer" },
  ];
  return (
    <section id="certifications" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Certifications" title="Continuous learning" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <div className="glass hover-lift group flex items-start gap-4 rounded-2xl p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-primary text-primary-foreground">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-medium">{c.title}</h3>
                  <p className="text-xs text-muted-foreground">{c.org}</p>
                </div>
                <Cpu className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  return (
    <section id="contact" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="Contact"
          title="Let's build something great"
          sub="Have a role, project, or idea in mind? I'd love to hear from you."
        />
        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="glass gradient-border h-full rounded-3xl p-8">
              <h3 className="text-lg font-semibold">Reach me directly</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                I usually respond within a day. Prefer email or LinkedIn.
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href="mailto:jude@example.com"
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 text-sm transition-colors hover:bg-accent"
                >
                  <Mail className="h-4 w-4 text-brand-cyan" />
                  <span className="truncate">jude@example.com</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 text-sm transition-colors hover:bg-accent"
                >
                  <Linkedin className="h-4 w-4 text-brand-cyan" />
                  <span>LinkedIn — /in/ejude</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 text-sm transition-colors hover:bg-accent"
                >
                  <Github className="h-4 w-4 text-brand-cyan" />
                  <span>GitHub — @ejude</span>
                </a>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 text-sm">
                  <MapPin className="h-4 w-4 text-brand-cyan" />
                  <span className="text-muted-foreground">India · Open to remote</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStatus("sent");
                (e.target as HTMLFormElement).reset();
                setTimeout(() => setStatus("idle"), 3000);
              }}
              className="glass rounded-3xl p-8"
            >
              <div className="grid gap-5">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-muted-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    className="rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:bg-background/60"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    className="rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:bg-background/60"
                    placeholder="you@company.com"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:bg-background/60"
                    placeholder="Tell me about the role or project…"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] glow"
                >
                  {status === "sent" ? "Message sent ✓" : (
                    <>
                      Send Message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">© 2026 E Jude. All rights reserved.</p>
        <div className="flex items-center gap-4 text-muted-foreground">
          <a href="#" aria-label="GitHub" className="transition-colors hover:text-foreground">
            <Github className="h-4 w-4" />
          </a>
          <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-foreground">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="mailto:jude@example.com" aria-label="Email" className="transition-colors hover:text-foreground">
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */

function Portfolio() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
