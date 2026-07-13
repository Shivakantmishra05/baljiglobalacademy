import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import {
  GraduationCap, BookOpen, Globe2, Lightbulb, ShieldCheck, Bus, Beaker, Cpu,
  Library, Trophy, Music2, Palette, Video, Heart, Flame, Sparkles, ChevronRight,
  ChevronDown, Phone, Mail, MapPin, Menu, X, Instagram, Facebook, Youtube,
  ArrowRight, CheckCircle2, Users, Building2, Award, CalendarDays, ArrowUpRight,
} from "lucide-react";

import hero1 from "@/assets/image.png.asset.json";
import logo from "@/assets/image-2.png.asset.json";
import img3 from "@/assets/image-3.png.asset.json";
import img4 from "@/assets/image-4.png.asset.json";
import img5 from "@/assets/image-5.png.asset.json";
import img6 from "@/assets/image-6.png.asset.json";
import principal from "@/assets/image-7.png.asset.json";
import img8 from "@/assets/image-8.png.asset.json";
import img9 from "@/assets/image-9.png.asset.json";
import img10 from "@/assets/image-10.png.asset.json";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { property: "og:image", content: hero1.url },
      { property: "twitter:image", content: hero1.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#academics", label: "Academics" },
  { href: "#facilities", label: "Facilities" },
  { href: "#student-life", label: "Student Life" },
  { href: "#gallery", label: "Gallery" },
  { href: "#admission", label: "Admission" },
  { href: "#contact", label: "Contact" },
];

