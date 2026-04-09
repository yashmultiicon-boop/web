import React, { useRef, Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Menu, X, Linkedin, Mail,
  Twitter, Instagram, Facebook, MoveRight,
  TrendingUp, Globe, Layers, Zap, BarChart2, Users
} from 'lucide-react';

import { HeroScene, ServicesScene, GlobeScene } from '../components/ThreeScene';

import heroImg from "@assets/image_1775721856278.png";
import aboutImg from "@assets/image_1775721945508.png";
import blogImg1 from "@assets/image_1775721860794.png";

import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";
import team3 from "@/assets/team-3.png";
import team4 from "@/assets/team-4.png";
import portfolio1 from "@/assets/portfolio-1.png";
import portfolio2 from "@/assets/portfolio-2.png";
import portfolio3 from "@/assets/portfolio-3.png";

/* ─── tiny helpers ─── */
const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

/* ─── fade-up animation preset ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }
  })
};

/* ─── Section heading component ─── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-foreground/50 mb-5">
      <span className="w-6 h-px bg-primary block" />
      {children}
    </span>
  );
}

/* ─── Animated counter ─── */
function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, value);
      setCount(start);
      if (start >= value) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeService, setActiveService] = React.useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  React.useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const services = [
    { icon: TrendingUp, no: '01', title: 'SEO & Performance Marketing', desc: 'Data-driven strategies that put you in front of your ideal audience at exactly the right moment.' },
    { icon: Layers, no: '02', title: 'Brand Identity & Design', desc: 'From logo to full visual system — we build brands that are unmistakable and built to last.' },
    { icon: Globe, no: '03', title: 'Web Design & UI/UX', desc: 'Beautiful, high-converting digital interfaces grounded in user research and interaction design.' },
    { icon: Zap, no: '04', title: 'Content & Social Media', desc: 'Scroll-stopping content that builds communities, drives engagement, and tells your story.' },
    { icon: BarChart2, no: '05', title: 'Analytics & Growth', desc: "Deep insights and smart attribution so you know exactly what's working — and double down on it." },
    { icon: Users, no: '06', title: 'Email & Automation', desc: 'Precision campaigns and automated sequences that nurture, convert, and retain at scale.' },
  ];

  const works = [
    { img: portfolio1, cat: 'Brand Identity', title: 'Lumina — Rebranding a luxury e-commerce experience' },
    { img: portfolio2, cat: 'UI/UX Design', title: 'FitPulse — Designing the future of fitness tracking' },
    { img: portfolio3, cat: 'Digital Marketing', title: 'Nexus — 300% growth in 90 days via paid media' },
  ];

  const team = [
    { img: team1, name: 'Sarah Jenkins', role: 'Creative Director' },
    { img: team2, name: 'Marcus Chen', role: 'Lead Developer' },
    { img: team3, name: 'Elena Rodriguez', role: 'UI/UX Designer' },
    { img: team4, name: 'David Kim', role: 'Growth Strategist' },
  ];

  const posts = [
    { img: blogImg1, cat: 'Design', date: 'Dec 10, 2024', title: 'Simplicity is processing the obvious and adding meaningful.', author: 'Sarah Jenkins' },
    { cat: 'Marketing', date: 'Nov 28, 2024', title: 'Design can speak the language of art and force of commerce.', author: 'Marcus Chen' },
    { cat: 'Business', date: 'Nov 14, 2024', title: 'Simplicity is removing the excess and focusing on what truly matters.', author: 'Elena Rodriguez' },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Agntix",
    "url": "https://agntix.vercel.app",
    "description": "World-class digital marketing agency specializing in SEO, branding, web design, and content creation.",
    "sameAs": ["https://facebook.com/agntix","https://twitter.com/agntix","https://linkedin.com/company/agntix","https://instagram.com/agntix"]
  };

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Helmet>
        <title>Agntix — World-Class Digital Marketing Agency</title>
        <meta name="description" content="Agntix is a premium digital marketing agency specializing in SEO, branding, web design, and content creation. 95% client satisfaction, 125+ projects worldwide." />
        <link rel="canonical" href="https://agntix.vercel.app/" />
        <meta property="og:title" content="Agntix — World-Class Digital Marketing Agency" />
        <meta property="og:description" content="Premium digital marketing, branding, and web design for modern brands." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://agntix.vercel.app/" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* ═══════════════════════ NAV ═══════════════════════ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-background/80 backdrop-blur-xl border-b border-border/60 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button onClick={() => scrollTo('hero')} data-testid="nav-logo" className="flex items-center gap-1.5">
            <span className="text-xl font-heading font-bold tracking-tight">Agntix</span>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          </button>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {[['Services', 'services'], ['Work', 'work'], ['About', 'about'], ['Team', 'team'], ['Blog', 'blog']].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                data-testid={`nav-${id}`}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-full hover:bg-foreground/6 transition-all duration-200"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scrollTo('contact')}
              data-testid="nav-cta"
              className="group flex items-center gap-2 bg-foreground text-background px-5 py-2.5 text-sm font-semibold rounded-full hover:bg-primary hover:text-foreground transition-all duration-300"
            >
              Let's Talk
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} data-testid="btn-mobile-menu" aria-label="Toggle menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-2">
                {[['Services', 'services'], ['Work', 'work'], ['About', 'about'], ['Team', 'team'], ['Blog', 'blog'], ['Contact', 'contact']].map(([label, id]) => (
                  <button key={id} onClick={() => { scrollTo(id); setMobileOpen(false); }} className="text-left py-3 text-lg font-medium border-b border-border/40 last:border-0">
                    {label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ═══════════════════════ HERO ═══════════════════════ */}
        <section id="hero" ref={heroRef} className="relative min-h-screen grid md:grid-cols-2 overflow-hidden">
          {/* Left Panel */}
          <div className="relative flex flex-col justify-between pt-32 pb-16 px-8 md:px-14 lg:px-20 bg-background z-10">
            {/* Vertical side label */}
            <div className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 items-center gap-3 text-[10px] tracking-[0.25em] font-bold text-foreground/40 uppercase">
              <span className="w-8 h-px bg-border" />
              Follow Us
            </div>
            {/* Social sidebar */}
            <div className="hidden md:flex absolute left-4 bottom-24 flex-col items-center gap-5">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="text-foreground/40 hover:text-primary transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <motion.div initial="hidden" animate="visible" className="max-w-xl">
              <motion.div variants={fadeUp} custom={0} className="flex items-center gap-2 mb-8">
                <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.15em] uppercase bg-primary/15 text-foreground border border-primary/30 rounded-full px-3.5 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Best Marketing Agency
                </span>
              </motion.div>

              <motion.h1 variants={fadeUp} custom={1} className="text-[clamp(3rem,6vw,6.5rem)] font-heading font-bold leading-[0.95] tracking-tight mb-8">
                Digital<br />
                <span className="italic text-foreground/40">marketing</span><br />
                agency
              </motion.h1>

              <motion.p variants={fadeUp} custom={2} className="text-base md:text-lg text-foreground/60 leading-relaxed mb-10 max-w-sm">
                We build brands that move people. Strategy, design, and performance marketing — all under one roof.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollTo('work')}
                  data-testid="btn-hero-work"
                  className="group flex items-center gap-2.5 bg-foreground text-background px-7 py-4 text-sm font-bold rounded-full hover:bg-primary hover:text-foreground transition-all duration-300"
                >
                  Get in Touch
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button onClick={() => scrollTo('work')} className="text-sm font-semibold text-foreground/60 hover:text-foreground underline underline-offset-4 transition-colors">
                  View Projects
                </button>
              </motion.div>
            </motion.div>

            {/* Stats row */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }} className="grid grid-cols-2 gap-6 mt-auto pt-10">
              {[
                { value: '98%', label: 'Clients Satisfied and Repeating' },
                { value: '125+', label: 'Projects Completed in 24 Countries' },
              ].map((s, i) => (
                <div key={i}>
                  <div className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-1">{s.value}</div>
                  <p className="text-sm text-foreground/50 leading-snug">{s.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Vertical award label */}
            <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
              <div className="rotate-90 origin-left text-[9px] tracking-[0.3em] font-bold text-foreground/30 uppercase whitespace-nowrap ml-5">
                Award Winning Agency
              </div>
            </div>
          </div>

          {/* Right Panel — 3D Scene */}
          <div className="relative hidden md:block bg-[#0a0a0a] overflow-hidden">
            <Suspense fallback={<div className="w-full h-full bg-[#0a0a0a]" />}>
              <HeroScene />
            </Suspense>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-10 left-10 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 max-w-[200px] shadow-2xl"
            >
              <div className="text-xs font-bold tracking-widest uppercase text-primary mb-2">Say Hi!</div>
              <p className="text-base font-heading font-bold leading-snug text-white">World-class digital media agency.</p>
              <button className="mt-3 w-7 h-7 bg-primary text-foreground rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <ArrowUpRight size={14} />
              </button>
            </motion.div>

            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="absolute top-16 right-8 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="flex items-center gap-1 mb-1">
                {[1,2,3,4,5].map(s => <span key={s} className="text-primary text-sm">★</span>)}
              </div>
              <div className="text-xs font-semibold text-white">4.9/5 Rating</div>
            </motion.div>

            {/* Gradient bleed into left panel */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background/30 to-transparent pointer-events-none" />
          </div>

          {/* Mobile hero image strip */}
          <div className="md:hidden relative h-72 overflow-hidden">
            <img src={heroImg} alt="Agency" className="w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </section>

        {/* ═══════════════════════ MARQUEE ═══════════════════════ */}
        <div className="bg-[#0e0e0e] py-7 overflow-hidden border-y border-white/5">
          <div className="marquee-track">
            {Array(3).fill(['Product Marketing', 'SEO Strategy', 'Brand Identity', 'Web Design', 'Research Marketing', 'Website Marketing', 'Lifetime Growth', 'UI/UX Design', 'Email Campaigns', 'Social Media']).flat().map((t, i) => (
              <span key={i} className="flex items-center gap-5 shrink-0 pr-5">
                <span className={`text-sm font-bold tracking-widest uppercase ${i % 3 === 1 ? 'text-primary' : 'text-white/70'}`}>{t}</span>
                <span className="text-primary/50">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* ═══════════════════════ ABOUT ═══════════════════════ */}
        <section id="about" className="py-28 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-28 items-center">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                <img src={aboutImg} alt="Social marketing and advertising" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
              </div>

              {/* Stat overlay */}
              <div className="absolute -bottom-6 -right-6 bg-primary rounded-2xl p-7 shadow-2xl">
                <div className="text-4xl font-heading font-bold text-foreground mb-1">4.9<span className="text-2xl">/5</span></div>
                <div className="flex gap-0.5 mb-1">{[1,2,3,4,5].map(s => <span key={s} className="text-foreground/80 text-sm">★</span>)}</div>
                <div className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Average Rating</div>
              </div>

              {/* Second floating chip */}
              <div className="absolute -top-4 -left-4 bg-background border border-border rounded-xl px-5 py-4 shadow-lg">
                <div className="text-2xl font-heading font-bold">125+</div>
                <div className="text-xs text-foreground/50 font-semibold uppercase tracking-wider">Projects Done</div>
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <SectionLabel>About Our Agency</SectionLabel>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.05] tracking-tight mb-6">
                Social marketing &amp; <em className="not-italic border-b-4 border-primary">advertising.</em>
              </h2>
              <p className="text-foreground/60 text-lg leading-relaxed mb-10">
                We provide digital experience services to start up and small businesses. We help our clients succeed by creating brand identities, digital experiences, and print materials. Install any demo, plugin or template in a matter of seconds.
              </p>

              <button
                onClick={() => scrollTo('services')}
                data-testid="btn-more-about"
                className="group flex items-center gap-2.5 bg-primary text-foreground px-7 py-4 text-sm font-bold rounded-full hover:bg-foreground hover:text-background transition-all duration-300 mb-14"
              >
                More About Us
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Research', desc: 'Focused on understanding your business requirements, users and problems' },
                  { label: 'Ideation & design', desc: 'In this stage we work closely to come up with lots of solutions & finalize design' },
                  { label: 'Development', desc: 'I develop your product in Webflow and help you with maintaining it.' },
                ].map((step, i) => (
                  <div key={i} className="p-4 rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-colors">
                    <div className="w-8 h-8 rounded-full border-2 border-primary/30 flex items-center justify-center text-xs font-bold text-primary mb-3">0{i+1}</div>
                    <div className="text-sm font-bold mb-2">{step.label}</div>
                    <div className="text-xs text-foreground/50 leading-relaxed">{step.desc}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════ SERVICES ═══════════════════════ */}
        <section id="services" className="bg-[#0e0e0e] text-white py-28 relative overflow-hidden">
          {/* 3D floating shapes background */}
          <div className="absolute inset-0 pointer-events-none opacity-60">
            <Suspense fallback={null}>
              <ServicesScene />
            </Suspense>
          </div>
          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0e0e0e_80%)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div>
                <SectionLabel>Services</SectionLabel>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.05] tracking-tight">
                  Growing sales through<br />
                  <em className="not-italic text-foreground/50">exceptional</em> <span className="relative">services
                    <span className="absolute -bottom-1 left-0 right-0 h-1 bg-primary rounded-full" />
                  </span>
                </h2>
              </div>
              <button
                onClick={() => scrollTo('work')}
                data-testid="btn-all-services"
                className="group shrink-0 flex items-center gap-2 border border-white/20 text-white/70 hover:border-primary hover:text-primary px-6 py-3 rounded-full text-sm font-semibold transition-all"
              >
                All Services <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-white/8">
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className={`group flex items-center justify-between gap-6 py-7 cursor-pointer transition-all duration-300 ${activeService === i ? 'text-primary' : 'text-white/80 hover:text-white'}`}
                  onClick={() => setActiveService(activeService === i ? null : i)}
                  data-testid={`service-row-${i}`}
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <span className="text-[11px] font-bold text-primary/60 tracking-widest shrink-0">{s.no}</span>
                    <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-primary/15 transition-colors flex items-center justify-center shrink-0">
                      <s.icon size={18} className="text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl md:text-2xl font-heading font-bold tracking-tight truncate">{s.title}</h3>
                      <AnimatePresence>
                        {activeService === i && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                            className="text-sm text-white/50 mt-2 leading-relaxed"
                          >
                            {s.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <div className="shrink-0 w-10 h-10 rounded-full border border-white/15 group-hover:border-primary group-hover:bg-primary/10 flex items-center justify-center transition-all">
                    <ArrowUpRight size={16} className="text-white/40 group-hover:text-primary transition-colors" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ WORK ═══════════════════════ */}
        <section id="work" className="py-28 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <SectionLabel>Selected Work</SectionLabel>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.05] tracking-tight">
                Our exclusive <br /><em className="not-italic">Case studies</em>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button data-testid="btn-prev-work" className="w-11 h-11 rounded-full border border-border hover:border-foreground flex items-center justify-center transition-colors">
                <ArrowRight size={16} className="rotate-180" />
              </button>
              <button data-testid="btn-next-work" className="w-11 h-11 rounded-full border border-border hover:border-foreground flex items-center justify-center transition-colors">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {works.map((w, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group cursor-pointer"
                data-testid={`work-card-${i}`}
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-5 bg-muted">
                  <img src={w.img} alt={w.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/15 transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
                    <span className="inline-flex items-center gap-2 bg-primary text-foreground text-xs font-bold px-4 py-2 rounded-full">
                      View Case Study <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>
                <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-foreground/40 mb-2">{w.cat}</div>
                <h3 className="text-lg font-heading font-bold leading-snug group-hover:text-primary transition-colors">{w.title}</h3>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button data-testid="btn-all-work" className="group flex items-center gap-2.5 border border-border text-foreground px-8 py-4 text-sm font-bold rounded-full hover:bg-foreground hover:text-background transition-all duration-300">
              View All Projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </section>

        {/* ═══════════════════════ STATS STRIP ═══════════════════════ */}
        <div className="bg-[#0a0a0a] py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
            {/* Globe */}
            <div className="w-56 h-56 shrink-0 relative">
              <Suspense fallback={null}>
                <GlobeScene />
              </Suspense>
              <div className="absolute inset-0 rounded-full border border-primary/20 pointer-events-none" />
            </div>

            {/* Stats grid */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { val: 95, suffix: '%', label: 'Client Satisfaction' },
                { val: 125, suffix: '+', label: 'Projects Completed' },
                { val: 24, suffix: '+', label: 'Countries Served' },
                { val: 10, suffix: 'Y', label: 'Years of Experience' },
              ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="text-5xl md:text-6xl font-heading font-bold tracking-tight mb-2 text-primary">
                    <AnimatedNumber value={s.val} suffix={s.suffix} />
                  </div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-white/50">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Background grid lines */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage: 'linear-gradient(#c1ff72 1px, transparent 1px), linear-gradient(90deg, #c1ff72 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        </div>

        {/* ═══════════════════════ TEAM ═══════════════════════ */}
        <section id="team" className="py-28 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <SectionLabel>Team Member</SectionLabel>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.05] tracking-tight">
                Meet the<br />
                talented <em className="not-italic border-b-4 border-primary">team</em>
              </h2>
            </div>
            <button data-testid="btn-all-team" className="group shrink-0 flex items-center gap-2 border border-border hover:border-foreground px-6 py-3 rounded-full text-sm font-semibold transition-all">
              All Team Members <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group"
                data-testid={`team-card-${i}`}
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-5 bg-muted">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <div className="flex gap-2">
                      {[Linkedin, Twitter].map((Icon, j) => (
                        <a key={j} href="#" className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                          <Icon size={13} className="text-white" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-semibold">{member.name}</div>
                <div className="text-sm text-foreground/50">{member.role}</div>
                <div className="flex gap-2 mt-3">
                  {[Facebook, Twitter, Linkedin].map((Icon, j) => (
                    <a key={j} href="#" className="text-foreground/30 hover:text-primary transition-colors">
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════ BLOG ═══════════════════════ */}
        <section id="blog" className="bg-muted/60 py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <SectionLabel>Insights</SectionLabel>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.05] tracking-tight">
                  The latest<br />industry trends
                </h2>
              </div>
              <button data-testid="btn-all-posts" className="group shrink-0 flex items-center gap-2 border border-border bg-background hover:border-foreground px-6 py-3 rounded-full text-sm font-semibold transition-all">
                Read All Posts <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-border/60">
              {posts.map((post, i) => (
                <motion.article
                  key={i}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="group flex flex-col md:flex-row md:items-center gap-6 py-10 cursor-pointer"
                  data-testid={`blog-post-${i}`}
                >
                  <div className="shrink-0 md:w-48 text-sm text-foreground/50">
                    <div className="font-semibold text-foreground/70 mb-0.5">{post.author}</div>
                    <div>{post.date}</div>
                    <span className="inline-block mt-2 bg-primary/15 text-foreground/70 text-xs font-bold px-3 py-1 rounded-full">{post.cat}</span>
                  </div>

                  <h3 className="flex-1 text-2xl md:text-3xl font-heading font-bold leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  {post.img && (
                    <div className="shrink-0 w-full md:w-44 h-28 rounded-xl overflow-hidden bg-muted">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    </div>
                  )}
                  {!post.img && (
                    <div className="shrink-0 w-10 h-10 rounded-full border border-border group-hover:border-primary group-hover:bg-primary flex items-center justify-center transition-all">
                      <ArrowUpRight size={16} className="group-hover:text-foreground" />
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ CTA BAND ═══════════════════════ */}
        <section className="bg-[#0e0e0e] py-20 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(193,255,114,0.07),transparent_70%)]" />
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 mb-4">Call For Joining</p>
              <h2 className="text-5xl md:text-7xl font-heading font-bold text-white leading-[1.0] tracking-tight mb-8">
                Let's build something<br />
                <span className="text-primary">extraordinary.</span>
              </h2>
              <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">Ready to take your brand to the next level? We'd love to hear from you.</p>
              <button
                onClick={() => scrollTo('contact')}
                data-testid="btn-cta-band"
                className="group inline-flex items-center gap-3 bg-primary text-foreground px-9 py-5 text-base font-bold rounded-full hover:bg-white transition-all duration-300"
              >
                Start a Project
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════ FOOTER ═══════════════════════ */}
      <footer id="contact" className="bg-[#0a0a0a] text-white pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top grid */}
          <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-white/8">
            {/* Brand column */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-1.5 mb-5">
                <span className="text-xl font-heading font-bold">Agntix</span>
                <span className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                We are committed to helping you succeed, and we will work with you every step of the way.
              </p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-white/50">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            {/* Service col */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/40 mb-5">Service</h4>
              <ul className="space-y-3 text-sm text-white/60">
                {['UI/UX Design', 'Web Design', 'Branding', 'Webflow', 'Development'].map(l => (
                  <li key={l}><a href="#" className="hover:text-primary transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Company col */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/40 mb-5">Company</h4>
              <ul className="space-y-3 text-sm text-white/60">
                {['Home', 'Agency', 'Achievement', 'Webflow', 'Contact Us'].map(l => (
                  <li key={l}><a href="#" className="hover:text-primary transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Newsletter col */}
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/40 mb-5">Newsletter</h4>
              <p className="text-sm text-white/50 mb-5 leading-relaxed">Subscribe to our newsletter to get the latest news and updates.</p>
              <form onSubmit={e => e.preventDefault()} className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 bg-white/6 border border-white/12 rounded-full px-4 py-2.5">
                  <Mail size={14} className="text-white/40 shrink-0" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    data-testid="input-email"
                    className="bg-transparent text-sm text-white placeholder:text-white/30 outline-none flex-1 min-w-0"
                  />
                </div>
                <button
                  type="submit"
                  data-testid="btn-subscribe"
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-white transition-colors shrink-0"
                >
                  <MoveRight size={16} className="text-foreground" />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-8 text-sm text-white/30">
            <p>© 2025 Agntix. All Rights Reserved.</p>
            <div className="flex items-center gap-2">
              <Mail size={13} />
              <a href="mailto:agntix@gmail.com" className="hover:text-primary transition-colors">agntix@gmail.com</a>
            </div>
            <div className="flex gap-6 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
