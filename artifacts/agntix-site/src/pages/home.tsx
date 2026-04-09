import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronRight, Menu, Star, X, Linkedin } from 'lucide-react';
import { SiFacebook, SiX, SiInstagram } from 'react-icons/si';

import heroImg from "@assets/image_1775721856278.png";
import blogImg1 from "@assets/image_1775721860794.png";
import footerImg from "@assets/image_1775721863047.png";
import teamImg from "@assets/image_1775721939297.png";
import caseStudiesImg from "@assets/image_1775721940384.png";
import servicesImg from "@assets/image_1775721941950.png";
import aboutImg from "@assets/image_1775721945508.png";

import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";
import team3 from "@/assets/team-3.png";
import team4 from "@/assets/team-4.png";
import portfolio1 from "@/assets/portfolio-1.png";
import portfolio2 from "@/assets/portfolio-2.png";
import portfolio3 from "@/assets/portfolio-3.png";

import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 300]);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Agntix",
    "url": "https://agntix.vercel.app",
    "logo": "https://agntix.vercel.app/logo.png",
    "description": "World-class creative digital marketing agency.",
    "sameAs": [
      "https://facebook.com/agntix",
      "https://twitter.com/agntix",
      "https://linkedin.com/company/agntix",
      "https://instagram.com/agntix"
    ]
  };

  return (
    <div className="bg-background min-h-screen text-foreground font-sans overflow-x-hidden">
      <Helmet>
        <title>Agntix | World-Class Digital Marketing Agency</title>
        <meta name="description" content="Agntix is a premium digital marketing agency specializing in SEO, Branding, Web Design, and Content Creation." />
        <link rel="canonical" href="https://agntix.vercel.app/" />
        <meta property="og:title" content="Agntix | World-Class Digital Marketing Agency" />
        <meta property="og:description" content="Premium digital marketing, branding, and web design for modern forward-thinking businesses." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://agntix.vercel.app/" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* HEADER */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-border py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <button onClick={() => scrollTo('hero')} className="text-2xl font-display font-bold tracking-tighter" data-testid="nav-logo">
            Agntix<span className="text-primary">.</span>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => scrollTo('services')} className="hover:text-primary transition-colors" data-testid="nav-services">Services</button>
            <button onClick={() => scrollTo('work')} className="hover:text-primary transition-colors" data-testid="nav-work">Work</button>
            <button onClick={() => scrollTo('about')} className="hover:text-primary transition-colors" data-testid="nav-about">About</button>
            <button onClick={() => scrollTo('team')} className="hover:text-primary transition-colors" data-testid="nav-team">Team</button>
            <Button onClick={() => scrollTo('contact')} className="bg-foreground text-background hover:bg-primary hover:text-foreground rounded-none px-6 py-6" data-testid="nav-cta">
              Let's Talk
            </Button>
          </nav>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="btn-mobile-menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border p-6 flex flex-col gap-4">
            <button onClick={() => scrollTo('services')} className="text-left text-lg font-medium">Services</button>
            <button onClick={() => scrollTo('work')} className="text-left text-lg font-medium">Work</button>
            <button onClick={() => scrollTo('about')} className="text-left text-lg font-medium">About</button>
            <button onClick={() => scrollTo('team')} className="text-left text-lg font-medium">Team</button>
            <Button onClick={() => scrollTo('contact')} className="w-full mt-4 bg-primary text-foreground rounded-none">Let's Talk</Button>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="hero" className="pt-32 pb-20 md:pt-40 md:pb-32 container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-foreground text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Best-in-class Digital Agency
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
              We create <span className="text-primary italic font-serif pr-2">digital</span> experiences that matter.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Transforming bold ideas into world-class brands. We specialize in digital marketing, branding, and high-performance web design.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-foreground hover:bg-primary/90 rounded-none text-lg px-8 h-14" onClick={() => scrollTo('work')} data-testid="btn-hero-work">
                View Our Work <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-background overflow-hidden"><img src={team1} alt="User" className="w-full h-full object-cover" /></div>
                  <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-background overflow-hidden"><img src={team2} alt="User" className="w-full h-full object-cover" /></div>
                  <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-background flex items-center justify-center text-xs font-bold">+1k</div>
                </div>
                <div>
                  <div className="flex text-primary">
                    <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-sm font-medium">4.9/5 Average Rating</span>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative h-[500px] md:h-[700px] w-full">
            <div className="absolute inset-0 bg-primary/10 -rotate-3 rounded-none border border-border"></div>
            <img src={heroImg} alt="Creative Director" className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-none" style={{ y: yHero }} />
          </motion.div>
        </section>

        {/* MARQUEE */}
        <section className="bg-foreground text-background py-10 border-y border-border/20 overflow-hidden">
          <div className="marquee-container">
            <div className="marquee-content flex gap-12 items-center text-3xl md:text-5xl font-display font-bold uppercase tracking-wider">
              {['SEO Marketing', 'Web Design', 'Branding', 'Content Creation', 'Social Media', 'UI/UX Design', 'Development', 'Email Marketing', 'SEO Marketing', 'Web Design', 'Branding', 'Content Creation', 'Social Media', 'UI/UX Design', 'Development', 'Email Marketing'].map((text, i) => (
                <div key={i} className="flex items-center gap-12">
                  <span className={i % 2 !== 0 ? "text-primary" : "text-background"}>{text}</span>
                  <Star className="w-8 h-8 text-primary" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT / PROCESS */}
        <section id="about" className="py-24 container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img src={aboutImg} alt="Our Creative Process" className="w-full h-auto object-cover grayscale" loading="lazy" />
              <div className="absolute -bottom-8 -right-8 bg-primary text-foreground p-8 max-w-xs shadow-2xl">
                <h3 className="font-display text-4xl font-bold mb-2">125+</h3>
                <p className="text-sm font-medium uppercase tracking-widest">Projects Completed Worldwide</p>
              </div>
            </div>
            <div>
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">The Process</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">How we turn visions into reality.</h3>
              
              <div className="space-y-8">
                {[
                  { title: "Research & Strategy", desc: "We dive deep into your industry to uncover insights and build a robust foundation." },
                  { title: "Ideation & Design", desc: "Crafting visually stunning aesthetics and user experiences that resonate with your audience." },
                  { title: "Development & Launch", desc: "Bringing the design to life with clean code, seamless performance, and scalable architecture." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="shrink-0 w-12 h-12 rounded-none bg-foreground text-background flex items-center justify-center font-display font-bold text-xl">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES (Accordion style) */}
        <section id="services" className="bg-foreground text-background py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-16">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Our Expertise</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold">Services designed to elevate your brand.</h3>
            </div>

            <Accordion type="single" collapsible className="w-full border-t border-border/20">
              {[
                { title: "Digital Marketing", content: "Comprehensive strategies including SEO, SEM, and performance marketing to drive targeted traffic." },
                { title: "Brand Identity", content: "Logo design, visual systems, and brand guidelines that communicate your unique value proposition." },
                { title: "Web Design & UI/UX", content: "High-converting, accessible, and stunning digital interfaces tailored to your users' needs." },
                { title: "Content Creation", content: "Engaging copywriting, photography, and video production to tell your story effectively." },
                { title: "Web Development", content: "Robust, scalable, and secure modern web applications built on cutting-edge technologies." }
              ].map((service, i) => (
                <AccordionItem value={`item-${i}`} key={i} className="border-b border-border/20">
                  <AccordionTrigger className="text-2xl md:text-4xl font-display hover:text-primary transition-colors py-8 data-[state=open]:text-primary" data-testid={`accordion-${i}`}>
                    <span className="text-primary text-lg font-mono mr-6">0{i + 1}</span> {service.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg md:text-xl pb-8 pl-12 md:pl-20 max-w-3xl">
                    {service.content}
                    <div className="mt-6">
                      <Button variant="link" className="text-primary p-0 hover:text-white h-auto text-lg" data-testid={`btn-service-${i}`}>
                        Learn More <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* PORTFOLIO / CASE STUDIES */}
        <section id="work" className="py-24 container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Selected Work</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold">Our recent projects.</h3>
            </div>
            <Button variant="outline" className="border-foreground text-foreground hover:bg-foreground hover:text-background rounded-none">
              View All Projects
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: portfolio1, title: "Lumina E-Commerce", cat: "Web Design & Dev" },
              { img: portfolio2, title: "FitPulse App", cat: "UI/UX Design" },
              { img: portfolio3, title: "Nexus Campaign", cat: "Digital Marketing" }
            ].map((work, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden relative aspect-[4/3] mb-6">
                  <img src={work.img} alt={work.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-foreground text-background w-16 h-16 rounded-full flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-300">
                      <ArrowRight />
                    </div>
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{work.title}</h4>
                <p className="text-muted-foreground uppercase tracking-wider text-sm">{work.cat}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* STATS */}
        <section className="bg-primary text-foreground py-20">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-foreground/20">
            <div>
              <div className="text-5xl md:text-7xl font-display font-bold mb-2">95<span className="text-3xl">%</span></div>
              <p className="font-medium uppercase tracking-widest text-sm">Client Satisfaction</p>
            </div>
            <div>
              <div className="text-5xl md:text-7xl font-display font-bold mb-2">125<span className="text-3xl">+</span></div>
              <p className="font-medium uppercase tracking-widest text-sm">Projects Done</p>
            </div>
            <div>
              <div className="text-5xl md:text-7xl font-display font-bold mb-2">24<span className="text-3xl">+</span></div>
              <p className="font-medium uppercase tracking-widest text-sm">Countries Served</p>
            </div>
            <div>
              <div className="text-5xl md:text-7xl font-display font-bold mb-2">10<span className="text-3xl">Y</span></div>
              <p className="font-medium uppercase tracking-widest text-sm">Years Experience</p>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="py-24 container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">The Minds Behind Agntix</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Meet our creative experts.</h3>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { img: team1, name: "Sarah Jenkins", role: "Creative Director" },
              { img: team2, name: "Marcus Chen", role: "Lead Developer" },
              { img: team3, name: "Elena Rodriguez", role: "UI/UX Designer" },
              { img: team4, name: "David Kim", role: "Marketing Strategist" }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-square mb-6 overflow-hidden bg-muted relative">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center gap-4">
                    <Linkedin className="text-white hover:text-primary cursor-pointer w-5 h-5" />
                    <SiX className="text-white hover:text-primary cursor-pointer w-5 h-5" />
                  </div>
                </div>
                <h4 className="text-xl font-bold">{member.name}</h4>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BLOG / INSIGHTS */}
        <section className="bg-muted py-24">
          <div className="container mx-auto px-6">
             <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Insights</h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold">Latest from the blog.</h3>
              </div>
              <Button variant="link" className="text-foreground p-0 hover:text-primary h-auto text-lg">
                Read All Articles <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="group cursor-pointer">
                <div className="aspect-[16/9] overflow-hidden mb-6">
                  <img src={blogImg1} alt="Future of Web Design" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="flex gap-4 text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                  <span>Design</span>
                  <span>•</span>
                  <span>Oct 12, 2023</span>
                </div>
                <h4 className="text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors">The Future of Web Design: What to Expect in 2024</h4>
                <p className="text-muted-foreground line-clamp-2">Explore the upcoming trends that will shape the digital landscape and how to implement them in your next project.</p>
              </div>

              <div className="flex flex-col gap-8 justify-between">
                {[
                  { title: "Mastering SEO: A Complete Guide for Modern Brands", cat: "Marketing", date: "Sep 28, 2023" },
                  { title: "Why Typography Matters More Than Ever", cat: "Branding", date: "Sep 15, 2023" },
                  { title: "Building High-Converting Landing Pages", cat: "Development", date: "Aug 30, 2023" }
                ].map((post, i) => (
                  <div key={i} className="group cursor-pointer border-b border-border pb-8 last:border-0 last:pb-0">
                    <div className="flex gap-4 text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">
                      <span>{post.cat}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    <h4 className="text-xl md:text-2xl font-display font-bold group-hover:text-primary transition-colors">{post.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer id="contact" className="bg-foreground text-background pt-24 pb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 mb-24 border-b border-background/20 pb-24">
            <div>
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">Ready to start a <br/>project?</h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-md">Join our newsletter to stay up to date on features and releases.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md">
                <Input type="email" placeholder="Enter your email" className="bg-background/10 border-background/20 text-background placeholder:text-background/50 h-14 rounded-none focus-visible:ring-primary" />
                <Button className="h-14 px-8 rounded-none bg-primary text-foreground hover:bg-primary/90 font-bold" data-testid="btn-subscribe">Subscribe</Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 md:justify-self-end">
              <div>
                <h4 className="text-lg font-bold mb-6 text-primary">Company</h4>
                <ul className="space-y-4">
                  <li><button onClick={() => scrollTo('about')} className="hover:text-primary transition-colors">About Us</button></li>
                  <li><button onClick={() => scrollTo('work')} className="hover:text-primary transition-colors">Our Work</button></li>
                  <li><button onClick={() => scrollTo('team')} className="hover:text-primary transition-colors">Team</button></li>
                  <li><button className="hover:text-primary transition-colors">Careers</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-6 text-primary">Services</h4>
                <ul className="space-y-4">
                  <li><button className="hover:text-primary transition-colors">Digital Marketing</button></li>
                  <li><button className="hover:text-primary transition-colors">Branding</button></li>
                  <li><button className="hover:text-primary transition-colors">Web Design</button></li>
                  <li><button className="hover:text-primary transition-colors">Development</button></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-3xl font-display font-bold">Agntix<span className="text-primary">.</span></div>
            
            <div className="flex gap-6">
              <a href="#" className="text-background/60 hover:text-primary transition-colors"><SiFacebook size={20} /></a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors"><SiX size={20} /></a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors"><SiInstagram size={20} /></a>
            </div>

            <p className="text-background/60 text-sm">© {new Date().getFullYear()} Agntix. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