function Reveal({ children, delay = 0, y = 24 }: { children: ReactNode; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AnnouncementBar() {
  const items = [
    "Admissions Open 2026-27", "CBSE Affiliated (No. 2133437)",
    "Nursery to Class XII", "Three Campuses in Mainpuri",
    "Since 2016", "English Medium",
  ];
  return (
    <div className="bg-[color:var(--dark)] text-white/90 text-xs py-2 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[color:var(--secondary)]" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        <div className={`mx-auto max-w-7xl px-4 sm:px-6 transition-all duration-300 ${scrolled ? "glass rounded-2xl mt-2 shadow-lg shadow-black/5" : ""}`}>
          <div className="flex items-center justify-between h-14">
            <a href="#home" className="flex items-center gap-2.5">
              <img src={logo.url} alt="Balaji Global Academy" className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow" />
              <div className="leading-tight">
                <div className="font-display font-bold text-[color:var(--primary)] text-sm sm:text-base">Balaji Global Academy</div>
                <div className="text-[10px] text-muted-foreground tracking-wider uppercase">CBSE • Mainpuri</div>
              </div>
            </a>
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map(n => (
                <a key={n.href} href={n.href} className="text-sm px-3 py-2 rounded-lg text-[color:var(--primary)]/80 hover:text-[color:var(--primary)] hover:bg-[color:var(--primary)]/5 transition">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href="#contact" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-lg text-[color:var(--primary)] hover:bg-[color:var(--primary)]/5">
                <Phone className="w-4 h-4" /> Contact
              </a>
              <a href="#admission" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-[color:var(--secondary)] text-black hover:brightness-105 shadow-md shadow-orange-500/20 transition">
                Apply <ArrowRight className="w-4 h-4" />
              </a>
              <button className="lg:hidden p-2 rounded-lg glass" onClick={() => setOpen(true)} aria-label="Menu">
                <Menu className="w-5 h-5 text-[color:var(--primary)]" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[color:var(--dark)]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-2 text-white">
                <img src={logo.url} className="w-9 h-9 rounded-full" alt="" />
                <span className="font-display font-bold">Balaji Global</span>
              </div>
              <button onClick={() => setOpen(false)} className="p-2 text-white"><X className="w-6 h-6" /></button>
            </div>
            <nav className="flex flex-col px-5 gap-1">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href} href={n.href} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between py-4 text-2xl font-display font-semibold text-white border-b border-white/10"
                >
                  {n.label} <ChevronRight className="w-5 h-5 text-white/40" />
                </motion.a>
              ))}
              <a href="#admission" onClick={() => setOpen(false)} className="mt-6 inline-flex items-center justify-center gap-2 py-4 bg-[color:var(--secondary)] text-black rounded-xl font-semibold">
                Apply for Admission <ArrowRight className="w-5 h-5" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FloatingIcon({ icon: Icon, className, delay = 0 }: { icon: any; className: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8 }}
      className={`absolute hidden md:flex items-center justify-center rounded-2xl glass shadow-2xl shadow-black/20 animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Icon className="w-7 h-7 text-white" strokeWidth={1.6} />
    </motion.div>
  );
}

const HERO_SLIDES = [
  { src: hero1.url, alt: "Balaji Global Academy students" },
  { src: img3.url, alt: "Campus life at Balaji Global Academy" },
  { src: img4.url, alt: "Students in classroom" },
  { src: img5.url, alt: "Cultural activities" },
  { src: img10.url, alt: "Smart classrooms" },
];

function HeroSlideshow() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % HERO_SLIDES.length), 3800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5] w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
      <AnimatePresence mode="sync">
        <motion.img
          key={i}
          src={HERO_SLIDES[i].src}
          alt={HERO_SLIDES[i].alt}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute top-4 right-4 flex gap-1.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-[color:var(--secondary)]" : "w-1.5 bg-white/50 hover:bg-white/80"}`}
          />
        ))}
      </div>
      <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 glass rounded-2xl p-3">
        <img src={logo.url} className="w-11 h-11 rounded-full object-cover" alt="" />
        <div>
          <div className="text-sm font-semibold text-[color:var(--primary)]">CBSE Recognized</div>
          <div className="text-[11px] text-muted-foreground">Affiliation No. 2133437</div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden mesh-bg text-white pt-28 pb-20">
      {/* animated blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[color:var(--accent)]/30 blur-3xl animate-blob" />
        <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-[color:var(--secondary)]/20 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-xs uppercase tracking-widest text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--secondary)] animate-pulse" />
              Admissions Open • Session 2026-27
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Building Future Leaders <br />
              Through <span className="text-gradient">Quality Education</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/70">
              Balaji Global Academy combines CBSE excellence, modern learning methods and value-based education to prepare students for tomorrow.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#admission" className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[color:var(--secondary)] text-black font-semibold shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition">
                Apply For Admission
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </a>
              <a href="#facilities" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-dark text-white font-semibold hover:bg-white/10 transition">
                Explore Campus
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.5}>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { k: "CBSE", v: "Affiliated" },
                { k: "2016", v: "Established" },
                { k: "Nur–XII", v: "All Classes" },
                { k: "3", v: "Campuses" },
              ].map((s, i) => (
                <motion.div key={i} whileHover={{ y: -4, rotateX: 8 }} className="rounded-2xl glass-dark p-4 border border-white/10">
                  <div className="text-2xl font-display font-bold text-white">{s.k}</div>
                  <div className="text-xs text-white/60 mt-0.5">{s.v}</div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 relative">
          <Reveal delay={0.2}>
            <HeroSlideshow />
          </Reveal>
          <FloatingIcon icon={GraduationCap} className="w-14 h-14 -top-4 -left-4 bg-[color:var(--primary)]/60" delay={0.4} />
          <FloatingIcon icon={BookOpen} className="w-14 h-14 top-1/3 -right-4 bg-[color:var(--secondary)]/60" delay={0.8} />
          <FloatingIcon icon={Globe2} className="w-14 h-14 bottom-10 -left-6 bg-[color:var(--accent)]/60" delay={1.2} />
          <FloatingIcon icon={Lightbulb} className="w-12 h-12 -bottom-4 right-8 bg-white/10" delay={1.5} />
        </div>
      </motion.div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, sub, dark = false }: { eyebrow: string; title: ReactNode; sub?: string; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <span className={`inline-block text-xs font-semibold tracking-[0.2em] uppercase ${dark ? "text-[color:var(--accent)]" : "text-[color:var(--secondary)]"}`}>
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className={`mt-3 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight ${dark ? "text-white" : "text-[color:var(--primary)]"}`}>
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p className={`mt-4 text-base md:text-lg ${dark ? "text-white/70" : "text-muted-foreground"}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src={img4.url} className="rounded-2xl aspect-[4/5] object-cover shadow-xl" alt="Students at Balaji Global Academy" />
              <div className="space-y-4 pt-8">
                <img src={img10.url} className="rounded-2xl aspect-square object-cover shadow-xl" alt="Classroom" />
                <img src={img5.url} className="rounded-2xl aspect-square object-cover shadow-xl" alt="Cultural activities" />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-2xl hidden sm:flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[color:var(--primary)] text-white flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-[color:var(--primary)]">10+ Years</div>
                <div className="text-xs text-muted-foreground">Of Educational Excellence</div>
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="About the School"
            title={<>A Global Academy <span className="text-gradient">rooted in Mainpuri</span></>}
            sub="Balaji Global Academy is committed to providing quality CBSE education with a focus on academic excellence, discipline, creativity and holistic development."
          />
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              { icon: Flame, t: "Our Vision", d: "To nurture globally aware, value-driven leaders who shape tomorrow with knowledge and character." },
              { icon: Heart, t: "Our Mission", d: "Delivering CBSE excellence through modern methods, innovation, and a safe, inclusive environment." },
              { icon: Building2, t: "Managed By", d: "SRK Memorial Jan Sewa Trust — committed to community-first education across Mainpuri." },
              { icon: ShieldCheck, t: "Affiliation", d: "CBSE, New Delhi — Affiliation Number 2133437, established in 2016." },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="group rounded-2xl bg-card border p-5 hover:border-[color:var(--accent)] hover:-translate-y-1 hover:shadow-xl transition">
                  <div className="w-10 h-10 rounded-lg bg-[color:var(--primary)]/10 text-[color:var(--primary)] flex items-center justify-center mb-3 group-hover:bg-[color:var(--primary)] group-hover:text-white transition">
                    <c.icon className="w-5 h-5" />
                  </div>
                  <div className="font-display font-bold text-[color:var(--primary)]">{c.t}</div>
                  <p className="text-sm text-muted-foreground mt-1.5">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PRINCIPAL_VALUES = [
  {
    icon: Heart,
    t: "Values first",
    d: "Character before curriculum. We build honesty, empathy and discipline into daily routines — from morning assemblies to peer collaboration — so learning is grounded in integrity.",
  },
  {
    icon: Lightbulb,
    t: "Curiosity led",
    d: "Questions matter more than answers. Inquiry-based lessons, hands-on labs and design-thinking projects encourage students to explore, experiment and think beyond the textbook.",
  },
  {
    icon: Trophy,
    t: "Excellence driven",
    d: "A relentless standard, gently taught. Mentored practice, data-informed feedback and structured revision cycles help every learner move confidently toward their personal best.",
  },
];

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };
  const reset = () => setTilt({ rx: 0, ry: 0 });
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ perspective: 1400 }} className={className}>
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function Principal() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f3f6fc] to-white" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)",
        backgroundSize: "28px 28px",
      }} />
      <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-[color:var(--accent)]/15 blur-3xl pointer-events-none animate-blob" />
      <div className="absolute -bottom-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-[color:var(--secondary)]/15 blur-3xl pointer-events-none animate-blob" style={{ animationDelay: "5s" }} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-10 md:mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm ring-1 ring-black/5 text-[11px] font-semibold tracking-[0.25em] uppercase text-[color:var(--primary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--secondary)]" />
              Principal's Desk
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <TiltCard>
            {/* Gradient border wrapper */}
            <div className="relative rounded-[2rem] p-[1.5px] bg-gradient-to-br from-[color:var(--primary)] via-[color:var(--accent)] to-[color:var(--secondary)] shadow-[0_30px_80px_-20px_rgba(11,42,91,0.35)]">
              <div className="relative rounded-[calc(2rem-1.5px)] bg-white/95 backdrop-blur-xl overflow-hidden">
                <div className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
                  {/* Image side */}
                  <div className="relative min-h-[300px] md:min-h-full" style={{ transform: "translateZ(30px)" }}>
                    <img src={principal.url} alt="Balaji Global Academy leadership" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[color:var(--primary)]/85 via-[color:var(--primary)]/20 to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_60%)] mix-blend-overlay" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-[11px] font-semibold uppercase tracking-widest text-[color:var(--primary)] shadow-lg">
                        <Sparkles className="w-3.5 h-3.5 text-[color:var(--secondary)]" />
                        From the Leadership
                      </span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-white md:hidden">
                      <div className="text-[10px] uppercase tracking-widest text-[color:var(--secondary)] font-bold">Balaji Global Academy</div>
                      <div className="text-sm font-display font-semibold mt-0.5">A message to our parents</div>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className="p-6 sm:p-8 md:p-10 relative" style={{ transform: "translateZ(50px)" }}>
                    <span className="absolute top-1 left-4 text-[6rem] md:text-[8rem] leading-none font-display bg-gradient-to-br from-[color:var(--primary)]/20 to-[color:var(--accent)]/10 bg-clip-text text-transparent select-none pointer-events-none">"</span>
                    <h2 className="relative text-xl sm:text-2xl md:text-[1.7rem] lg:text-3xl font-bold text-[color:var(--primary)] leading-snug">
                      Education is the passport to the future — we prepare students to carry it with pride.
                    </h2>
                    <p className="mt-4 md:mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                      At Balaji Global Academy, we believe every child holds a unique promise. Our educators,
                      curriculum and campus culture are designed to unlock that promise — blending CBSE rigour
                      with creativity, values and technology.
                    </p>

                    {/* Expandable value accordions */}
                    <div className="mt-6 space-y-2">
                      {PRINCIPAL_VALUES.map((v, idx) => {
                        const isOpen = open === idx;
                        return (
                          <div
                            key={idx}
                            className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${
                              isOpen
                                ? "bg-gradient-to-br from-[color:var(--primary)] to-[#122f6b] text-white border-transparent shadow-xl shadow-[color:var(--primary)]/25"
                                : "bg-white hover:bg-[color:var(--primary)]/[0.03] border-black/5 hover:border-[color:var(--primary)]/20"
                            }`}
                          >
                            <button
                              onClick={() => setOpen(isOpen ? -1 : idx)}
                              className="w-full flex items-center gap-3 px-4 py-3 text-left"
                              aria-expanded={isOpen}
                            >
                              <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition ${
                                isOpen ? "bg-[color:var(--secondary)] text-black" : "bg-[color:var(--primary)]/10 text-[color:var(--primary)] group-hover:bg-[color:var(--primary)] group-hover:text-white"
                              }`}>
                                <v.icon className="w-4.5 h-4.5" />
                              </span>
                              <span className={`font-display font-semibold text-sm flex-1 ${isOpen ? "text-white" : "text-[color:var(--primary)]"}`}>
                                {v.t}
                              </span>
                              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180 text-white" : "text-[color:var(--primary)]/50"}`} />
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                >
                                  <p className="px-4 pb-4 pl-16 pr-5 text-sm leading-relaxed text-white/85">
                                    {v.d}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom sheen line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)]/50 to-transparent" />
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}



function WhyChoose() {
  const items = [
    { icon: BookOpen, t: "CBSE Curriculum", d: "Rigorous, future-ready CBSE curriculum from Nursery to Class XII." },
    { icon: Users, t: "Experienced Faculty", d: "Passionate, qualified educators committed to every child's growth." },
    { icon: Cpu, t: "Smart Learning", d: "Digital classrooms, interactive boards and modern pedagogy." },
    { icon: ShieldCheck, t: "Safe Campus", d: "CCTV monitored, fire-safe campus with trained staff on duty." },
    { icon: Building2, t: "Modern Infrastructure", d: "Spacious classrooms, labs, library and dedicated sports areas." },
    { icon: Sparkles, t: "Holistic Development", d: "Academics, arts, sports and values — all under one roof." },
  ];
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Why Balaji Global"
            title={<>Everything a modern learner <br /><span className="text-gradient">deserves.</span></>}
          />
          <Reveal delay={0.1}>
            <a href="#admission" className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)] hover:gap-3 transition-all">
              Start your admission <ArrowUpRight className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((c, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6, rotateX: 6, rotateY: -4 }}
                style={{ transformStyle: "preserve-3d" }}
                className="group relative rounded-3xl p-6 bg-white border shadow-sm hover:shadow-2xl hover:shadow-[color:var(--primary)]/10 transition-all overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[color:var(--accent)]/10 group-hover:bg-[color:var(--accent)]/20 transition" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--accent)] text-white flex items-center justify-center shadow-lg shadow-[color:var(--primary)]/30">
                    <c.icon className="w-6 h-6" />
                  </div>
                  <div className="mt-5 font-display font-bold text-lg text-[color:var(--primary)]">{c.t}</div>
                  <p className="text-sm text-muted-foreground mt-1.5">{c.d}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Academics() {
  const stages = [
    { t: "Early Education", c: "Nursery – KG", d: "Play-based learning, phonics, and social development in a warm, colourful environment." },
    { t: "Primary Education", c: "Class I – V", d: "Foundational literacy, numeracy and curiosity-led inquiry aligned to CBSE." },
    { t: "Secondary Education", c: "Class VI – X", d: "Deep concept building, project work and confidence for board exams." },
    { t: "Senior Secondary", c: "Class XI – XII", d: "Science, Commerce & Humanities streams with career mentoring." },
  ];
  return (
    <section id="academics" className="py-24 bg-[color:var(--muted)]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academics"
          title={<>A learning journey from <span className="text-gradient">Nursery to XII</span></>}
          sub="Every stage is designed with age-appropriate pedagogy, teachers who care, and outcomes that go beyond marks."
        />
        <div className="mt-14 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[color:var(--primary)] via-[color:var(--accent)] to-[color:var(--secondary)]" />
          <div className="space-y-10">
            {stages.map((s, i) => (
              <Reveal key={i}>
                <div className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-10 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                  <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 top-2 w-5 h-5 rounded-full bg-[color:var(--secondary)] ring-4 ring-white shadow-lg" />
                  <div className="md:[direction:ltr]">
                    <div className="rounded-3xl bg-card border p-6 shadow-sm hover:shadow-xl transition">
                      <div className="text-xs font-semibold tracking-widest uppercase text-[color:var(--accent)]">{s.c}</div>
                      <div className="mt-2 font-display font-bold text-2xl text-[color:var(--primary)]">{s.t}</div>
                      <p className="mt-3 text-muted-foreground">{s.d}</p>
                    </div>
                  </div>
                  <div className="hidden md:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  const facilities = [
    { icon: Cpu, t: "Smart Classes", img: img10.url },
    { icon: Cpu, t: "Computer Lab" },
    { icon: Beaker, t: "Science Laboratory" },
    { icon: Library, t: "Library" },
    { icon: Trophy, t: "Sports Facilities", img: img6.url },
    { icon: Bus, t: "Transport" },
    { icon: Video, t: "CCTV Security" },
    { icon: Flame, t: "Fire Safety" },
    { icon: Heart, t: "Medical Facility" },
  ];
  return (
    <section id="facilities" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Facilities"
          title={<>A campus built to <span className="text-gradient">inspire.</span></>}
          sub="Every facility is designed to keep students safe, curious and constantly learning."
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilities.map((f, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--dark)] text-white border border-white/10 shadow-lg"
              >
                {f.img && (
                  <img src={f.img} alt={f.t} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--dark)] via-[color:var(--dark)]/50 to-transparent" />
                <div className="relative h-full p-6 flex flex-col justify-between">
                  <div className="w-12 h-12 rounded-2xl glass-dark flex items-center justify-center">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-xl">{f.t}</div>
                    <div className="mt-1 text-xs text-white/60 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmartEducation() {
  return (
    <section className="py-24 relative overflow-hidden bg-[color:var(--dark)] text-white">
      <div className="absolute inset-0 mesh-bg opacity-80" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading
            dark
            eyebrow="Smart Education"
            title={<>Learning that meets <span className="text-gradient">the future.</span></>}
            sub="Digital classrooms, interactive content, and modern teaching methods make every lesson memorable."
          />
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              { t: "Digital Learning", d: "Every classroom equipped with smart panels & digital content." },
              { t: "Interactive Learning", d: "Activity-based lessons that build real understanding." },
              { t: "Technology Based", d: "Computer labs and coding exposure from an early age." },
              { t: "Modern Methods", d: "Project work, group discussions and continuous assessment." },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="rounded-2xl glass-dark p-5 hover:border-[color:var(--accent)] transition">
                  <CheckCircle2 className="w-5 h-5 text-[color:var(--accent)]" />
                  <div className="mt-3 font-display font-bold">{c.t}</div>
                  <p className="text-sm text-white/60 mt-1">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.2}>
          <div className="relative">
            <motion.div
              animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity }}
              className="relative mx-auto max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
              style={{ perspective: "1000px" }}
            >
              <img src={img10.url} alt="Smart classroom" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--primary)]/60 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-white/80 font-mono">balaji-classroom.live</span>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 glass-dark rounded-2xl p-4 shadow-2xl hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[color:var(--accent)] text-black flex items-center justify-center"><Cpu className="w-5 h-5" /></div>
                <div>
                  <div className="text-sm font-semibold">Interactive Boards</div>
                  <div className="text-[11px] text-white/60">Across all classrooms</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="absolute -top-6 -right-6 glass-dark rounded-2xl p-4 shadow-2xl hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[color:var(--secondary)] text-black flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
                <div>
                  <div className="text-sm font-semibold">Smart Content</div>
                  <div className="text-[11px] text-white/60">CBSE Aligned</div>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


function StudentLifeReal() {
  const items = [
    { icon: Trophy, t: "Sports", img: img6.url },
    { icon: Music2, t: "Music", img: img9.url },
    { icon: Palette, t: "Art & Craft", img: img5.url },
    { icon: Sparkles, t: "Cultural", img: img4.url },
  ];
  return (
    <section id="student-life" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Student Life"
          title={<>Beyond the classroom, <span className="text-gradient">a world of experiences.</span></>}
        />
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((s, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="group relative rounded-3xl overflow-hidden aspect-[3/4] shadow-lg">
                <img src={s.img} alt={s.t} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <s.icon className="w-6 h-6 text-[color:var(--secondary)]" />
                  <div className="mt-2 font-display font-bold text-lg">{s.t}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1500;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Achievements() {
  const stats = [
    { n: 1000, s: "+", t: "Happy Students" },
    { n: 50, s: "+", t: "Expert Teachers" },
    { n: 95, s: "%", t: "CBSE Results" },
    { n: 3, s: "", t: "Campuses" },
  ];
  return (
    <section className="py-20 bg-[color:var(--primary)] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-display font-bold text-[color:var(--secondary)]">
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div className="mt-2 text-white/80 text-sm uppercase tracking-widest">{s.t}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const cats = ["All", "Campus", "Events", "Sports", "Activities"];
  const shots = [
    { src: hero1.url, cat: "Events" },
    { src: img3.url, cat: "Events" },
    { src: img4.url, cat: "Campus" },
    { src: img5.url, cat: "Activities" },
    { src: img6.url, cat: "Sports" },
    { src: img8.url, cat: "Events" },
    { src: img9.url, cat: "Activities" },
    { src: img10.url, cat: "Campus" },
  ];
  const [cat, setCat] = useState("All");
  const [zoom, setZoom] = useState<string | null>(null);
  const filtered = cat === "All" ? shots : shots.filter(s => s.cat === cat);
  return (
    <section id="gallery" className="py-24 bg-[color:var(--muted)]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow="Gallery" title={<>Life at <span className="text-gradient">Balaji Global.</span></>} />
          <div className="flex flex-wrap gap-2">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat === c ? "bg-[color:var(--primary)] text-white shadow-lg" : "bg-white text-[color:var(--primary)] hover:bg-[color:var(--primary)]/10"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {filtered.map((s, i) => (
            <motion.div
              key={s.src + i}
              layout
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              onClick={() => setZoom(s.src)}
              className="mb-4 break-inside-avoid rounded-2xl overflow-hidden cursor-zoom-in group relative"
            >
              <img src={s.src} alt="" className="w-full h-auto group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--primary)]/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setZoom(null)}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.img
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              src={zoom} className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl" alt="" />
            <button className="absolute top-5 right-5 text-white p-2"><X className="w-6 h-6" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Admission() {
  const steps = [
    { n: "01", t: "Enquiry", d: "Fill the enquiry form or call us." },
    { n: "02", t: "Campus Visit", d: "Visit our campus and meet the team." },
    { n: "03", t: "Registration", d: "Submit registration form and documents." },
    { n: "04", t: "Confirmation", d: "Complete admission formalities." },
  ];
  const [sent, setSent] = useState(false);
  return (
    <section id="admission" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[color:var(--primary)] via-[#0f3d7a] to-[color:var(--dark)] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[color:var(--secondary)]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[color:var(--accent)]/30 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-xs uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--secondary)] animate-pulse" />
                Admissions Open • 2026-27
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold leading-tight">
                Give your child a <span className="text-[color:var(--secondary)]">global head start.</span>
              </h2>
              <p className="mt-4 text-white/70">Limited seats for Nursery to Class XII. Enquire today and our admissions team will get in touch.</p>
              <div className="mt-8 space-y-3">
                {steps.map((s, i) => (
                  <Reveal key={i} delay={i * 0.06}>
                    <div className="flex items-start gap-4 rounded-2xl glass-dark p-4">
                      <div className="text-2xl font-display font-bold text-[color:var(--secondary)]">{s.n}</div>
                      <div>
                        <div className="font-semibold">{s.t}</div>
                        <div className="text-sm text-white/60">{s.d}</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-white text-foreground p-6 md:p-8 shadow-2xl">
                {sent ? (
                  <div className="text-center py-16">
                    <CheckCircle2 className="w-16 h-16 text-[color:var(--accent)] mx-auto" />
                    <h3 className="mt-4 text-2xl font-display font-bold text-[color:var(--primary)]">Enquiry received!</h3>
                    <p className="mt-2 text-muted-foreground">Our admissions team will contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                    <div className="text-xs font-semibold tracking-widest uppercase text-[color:var(--secondary)]">Enquiry Form</div>
                    <h3 className="text-2xl font-display font-bold text-[color:var(--primary)]">Apply for admission</h3>
                    {[
                      { l: "Student Name", n: "student", t: "text" },
                      { l: "Parent Name", n: "parent", t: "text" },
                      { l: "Phone Number", n: "phone", t: "tel" },
                    ].map(f => (
                      <div key={f.n}>
                        <label className="text-xs font-medium text-muted-foreground">{f.l}</label>
                        <input required type={f.t} name={f.n}
                          className="mt-1 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]" />
                      </div>
                    ))}
                    <div>
                      <label className="text-xs font-medium text-muted-foreground">Class Applying For</label>
                      <select required className="mt-1 w-full rounded-lg border px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]">
                        <option value="">Select class</option>
                        {["Nursery","LKG","UKG","Class I","Class II","Class III","Class IV","Class V","Class VI","Class VII","Class VIII","Class IX","Class X","Class XI","Class XII"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground">Message</label>
                      <textarea rows={3} className="mt-1 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]" />
                    </div>
                    <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[color:var(--secondary)] text-black font-semibold shadow-lg hover:shadow-xl transition">
                      Submit Enquiry <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function NoticeEvents() {
  const items = [
    { tag: "News", t: "CBSE Session 2026-27 admissions now open", d: "Jul 15, 2026", c: "Applications open for Nursery to Class XII across all three campuses." },
    { tag: "Event", t: "Annual Sports Day at Balaji Puram", d: "Aug 22, 2026", c: "Track, field and team events. Families invited." },
    { tag: "Announcement", t: "New Smart Classrooms inaugurated", d: "Jun 10, 2026", c: "Interactive panels installed across primary wing." },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Notice & Events" title={<>Latest from <span className="text-gradient">the campus.</span></>} />
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {items.map((n, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <motion.div whileHover={{ y: -6 }} className="group rounded-3xl bg-card border p-6 h-full flex flex-col hover:shadow-2xl hover:border-[color:var(--accent)] transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[color:var(--primary)]/10 text-[color:var(--primary)] font-semibold uppercase tracking-wider">{n.tag}</span>
                  <span className="text-xs text-muted-foreground inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" />{n.d}</span>
                </div>
                <h3 className="mt-4 font-display font-bold text-lg text-[color:var(--primary)] leading-snug">{n.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{n.c}</p>
                <a className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--primary)] group-hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "What board does Balaji Global Academy follow?", a: "Balaji Global Academy is affiliated to the Central Board of Secondary Education (CBSE), New Delhi. Our affiliation number is 2133437." },
    { q: "What classes are available?", a: "We offer classes from Nursery (Early Years) all the way to Class XII (Senior Secondary), in English medium." },
    { q: "How can parents apply for admission?", a: "You can fill the enquiry form on this website, call our admissions desk, or visit any of our three campuses in Mainpuri." },
    { q: "What facilities are available on campus?", a: "Smart classrooms, computer & science labs, library, sports facilities, safe transport, CCTV security, fire safety and medical support." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 bg-[color:var(--muted)]/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title={<>Parents often <span className="text-gradient">ask us.</span></>} />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="rounded-2xl bg-card border overflow-hidden">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-display font-semibold text-[color:var(--primary)]">{f.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[color:var(--primary)] transition ${open === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-muted-foreground">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Contact" title={<>Come visit our <span className="text-gradient">campuses.</span></>} />
        <div className="mt-12 grid lg:grid-cols-3 gap-5">
          {[
            { t: "Main Campus", a: "Ahirwa, Fardpur Road, Mainpuri, UP - 205001" },
            { t: "Balaji Puram Campus", a: "Balaji Puram, Mainpuri, Uttar Pradesh" },
            { t: "Bhongaon Campus", a: "Near DIET, G.T Road, Bhongaon, Mainpuri" },
          ].map((c, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="rounded-3xl bg-card border p-6 hover:shadow-xl hover:border-[color:var(--accent)] transition h-full">
                <div className="w-10 h-10 rounded-xl bg-[color:var(--primary)] text-white flex items-center justify-center"><MapPin className="w-5 h-5" /></div>
                <div className="mt-4 font-display font-bold text-lg text-[color:var(--primary)]">{c.t}</div>
                <p className="text-sm text-muted-foreground mt-2">{c.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-3xl overflow-hidden border shadow-lg h-96">
            <iframe
              title="Balaji Global Academy Location"
              src="https://www.google.com/maps?q=Fardpur+Road+Mainpuri&output=embed"
              className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-3xl bg-[color:var(--primary)] text-white p-6 space-y-5">
            <div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--secondary)] font-semibold">Reach us</div>
              <div className="mt-3 flex items-center gap-3"><Phone className="w-4 h-4" /><span className="text-sm">Admissions Desk</span></div>
              <div className="mt-3 flex items-center gap-3"><Mail className="w-4 h-4" /><span className="text-sm">info@balajiglobalacademy.in</span></div>
              <div className="mt-3 flex items-center gap-3"><MapPin className="w-4 h-4" /><span className="text-sm">Mainpuri, Uttar Pradesh</span></div>
            </div>
            <div className="pt-5 border-t border-white/10">
              <div className="text-xs uppercase tracking-widest text-[color:var(--secondary)] font-semibold">Follow us</div>
              <div className="mt-3 flex gap-2">
                {[Instagram, Facebook, Youtube].map((I, i) => (
                  <a key={i} className="w-10 h-10 rounded-full glass-dark flex items-center justify-center hover:bg-[color:var(--secondary)] hover:text-black transition">
                    <I className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[color:var(--dark)] text-white/80 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo.url} className="w-12 h-12 rounded-full ring-2 ring-white/10" alt="" />
              <div>
                <div className="font-display font-bold text-white text-lg">Balaji Global Academy</div>
                <div className="text-xs text-white/60">CBSE • Mainpuri • Since 2016</div>
              </div>
            </div>
            <p className="mt-5 text-sm max-w-md text-white/60">
              A modern global school preparing students for the future through
              CBSE excellence, technology-driven learning and value-based education.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Youtube].map((I, i) => (
                <a key={i} className="w-10 h-10 rounded-full glass-dark flex items-center justify-center hover:bg-[color:var(--secondary)] hover:text-black transition">
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-white font-display font-semibold mb-4">Quick Links</div>
            <ul className="space-y-2 text-sm">
              {NAV.map(n => <li key={n.href}><a href={n.href} className="hover:text-[color:var(--secondary)] transition">{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="text-white font-display font-semibold mb-4">Our Branches</div>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Ahirwa, Fardpur Road, Mainpuri</li>
              <li>Balaji Puram, Mainpuri</li>
              <li>Near DIET, G.T Road, Bhongaon</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Balaji Global Academy. Managed by SRK Memorial Jan Sewa Trust.</div>
          <div>CBSE Affiliation No. 2133437</div>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <About />
        <Principal />
        <WhyChoose />
        <Academics />
        <Facilities />
        <SmartEducation />
        <StudentLifeReal />
        <Achievements />
        <Gallery />
        <Admission />
        <NoticeEvents />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
