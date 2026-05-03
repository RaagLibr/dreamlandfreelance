import { useState, useEffect } from "react";

const SERVICES = [
  {
    icon: "◈",
    title: "Web Design",
    desc: "Clean, responsive interfaces crafted with purpose — from wireframe to pixel-perfect reality.",
  },
  {
    icon: "⬡",
    title: "Frontend Development",
    desc: "React, Vue, or plain JS — fast, accessible, and built to scale without drama.",
  },
  {
    icon: "⬢",
    title: "Full-Stack Apps",
    desc: "End-to-end solutions: REST APIs, databases, auth, deployment — the whole stack.",
  },
  {
    icon: "◉",
    title: "Performance & SEO",
    desc: "Core Web Vitals, Lighthouse scores, and structured data that search engines love.",
  },
  {
    icon: "◎",
    title: "CMS Integration",
    desc: "WordPress, Sanity, Contentful — give your team editorial freedom without touching code.",
  },
  {
    icon: "◑",
    title: "Maintenance & Support",
    desc: "Ongoing retainers or one-off fixes. Your site stays healthy while you focus on the business.",
  },
];

const STACK = ["React", "Express.js", "Node.js", "Spring Boot", "MySQL", "Tailwind", "Figma", "AWS", ".Net"];

const PROJECTS = [
  {
    title: "Aura E-Commerce",
    category: "E-Commerce · React · Node.js",
    desc: "A full-stack fashion store with cart, auth, and Stripe payments. Loads in under 1s.",
    url: "https://example.com",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
    tags: ["React", "Node.js", "Stripe"],
  },
  {
    title: "Nomad Dashboard",
    category: "SaaS · Next.js · PostgreSQL",
    desc: "Analytics dashboard for remote teams. Real-time data, charts, and role-based access.",
    url: "https://example.com",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Next.js", "PostgreSQL", "Chart.js"],
  },
  {
    title: "Bloom Studio",
    category: "Branding · CMS · SEO",
    desc: "Portfolio site for a creative studio. Sanity CMS, 98 Lighthouse score, multilingual.",
    url: "https://example.com",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    tags: ["Next.js", "Sanity", "SEO"],
  },
  {
    title: "PulseHealth App",
    category: "Healthcare · React Native · API",
    desc: "Patient portal with appointment booking, prescriptions, and secure messaging.",
    url: "https://example.com",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    tags: ["React", "REST API", "AWS"],
  },
];

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/dreamlandfreelance/#",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@dreamlandfreelance.com",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "Phone",
    href: "tel:+919999999999",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];


const PROCESS = [
  { step: "01", title: "Discovery Call", desc: "We spend 30 minutes understanding your goals, audience, and constraints — no fluff, just clarity." },
  { step: "02", title: "Proposal & Quote", desc: "You get a clear scope, fixed price, and timeline within 24 hours. No hidden fees, ever." },
  { step: "03", title: "Design & Build", desc: "Weekly check-ins, staging previews, and real feedback loops — you're never in the dark." },
  { step: "04", title: "Launch & Handoff", desc: "Full deployment, training on your CMS, and 30 days of free post-launch support included." },
];

const TESTIMONIALS = [
  {
    name: "Priya Mehta",
    role: "Founder, Aura Fashion",
    text: "Dreamland Freelance delivered our e-commerce store 3 days ahead of schedule. Sales doubled in the first month. I couldn't recommend them more.",
    stars: 5,
  },
  {
    name: "Rahul Desai",
    role: "CTO, NomadHQ",
    text: "Incredibly detail-oriented team. The dashboard they built handles 50k daily users without a hiccup. Clean code, clear communication throughout.",
    stars: 5,
  },
  {
    name: "Sofia Mendes",
    role: "Creative Director, Bloom Studio",
    text: "They took our chaotic brand brief and turned it into a website that's gotten us featured in three design publications. Exceptional work.",
    stars: 5,
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "₹25,000",
    period: "one-time",
    desc: "Perfect for landing pages and small business sites.",
    features: ["Up to 5 pages", "Mobile responsive", "Contact form", "Basic SEO setup", "1 revision round", "7-day delivery"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Growth",
    price: "₹65,000",
    period: "one-time",
    desc: "Ideal for growing businesses that need more.",
    features: ["Up to 15 pages", "CMS integration", "Performance optimisation", "Advanced SEO", "3 revision rounds", "14-day delivery", "30-day support"],
    cta: "Most Popular",
    highlight: true,
  },
  {
    name: "Custom",
    price: "Let's talk",
    period: "",
    desc: "Full-stack apps, SaaS platforms, and complex builds.",
    features: ["Unlimited pages", "Custom backend & API", "Auth & payments", "Dedicated project manager", "Ongoing retainer option", "Priority support"],
    cta: "Book a Call",
    highlight: false,
  },
];

const FAQS = [
  { q: "How long does a typical project take?", a: "A landing page takes 5–7 days. A multi-page business site takes 2–3 weeks. Full-stack apps are scoped individually during our discovery call." },
  { q: "Do you work with clients outside India?", a: "Absolutely. About 40% of our clients are based internationally. We work across time zones and handle payments in INR, USD, and EUR." },
  { q: "What do you need from me to get started?", a: "A brief call, your brand assets (logo, colors), and any inspiration sites you like. We take it from there — no lengthy forms or briefs required." },
  { q: "Do you offer ongoing maintenance?", a: "Yes. We offer monthly retainer packages starting at ₹8,000/month that cover updates, security patches, performance monitoring, and priority support." },
  { q: "Will I own the code and assets?", a: "100%. On project completion you get full ownership of all source code, design files, and hosting credentials. No lock-in." },
  { q: "What if I'm not happy with the result?", a: "Every package includes revision rounds. If something isn't right, we fix it — that's a promise, not a policy." },
];

const NAV_LINKS = ["Work", "Services", "Pricing", "About", "Contact"];

export default function FreelancerHome() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    setTimeout(() => setVisible(true), 80);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#0a0a0a", color: "#f0ece4", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=Playfair+Display:ital@1&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .nav-link { color: #9e9a93; text-decoration: none; font-size: 14px; letter-spacing: 0.04em; transition: color 0.2s; }
        .nav-link:hover { color: #f0ece4; }
        .btn-primary { display: inline-block; padding: 14px 32px; background: #22d3ee; color: #0a0a0a; font-size: 14px; font-weight: 500; letter-spacing: 0.04em; text-decoration: none; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s; }
        .btn-primary:hover { background: #67e8f9; transform: translateY(-1px); }
        .btn-outline { display: inline-block; padding: 13px 31px; background: transparent; color: #f0ece4; font-size: 14px; font-weight: 400; letter-spacing: 0.04em; text-decoration: none; border: 1px solid rgba(240,236,228,0.25); cursor: pointer; transition: border-color 0.2s, transform 0.15s; }
        .btn-outline:hover { border-color: rgba(240,236,228,0.6); transform: translateY(-1px); }
        .service-card { background: #111; border: 1px solid #1e1e1e; padding: 32px 28px; transition: border-color 0.2s, transform 0.2s; cursor: default; }
        .service-card:hover { border-color: #333; transform: translateY(-3px); }
        .work-card { display: block; text-decoration: none; color: inherit; background: #111; border: 1px solid #1e1e1e; overflow: hidden; transition: border-color 0.25s, transform 0.25s; }
        .work-card:hover { border-color: #22d3ee; transform: translateY(-4px); }
        .work-card:hover .work-img { transform: scale(1.04); }
        .work-card:hover .work-arrow { opacity: 1; transform: translate(0,0); }
        .work-img { width: 100%; height: 220px; object-fit: cover; display: block; transition: transform 0.5s ease; }
        .work-arrow { opacity: 0; transform: translate(-4px, 4px); transition: opacity 0.2s, transform 0.2s; color: #22d3ee; font-size: 20px; }
        .social-btn { display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border: 1px solid #2a2a2a; color: #9e9a93; text-decoration: none; transition: border-color 0.2s, color 0.2s, transform 0.15s; }
        .social-btn:hover { border-color: #22d3ee; color: #22d3ee; transform: translateY(-2px); }
        .tag { display: inline-block; padding: 6px 14px; border: 1px solid #2a2a2a; font-size: 12px; color: #9e9a93; letter-spacing: 0.06em; }
        .fade-up { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-up.in { opacity: 1; transform: translateY(0); }

        .process-card { border-left: 1px solid #1e1e1e; padding: 0 0 0 28px; transition: border-color 0.2s; }
        .process-card:hover { border-color: #22d3ee; }
        .pricing-card { background: #111; border: 1px solid #1e1e1e; padding: 36px 32px; transition: border-color 0.2s, transform 0.2s; }
        .pricing-card.featured { border: 2px solid #22d3ee; position: relative; }
        .pricing-card:hover { transform: translateY(-4px); }
        .feat-item::before { content: "✓"; color: #22d3ee; margin-right: 10px; font-size: 12px; }
        .faq-item { border-bottom: 1px solid #1a1a1a; }
        .faq-btn { width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 22px 0; display: flex; justify-content: space-between; align-items: center; color: #f0ece4; font-size: 15px; font-family: inherit; font-weight: 400; }
        .faq-btn:hover { color: #22d3ee; }
        .testimonial-card { background: #111; border: 1px solid #1e1e1e; padding: 32px 28px; }
        .whatsapp-fab { position: fixed; bottom: 32px; right: 32px; width: 56px; height: 56px; background: #25D366; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; z-index: 200; box-shadow: 0 4px 20px rgba(37,211,102,0.35); transition: transform 0.2s, box-shadow 0.2s; }
        .whatsapp-fab:hover { transform: scale(1.1); box-shadow: 0 6px 28px rgba(37,211,102,0.5); }
        @media (max-width: 768px) {
          .process-grid { grid-template-columns: 1fr !important; }
          .pricing-grid { grid-template-columns: 1fr !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .whatsapp-fab { bottom: 20px; right: 20px; }
        }
        @media (max-width: 768px) {
          .hero-title { font-size: clamp(36px, 10vw, 72px) !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .work-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .stack-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .cta-row { flex-direction: column !important; align-items: flex-start !important; }
          .mobile-menu { display: flex !important; }
          .desktop-nav { display: none !important; }
          .social-row { gap: 16px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #1a1a1a" : "1px solid transparent",
        transition: "all 0.3s",
      }}>
        <a href="#" style={{ display: "flex", alignItems: "center" }}>
          <img src="data:image/png;base64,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" alt="Dreamland Freelance" style={{ height: 40, width: 40, objectFit: "contain" }} />
        </a>
        <div className="desktop-nav" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
          <a href="#contact" className="btn-primary" style={{ padding: "9px 22px", fontSize: 13 }}>Hire Me</a>
        </div>
        <button
          className="mobile-menu"
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5 }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => <span key={i} style={{ display: "block", width: 24, height: 1.5, background: "#f0ece4", transition: "all 0.2s" }} />)}
        </button>
      </nav>

      {/* MOBILE DROPDOWN */}
      {menuOpen && (
        <div style={{ position: "fixed", top: 64, left: 0, right: 0, zIndex: 99, background: "#0e0e0e", borderBottom: "1px solid #1e1e1e", padding: "24px 40px", display: "flex", flexDirection: "column", gap: 20 }}>
          {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{ fontSize: 16 }} onClick={() => setMenuOpen(false)}>{l}</a>)}
          <a href="#contact" className="btn-primary" style={{ width: "fit-content" }} onClick={() => setMenuOpen(false)}>Hire Me</a>
        </div>
      )}

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 40px 80px", position: "relative", paddingTop: 64 }}>
        <div style={{ position: "absolute", top: "18%", right: "6%", width: 320, height: 320, background: "radial-gradient(circle, rgba(201,242,100,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className={`fade-up ${visible ? "in" : ""}`} style={{ maxWidth: 900 }}>
          <p style={{ fontSize: 13, letterSpacing: "0.14em", color: "#9e9a93", marginBottom: 28, textTransform: "uppercase" }}>
            Available for Projects · dreamlandfreelance
          </p>
          <h1 className="hero-title" style={{
            fontSize: "clamp(48px, 8vw, 96px)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: 36,
            color: "#f0ece4",
          }}>
            I build websites<br />
            <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>people love</span>{" "}
            to use.
          </h1>
          <p style={{ fontSize: 18, fontWeight: 300, color: "#9e9a93", maxWidth: 520, lineHeight: 1.7, marginBottom: 48 }}>
            Freelance web developer crafting fast, clean, and scalable digital experiences — from design to deployment.
          </p>
          <div className="cta-row" style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <a href="#work" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-outline">Let's Talk</a>
          </div>
        </div>

        {/* scroll indicator */}
        <div style={{ position: "absolute", bottom: 36, right: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ width: 1, height: 56, background: "linear-gradient(to bottom, transparent, #444)" }} />
          <span style={{ fontSize: 11, letterSpacing: "0.1em", color: "#555", textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>What I Do</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
              Services I <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>offer</span>
            </h2>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1 }}>
            {SERVICES.map((s, i) => (
              <div key={i} className="service-card">
                <div style={{ fontSize: 22, color: "#22d3ee", marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 500, marginBottom: 12, color: "#f0ece4" }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#6e6b65", lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 20 }}>
            <div>
              <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>Portfolio</p>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
                Selected <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>work</span>
              </h2>
            </div>
            <span style={{ fontSize: 13, color: "#555" }}>{PROJECTS.length} projects</span>
          </div>
          <div className="work-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {PROJECTS.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className="work-card">
                <div style={{ overflow: "hidden" }}>
                  <img src={p.img} alt={p.title} className="work-img" loading="lazy" />
                </div>
                <div style={{ padding: "24px 28px 28px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <p style={{ fontSize: 11, letterSpacing: "0.1em", color: "#555", textTransform: "uppercase", marginBottom: 6 }}>{p.category}</p>
                      <h3 style={{ fontSize: 20, fontWeight: 400, color: "#f0ece4", letterSpacing: "-0.01em" }}>{p.title}</h3>
                    </div>
                    <span className="work-arrow">↗</span>
                  </div>
                  <p style={{ fontSize: 14, color: "#6e6b65", lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontSize: 11, padding: "4px 10px", border: "1px solid #2a2a2a", color: "#666", letterSpacing: "0.05em" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* HOW I WORK */}
      <section id="process" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>How It Works</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
              Simple <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>process</span>
            </h2>
          </div>
          <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40 }}>
            {PROCESS.map((p, i) => (
              <div key={i} className="process-card">
                <p style={{ fontSize: 11, letterSpacing: "0.1em", color: "#22d3ee", marginBottom: 16, textTransform: "uppercase" }}>{p.step}</p>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: "#f0ece4", marginBottom: 12 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: "#6e6b65", lineHeight: 1.8 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a", background: "#0d0d0d" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>Social Proof</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
              What clients <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>say</span>
            </h2>
          </div>
          <div className="testimonials-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div style={{ display: "flex", gap: 3, marginBottom: 20 }}>
                  {Array(t.stars).fill(0).map((_, si) => (
                    <span key={si} style={{ color: "#22d3ee", fontSize: 14 }}>★</span>
                  ))}
                </div>
                <p style={{ fontSize: 15, color: "#9e9a93", lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: 20 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: "#f0ece4" }}>{t.name}</p>
                  <p style={{ fontSize: 12, color: "#555", marginTop: 4, letterSpacing: "0.04em" }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 64, textAlign: "center" }}>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>Transparent Pricing</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
              No surprises, just <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>value</span>
            </h2>
          </div>
          <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {PRICING.map((p, i) => (
              <div key={i} className={`pricing-card${p.highlight ? " featured" : ""}`}>
                {p.highlight && (
                  <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "#22d3ee", color: "#0a0a0a", fontSize: 11, fontWeight: 500, padding: "4px 16px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Most Popular
                  </div>
                )}
                <p style={{ fontSize: 12, letterSpacing: "0.1em", color: "#555", textTransform: "uppercase", marginBottom: 12 }}>{p.name}</p>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 300, color: "#f0ece4", letterSpacing: "-0.02em" }}>{p.price}</span>
                  {p.period && <span style={{ fontSize: 13, color: "#555", marginLeft: 8 }}>{p.period}</span>}
                </div>
                <p style={{ fontSize: 13, color: "#6e6b65", marginBottom: 28, lineHeight: 1.6 }}>{p.desc}</p>
                <div style={{ marginBottom: 32 }}>
                  {p.features.map((f, fi) => (
                    <div key={fi} className="feat-item" style={{ fontSize: 13, color: "#9e9a93", padding: "7px 0", borderBottom: "1px solid #1a1a1a", display: "flex", alignItems: "center" }}>{f}</div>
                  ))}
                </div>
                <a href="#contact" className={p.highlight ? "btn-primary" : "btn-outline"} style={{ display: "block", textAlign: "center", fontSize: 13, padding: "13px 0" }}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a", background: "#0d0d0d" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ marginBottom: 64, textAlign: "center" }}>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>Got Questions?</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 300, letterSpacing: "-0.02em" }}>
              Frequently <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>asked</span>
            </h2>
          </div>
          <div>
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item">
                <button className="faq-btn" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  <span style={{ color: "#22d3ee", fontSize: 20, lineHeight: 1, marginLeft: 16, flexShrink: 0, transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                </button>
                {openFaq === i && (
                  <p style={{ fontSize: 14, color: "#6e6b65", lineHeight: 1.85, paddingBottom: 22 }}>{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a" }}>
        <div className="about-grid" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>

          <div>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>About</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 300, letterSpacing: "-0.02em", marginBottom: 32 }}>
              Code with<br /><span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>intention</span>
            </h2>
            <p style={{ fontSize: 15, color: "#7a7570", lineHeight: 1.85, marginBottom: 20 }}>
              We're Dreamland Freelance — a freelance web development studio with 5+ years of experience turning ideas into products. I care about performance, accessibility, and interfaces that actually make sense to the humans using them.
            </p>
            <p style={{ fontSize: 15, color: "#7a7570", lineHeight: 1.85, marginBottom: 36 }}>
              I work with startups, agencies, and small businesses who want honest, quality work — no bloat, no buzzwords, just great software delivered on time.
            </p>
            <a href="#contact" className="btn-outline" style={{ fontSize: 13 }}>Get in Touch →</a>
          </div>
          <div>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 24 }}>Tech Stack</p>
            <div className="stack-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {STACK.map(t => (
                <div key={t} className="tag" style={{ textAlign: "center" }}>{t}</div>
              ))}
            </div>
            <div style={{ marginTop: 48, padding: "28px 0", borderTop: "1px solid #1e1e1e" }}>
              {[["Projects Delivered", "40+"], ["Years Experience", "5+"], ["Happy Clients", "30+"]].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #1a1a1a" }}>
                  <span style={{ fontSize: 13, color: "#6e6b65" }}>{label}</span>
                  <span style={{ fontSize: 22, fontWeight: 300, color: "#22d3ee" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" style={{ padding: "100px 40px", borderTop: "1px solid #1a1a1a", background: "#0d0d0d" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 20 }}>Let's Work Together</p>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 56px)", fontWeight: 300, letterSpacing: "-0.02em", marginBottom: 24 }}>
            Have a project in<br /><span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>mind?</span>
          </h2>
          <p style={{ fontSize: 15, color: "#6e6b65", lineHeight: 1.8, marginBottom: 48, maxWidth: 460, margin: "0 auto 48px" }}>
            I'm currently available for freelance work. Drop me a message and let's figure out what we can build together.
          </p>
          <a href="mailto:dreamlandfreelancers@gmail.com" className="btn-primary" style={{ fontSize: 15, padding: "16px 40px" }}>
            dreamlandfreelancers@gmail.com
          </a>

          {/* Social + Contact icons */}
          <div style={{ marginTop: 56, borderTop: "1px solid #1e1e1e", paddingTop: 48 }}>
            <p style={{ fontSize: 11, letterSpacing: "0.12em", color: "#444", textTransform: "uppercase", marginBottom: 24 }}>Find me on</p>
            <div className="social-row" style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} className="social-btn" title={s.label} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {s.svg}
                </a>
              ))}
            </div>
            <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
              <a href="tel:+919850016353" style={{ fontSize: 13, color: "#555", textDecoration: "none", letterSpacing: "0.04em", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#22d3ee"} onMouseLeave={e => e.target.style.color = "#555"}>
                +91 9850016353
              </a>
              <a href="mailto:dreamlandfreelancers@gmail.com" style={{ fontSize: 13, color: "#555", textDecoration: "none", letterSpacing: "0.04em", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#22d3ee"} onMouseLeave={e => e.target.style.color = "#555"}>
                dreamlandfreelancers@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "32px 40px", borderTop: "1px solid #1a1a1a", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <a href="#" style={{ display: "flex", alignItems: "center" }}>
          <img src="data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAIAAiUDASIAAhEBAxEB/8QAHAABAAEFAQEAAAAAAAAAAAAAAAcCAwQFBggB/8QAUBABAAIABAIECQcIBwYEBwAAAAECAwQFBhEyBxIhMRMiMzZBUXOxshU0UnKBk9EIFDdhcXSRoRZCVIKDweEjVWJ1s9JTY4SSJDVDRZSiwv/EABsBAQABBQEAAAAAAAAAAAAAAAAGAQIDBAUH/8QAOREBAAECBAMFBQcEAQUAAAAAAAECAwQFETESMnEGITM0wRMUQYGRIlFSYYKxwiNCcqHRFTVTYuH/2gAMAwEAAhEDEQA/APGQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD7wKxxZGDhdZWI1WzOixFJl96ktrgZKbR3L86dPDlXxbmWGb9MNFNZfOEtrmMnNPQwcXD6s9y2aZhkpuRUxx9t3vi1kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXqYfVnv4svL41MKe3Dm32rAyR3MVUcW7uds5OuoZOuYrh9WJmY4d/dPBvbaH4nHqL3RTlIxtvYNpjvvf4pd5fTa+C49V2rGH47cShuOx82r9VEfCUQ6vpfg6z4rk9QwOpaUt7oyUUrbsRrreH1bWaWJtcMuvl2Km5DmcSOEqFzHjhZbc+XfjYAUVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAV1gFMVlVFJZODg9aWfgZLrcOxfFEyw1XYpafwdvU++Ct6nRU0yZ/qrkaTb6K/2MsU4umHM+Ct6jwVvU6f5It9E+SLfRV9jKnvlDmPBW9R4K3qdNOkW+i+fJU/RPYye90ua8Fb1Hgrep0vyVP0Xz5L/4VPYye90ua8Hb1E4dvU6SdLn6Ki2mT9E9jKsYqlzs1n1PnCW8xNNtH9VjYuRtX+qtm3MMlN+mWrGViZe1fQsWpMehZMTDLFUSoH2YfFFwAAAAADKAZWJN3QxSLbXwOP8A4l/ilJOJhR4HuRz0Lea2X9pf4pSTieRSjBx/Rp6PMs3mffK+suE3fSOpZE24Y4XslzeHJZEm4uezmY7dIclnuhyeY55Wl3Mc8rTjTumFOwAoqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK6Xis9yhVWnH0iksvAztMOe3CmftbHL67gYXfk7W/v/6NRGVxbRxrwt+qJWGSK6qWGqzbr3dZhbrytO/Trz/ix+DIpvLJR36ViT/jR+DixfGIuR8WKcBYneP9y7eN65CO/SMT76Pwff6a6f8A7oxPvo/BxNKze9aR32nhCU7dA+9IjjOa0b7/ABP+xntVYm9r7ONdPyaOKoy7Cae3q4ddtZloLb0yM/8A2nE++j8Fu28MnPdpeJH+LH4NzmOhXduBEzfM6T2erGv/ANjV5roy3BlpmMTMad2erFt/2r6qMXG9P+mO3dyuvlrifnLH/pblJn/5biRHtY/Bdwt06TaeGJlczT9kVn/Nrszs3V8DjxtlbzHoriT/AJxDWZrRdTy3GcTKXmI9NOFo/kwzcvU7x/ptU2MHc5av9u2ymr6BmZiIztMK3qxazT+c9n824wtPwsbDjEwrUxKT3WrPGJRCychns5kMXwmTzOLgW9PUtw4/tj0q0Yv8ULbuWf8Ajr+qU8TR+McrCzOiz2+IwNudIHC9cDXMCLV7vzjCr2x+u1fw/gkjIYeT1LKUzOTxcPHwbxxrek8YlvWqbd6Psy4uIrxGDn+pHd9/wRbndHtHHxGlzeQtSZ8VM+e0SLVmYq5bV9DmvHxGK7hJhs4XNIq7plF2NgzWZ7Fi0cJdTqmmzSZ8VoczgTSZ7HPrtzS71m/FcMIVWjgpYmyAAAAygGViTh0Lea2X9pf4pSVfyKNehbzWy/tL/FKSr+RSjB+DT0eY5x5yvrLh94clkSbh57Jb3hyWRJuHns5uO3SLJOWHJ5jmWl3Mc8rTizumFOwAoqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK6TwUASzcDG6vpYuNPHFvPrtKmLcCe2eKszqtinSdXwBRcuZb5zhfXj3vfWNhVjC7ngXLfOcL68e978x/IpJ2f2ufL1eedu+bD/q/i5XXurWtkZbnzUUtbtSPuS0xSyId4Ysxa7bx1WkOXk1vimHL6pqXC8+M1FtU7eZgazj269u1o75i3W70cuXp1eg2MHTNLfahGTz9ZnFrFcT0YlY7ft9bnczg2wMWcO3CeHdMd0wuRmLet8xsXwtO3tmO6WvXVFXe3rVubfd8FhvNobm1DbeoRj5W83wLT/tsvafExI/yn9bRi2iuqieKme9ku2qLtE0VxrEvUm09T07c2j4eoZC/Gluy9LcOth2jvraPRK5qujVvSZ6rz70c7szO0twYecrN8TJ4kxTNYMTz09cR9KO+P4el6syf5rqWnYOcyuJXGwMfDjEw717rVmOMSk+CvU4u3pPNG7zjOMHcyu/E08k7T6IY3DovV63CrgNYyE4dp7HoTcWkxNbcKov3PpfVm0xVqYvC6OplWZcekTKKczhTWZ7GNPZLfarlepe3Y0mLXhaXErp0lMbNzihbAWMwADKAZWJOHQt5rZf2l/ilJWJ5FGvQt5rZf2l/ilJWJ5FKMH4NPR5jnHnK+suH3hyWRJuHnslveHJZEm4uezm47dIsk5YcnmeeVpdzHPK04s7phTsAKKgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALmW+c4X149735j+ReA8t85wvrx73vzH8jKS9n9rny9Xnnbvmw/wCr+Ljty8lkPbx5rph3LyWQ9vHmuz4/ZoZHvCL9a57NHfmbzWuezR35pRe7u9Kw/KpfYfBjbAAA9AfkwbovmsrmtqZvE61stWcfKcZ/+nM+PX7JmJ/vT6nn9v8Ao916+2t56XrMWmMPAx48N+vCt4t4/wDbM/bwbeBxHsL9Nfw+PRys6wMY7B12tO/eOsbfXb5vYGrZSL4U9iNd2adHC/ipfxqVxcvFqzFqzHGJieMTDid0ZOJrbsS7FWoqpeWZbiZor0ef9x5PqXt2ONzuH1bSlTduU6trdiOdWwureexFMVb4ZenZbf46IaWRVeOEqWi7QADKAZWJOHQt5rZf2l/ilJWJ5FG3Qt5rZf2l/ilJN/IpRg/Bp6PMc485X1n93D7w5LIk3Fz2S3vDksiTcPPZzcdukWScsOTzHPK0u5jnWnFndL6dgBRcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuZb5zhfXj3vfmP5F4Dy3znC+vHve/MfyP2JJ2f2ufL1eedu+bD/q/i47c3JZD28ea6Ydy8lkPbx5rtjH7NDI94RfrPPZo780t5rPPZo78yL3d3pWH5VIDG2AAAAHtLog1Sdb6MdDzt7dfEjKxg4k+mbYczSZn9vV4/avbhwImluxxH5J2enMbAz2RtMzbKZ+3V/VW9KzH84skbXMPjSydYev2uFoq/J4rj7XuuZXbcbRVP0nvhC28ct237EVa9hdW9uxNW8cHsv2Ii3Fh8L27Efx1Gkp1kt3WmHG40cLLa/mo4XlYcad0vp2AFFWUAysScOhbzWy/tL/ABSkrE8ijXoW81sv7S/xSkq/kUowfg09HmOcecr6y4feHJZEm4ueyW94clkSbh57Objt0iyTlhyeY55Wl3Mc8rTizumFOwAoqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuZb5zhfXj3vfmP5GXgPLfOcL68e977x/IpL2f2ufL1eedu+bD/q/i4/c3JZD28ea6Ydy8lkPbx57s+P2aGR7wi/WeezR35m81nns0d+ZF7u70rD8qkBjbAAAAD0F+R5mfH3Lk5nvjL4lY+8if8AJNms140sgL8kHEmN1a3hcY4WyNbcOPqvH4vQWrR4kpnlU64Kn5/u8h7T08OcXJ+/h/aEWbww/Fuh/c1PHsmjd9fEuh3c8ePdzcfHekWR1d0ODzsePLFZmfjx5YbgVbpzRygC1eygGViTh0Lea2X9pf4pSVieRRr0Lea2X9pf4pSVieRSjB+DT0eY5x5yvrLh94clkSbh57Jb3hyWRJuHns5uO3SLJeWHJ5jnlaXcxzytOLO6YU7ACioAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC5lvnOF9ePe9+Y/kZeA8t85wvrx73vvH8ikvZ/a58vV55275sP+r+Lj9y8lkPbx5rph3LyWQ9vHmuz4/ZoZHvCL9a57NHfmbzWuezR35kXu7vSsPyqQGNsAAAAJr/JD89tW/5bP/Uo9E6tyWedvyQ/PbVv+Wz/ANSj0Tq3JP7EyyjycdZeR9q/+71dI/ZG27+S6HN0c90ybu5Loc3Tz2c/MN3dyLaHB6hzywmbqHPLCR+rdO7fKALWRlAMrEnDoW81sv7S/wAUpKxPIo16FvNbL+0v8UpKxPIpRg/Bp6PMc485X1n93D7w5LIk3Fz2S3vDksiTcXPZzcdukWS8sOTzHOtLuY55WnFndMKdgBRUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcy3znC+vHve/MfyP2PAeW+c4X149735j+RlJez+1z5erzzt3zYf9X8XHbl5LIe3jzXTDuXksh7ePNdnx+zQyPeEX6z5SzR35m81nns0d+aUXu7vSsPyqQGNsAAAAJr/JD89tX/5bP/Uo9E6tyS8/fkgYUzuTXcfhPCmTw6fxvx//AJT/AKvPiWTLKO7Bx8/3eR9qp1zerpT+yON3z4l0Obonxrpf3fbxbod3Pbx7OfmG7vZFHdDh9Q55YTLz0+PLER+rdO7fKALV7KAZWJOHQt5rYHtL/FKSsTyKNehbzWy/tL/FKSsTyKUYPwaejzHOPOV9ZcPvDksiTcPPZLe8OSyJNw89nNx26RZLyw5PMc8rS7mOeVpxZ3TCnYAUVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXMt85wvrx73vzH8i8B5b5zhfXj3vfmP5FJez+1z5erzzt3zYf8AV/Fx25eSyHt4810w7l5LIe3jzXZ8fs0Mj3hF+tc9mjvzS3mtc9mjvzIvd3elYflUgMbYAAAAeh/yPcrNcruTOzXsvfL4VZ/ZGJM/FCZtZt4lkefksaf+Z9Gd85avbns7i4sT661itI/nSzutdxOFLJtgKfZ4OiPy1+ve8bzy57bN71Uffp9IiPRHO8cXxb9qH9y38eyUd5Y/ZftRJuLE43s42Pq70uyO3pEOUzs+PLGXszPG8rLhzumlGwAouZQDKxJw6FvNbL+0v8UpKxPIo16FvNbL+0v8UpKxPIpRg/Bp6PMc485X1lw+8OSyJNxc9kt7v5LIk3Fz2c3HbpFknLDk8xzytLuZ51pxZ3TCnYAUVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXMt85wvrx73vzH8i8B5b5zhfXj3vfmP5H7El7P7XPl6vPO3fNh/1fxcduXksh7ePNdMO5eSyHt4812fH7NDI94RfrPPZo780t5rXPZo780ovd3elYflUgMbYAACO2eEDsehvb87j6QtNyd8Pr5bAxPznM8e7qU7eE/tnq1+1fatzcriiN5YcTfpw9qq7XtTEz9Hq3o90qdv7C0fSb16mLl8pSMWPViTHWv/APtMsTceYiKW7W/zeNFMKe30OE3TnYitu1OrsxbtxTHweLYaKsRfm5VvM6/VwG8M1xm/aizXMXjeztd15zrWv2o71TF615RXGXNZemZTY4aYazFnjaVD7aeMvjmJFAAKsoBlYk4dC3mtl/aX+KUlYnkUa9C3mtl/aX+KUlX8ilGD8Gno8xzjzlfWXD7w5LIk3Fz2S1vDksiXcXPZzcdukWScsOTzHPK0u5nnlacWd0wp2AFFQfYrMvvUn1BqpFfg7eo8Hb1GimsKBX4Ox4O3qV0NYUCvwdvUeDspoawoFfg7Hg7K6GsKBX4Ox4OymhrCgV+DseDsaGsKBX4O3qfOpIawpH3hL4KgAAAAAAAAAAAAAAAAPvAHwV1pMqbRwmYFNXwAVXMt85wvrx73vvH8i8CZb5zhfXj3vfmPH+xSXs/tc+Xq887d82H/AFfxcduXksh7ePNdMe5KcaW7ER7vwJm1+xsY+O5z8jqiJhFGs89mjvzS6fWMrbr27GjvlLdbulGLlM6vSMPcp4WE+xDMrk7T6JW83hxgxFJ5p7f2Qx8Mw2IriZ0hjALV49L/AJOe1p0PbV9bzmH1c5qcVvTj30wI7ax9vGbfs6vqRP0P7IvuTVqahqGFMaRlr8b8e7HvHb1I/V6/4el6Txc5TBwuETEREO9lGF0n29fy/wCUI7V5lxU+52p35vSPWV7Wc7FMOe1GW7NSjx/GbncerxFbR1kYbk1Tr2tws3cZiO5x8oy+dYmYaHcGc697drks3frWntZ+p5mb2ntanEnjKN3q+KXoeFs8FKiQGBuAAMoBlYk4dC3mtl/aX+KUlYnkUa9C3mtl/aX+KUlX8ilGD8Gno8xzjzlfWXD7w5LIk3Dz2S3vDksiTcXPZzcdukWScsOTzHPK0u5jnlacWd0wp2FyleMra5h4kV74mSCWVgYHWnuZ2DkZtHcxMvnsHDnxsO8/wbHL67k8Pmy2LP7ODNRwfGWpd9r/AGwqrpkzHKrjSreirJwt0abXvyWYn7ar9d3aTHfkMz/Gv4s0Ra+9qTVifhRLX/JNvonyTf6LaRvDRv8Ad+a/jX8Sd4aN/u/Nfxr+Kulr8SzjxX4Jav5Kt9F8+S5+i2dt36RPdkM1/Gv4rVt16XPdkcz/ABr+Kmlr710VYr8EsD5Ln1PvyZPqZc7p03+xZj+NXz+lOm/2LMfxhT+l967XE/hlifJk+o+TJ9TL/pTpv9jzH8YP6U6b/Y8x/GD+l95rifwsX5Ln6J8lW+j/ACZcbq02O/JZj+NW123quR1rU65DAyuNS81m3G3Dh2LqabdU6RLHcuYi3TNVVPdDnb6XaI5WLjZC1ePYlLF0LxeyjTano3UrPisleFmIYLWZxVOmqOMbAmvoYto4S6TVMp4ObdjQ5ivVs0a6OF2bN3jhjgMbYAAAAAAAAAAAAAAFykcZW1UWtHdIpLOy2D1pYWNw8Lfh3daeBOLiTHDr24erioXTOq2mmYnWQBavXMt85wvrx73vfGzFZw+94FrM1mJieEx2w6eekLe8xwnc+pffS6uW5hTg+LijXXT1RntFkVzNZtzRVEcOu/56f8PV2t2ratkcbly8XtbsQnib73hic+49Qt+3Flj4m7NyYnlNazlv24jYvZrbuf2y5+D7MYjDzzx/t3Op6d1rT4rT4+n4eFE3xbVpWO+bTwhyeNresYvHwmp5uePqxZj3MLFxcXFt1sXEvefXa0y51eIonaEhtYC7TGlVToNR1HI5eJpluGPieuOWPt9P2OexcS+LiTiXnjaZ4zL5Str2itKza090RHGZbzS9qa1n5rMZb83w5/r4/i/y7/5MH27k90NyPZYenWqfq0Ts9hbGzeu4+Hm8/F8rpsTxm0xwvix6q/q/X73Rbc2bpGm2rmM9aM9mI7Yi8cMOs/V9P2uwnU6YdeEWiODew+CiJ4rv0cXH5xVMTRho+f8Aw6XTpyel5DCyeTwqYGXwa9WlKx2RDX6vrUVrMRdzOf1yIieF3L6trU248LujcxUUxpCP4fLKrlXFU2W4Na6/W8dw2q56cS09qnUNQteZ8ZpsfGm097j3781SlmDwUW4U4+JNrT2rEkzxl8akzq60RoAKKgAMoBlYk49C3mtl/aX+KUk4nkUbdCvmtl/aX+KUk4nkUowfg09HmOcecr6y4feHJZEm4ueyW94clkSbi57Objt0iyTlhymZ55WV7M88rLizul9OwrrhzbumFC5h24KQrKq2Xxa0m/V41jvmJWWfhY3izWZ744MBdMRGy2mZncAWr2boemZrWdXyulZGtbZnNYkYeFFrcIm0+uXeX6E99VjjOWyP/wCTDRdD0celDbsT/bsP3vZ+bwq+DnsdvLMutYq3VVXr3Sh3aTP8TluIot2YjSY174/Pq8h4/RHvLB8pgZOP/UQ1uY6Pdx4HlMPKx+zGh6f3BNa1sjLcebilrdrJiMtsW9tWvge0OMxG8R9P/qIMTaGsUnhauX+9hR/RXVfVgfeOq1HUuF58ZrZ1Xt5nNqtWolIaMViao17vo0ttr6tHdh4Vv2YsNbn8hm8jeKZvAthTbu7YmJ+2Ox1nyr/xsDXc1XOafekzxtWetX9XD/Tix126NPsti1iL01RFcRo5l2PQ/ETvTCie7wOJ7nHOq6LMXwO7sK//AJV4/ksw06XaerJmEa4W5H5Sn6uVpfD7mj13I1iluxvNPzNb4UdrE1qazhT+xJ64iaXnNmuqm5oiTcWBFbW7HF5+vC8pA3REdazgdS55R7ExpKd5dVrTDXgNN1wAAAAAAAAAAAAABcw61nvhbVVngQpLPy2Xy1uHXpM/bLa5XTtLvw6+DM/35aPCxer6WXhZyax3s1E0/GGrdornaXRYOj6FMeNlrT/i2/Fk00Tbnpylvvrfi5yuozEcyr5Tt9Jniuj7oadVi/P98/V0saHtj05O/wB9b8X35D2v/Y7/AH1vxcz8p2+kfKlvpK+0t/hhZ7tf/HP1l0ltD2z6Mpb7634rV9E27HdlbffW/FoPlS30j5Tt9I9pb/DCsYe/H98/WW8+RdAifmtp/wAW34ruDp+hYU8aafhT9aZt75c98pT9I+Up+kpFyiPhCs2L071T9Zdjl81lctXhl8DBwY9VKRX3LltW4f1nEzqU/SUW1G30l/vGjF/0/WdZdpi6xw/rMHM6zMxPjuTxM/af6zHxM3afSsqxMs1GX0x8G+zmq2tx8ZqcznLW49rAvjWn0rc2mWvVdmW9bw9NK5iYs2nvWpni+DHMtiI0AFFQAAAGUAysScehbzWy/tL/ABSkrE8ijXoV81sv7S/xSkm/kUowfg09HmOcecr6y4feHJZEm4eeyW94clkSbh57Objt0iyTlhyeY55Wl7Mc0rLizumFOw+8XwUVVRaYUgAADrOh39KO3P37D972jnZ/2UvF3Q7+lHbv79h+97Rzvkp/YlWQ+BX19HmXbfzlr/H1lwu6LTFLIf3bjWi9+9L+6eS6G93c91MfK7IojWEf6rmLdee1qZzNuPfLO1bnlqp70auTOr0OxTHCv/nFvXJOYtMdsscWayzcEDebIxPBa/h3/wCCzRtltu/g9Vpb9Urrc6VxLHiI4rVUfknTRM7xw47WXqWN1sGe30OR0TO8K17W2zWbicKe30JBRd1pQS5htLrk9zTxmzg9S8pZ2mv4vWm3a4rUZ43lycTOspVl0aUw14DSdcAAAAAAAAAAAAAAAB94ydaXwBV1p9Z1p9akDRV1pOtb1qQNFXWn1nWn1qQNFXWn1nWn1qQNFXWn1vnWn1vgGj7xl8AAAAAAAAAAAGUAysScehbzWy/tL/FKSb+RRt0Lea2X9pf4pSVieR+xKMH4NPR5jnHnK+suG3hyWRJuHnslveHJZEm4eezm47dIsl5YcnmOeVpezHNKy4s7phTsAKKgAAAOs6Hf0o7d/fsP3vaGd8lLxf0O/pR25+/Yfve0c75KUqyHwK+vo8y7b+ctf4+suD3TyXQ5u7numPdPJdDm7ue63MF+RbwjfVueWqnvbXVueWqnvRq5u9Escr4+8CFylOKxlmdFvh2MrSbdXO1t+qVWHgTPoZODgdSeMViJX00zrqxV1xMTDqNMzvUiO1tMXUInD5vQ4/CxrYfpV3z09XvblN7SHJrwkVVaszVcz1ut2uaztuNpZWZzM249rXY1uMta5XxOhh7XBC0AwtwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABlAMrEnHoW81sv7S/xSkrE8ijXoW81sv7S/wAUpJxPIpRg/Bp6PMc485X1lw+7+SyJNw89kt7w5LIk3Dz2c3HbpFknLDlMzzysruZ55WnFndMKdgBRUAAAB1nQ7+lHbv79h+97RzvkpeLuh39KO3f37D972jnvJSlWQ+BX19HmXbfzlr/H1lwm6eS6G93c90x7p5Loc3dz3Ux6/It4Rvq3PLVT3trq3PLVTHajNzd6JY5SOyWdp9PCzPCO5gN3tjC8LN+z+tBbjWrRW/Vw0TLY5TIzaI7GRjZCa148HQ6ZkONY8VkZ/JdXDnsdCLH2dXBqxn29HA5vDmnFrMbEmJmOLotYwerNuxzOajhZp3Y4ZdbDVccaqLXmVuZ4vgwNyI0ABUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABlAMrEnHoW81sv7S/xSkq/kUa9C3mtl/aX+KUk4nkUowfg09HmOcecr6y4feHJZEm4ueyW94clkSbh57Objt0iyXlhyeZ51pdzHPK04s7phTsAKKgAAAOs6Hf0o7d/fsP3vaOcjjhS8W9EFq06TtvWvaK1jPUmZmeEQ9m5jO5KcOf8A4zL/AHkfilWQzHsa+vo8z7bxM4y1p+H1lxu5sOZpZEe68tM3v2Jk13Gyl624ZrAn/EhHG4cLL3tbhjYU/wB6F+Noipr5PdmiYQ/qmStN57Jau+SmsTaY4REcZSDqGTwZtM+Ew/8A3Q5jc2Jlcrkr4WHi4d8bE8WK1tEzEemZR+7ainWZTzDYqa9KYcnPbLr+jzKzmK488OPC8e5x6TehfKfnGUztuHHhi1j+THhKeK7ENjNLnssNVV0dlpmQ6uHE9Vb1fLxXCnsdZl8nFMLu9DSbhw+rhW7HeqtcNKD2sRx3EWbgrETZx+c55dnuPms4zOc8uDiN02wE/ZYwDWdIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABlAMrEnDoW81sv7S/xSkq/kUbdC3mtl/aX+KUk4nkUowfg09HmOcecr6y4feHJZEm4ueyW94clkSbi57Objt0iyTlhyeY55Wl3Mc8rTizumFOwAoqAAAADqOifAwM10k6Bl8zg4ePg4mdpW+HiVi1bRx7pieyXsDMbW2xGH2bc0eP8A0WH/ANrp4HLKsXRNUVaaI5nXaKjKrtNqqiauKNd3hcewdb0DbuHW3V0HSq/syeHH+SPteyWjYVrdXSshX9mXpH+TJdymq3vUw4XtRRiNrcx83n8SfqEaZEzH5hk+Hsa/g5jcmSyN8nbHyuBh4OLh9sxSOEWj09jRrw/DG7tWcfFyYiadNXLpg6AIrOnajx/8evwofSh0KZrwGUz1ePfjVn+S/ATpfiWvnlM1YKqI/L902cK+Cctubh4OzbYGci+F3tHuLE62FZIb1UTSgWFtzTc70X7l5rOLznPLs9ydtrOMznPKOYjd6FgORjANV0gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGUAysScOhbzWy/tL/FKSr+RRr0Lea2X9pf4pSVfyKUYPwaejzHOPOV9ZcPvDksiTcPPZLe8OSyJNw89nNx26RZJyw5PMcy0u5jnlacWd0wp2AFFQAAAHWdDv6Udu/v2H73tHOTwwpeLuh39KO3f37D972hnfJSlWQ+BX19HmXbfzlr/H1lxW5cSYpZEm6s1Nb37Uq7p5LIc3dz3MfVMGR0RMw4vU89aLz2tViZ6b1tS08YmOEqtWmevPa1MzPFG7lc6vQrNmnhfJ73ZdHWanL1x68eHG8T/JxrebXxZwpv299oLFXDXEq4yjjszSmbTc/wBbDjxlnWMxFsKe1zel5/hWI6y/qGdi2HPa7PttaUQ904bjmtw24zZx2c55dNrON1uPa5fNzxvLk351lKcFTpSsANZ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGUAysScOhbzWy/tL/FKSsTyKNehbzWy/tL/FKSsTyKUYPwaejzHOPOV9ZcPvDksiTcPPZLe8OSyJNxc9nNx26RZJyw5PM88rS7mOeVpxZ3TCnYAUVAAAAdZ0O/pR25+/Yfve0M75Kf2PF/Q7+lHbv79h+97QzvkpSrIfAr6+jzLtv5y1/j6y4TdPJdDm7ue6Y908l0Obu57rcwX5FvCN9W55aqe9tdW55aqe9Grm70SxykdrO02/gpnt754sCF3DvwUpnSV9caxo6nJ5/qxHav5jUONOHFzGHmJj0q7ZmZjvZ4uzo0ZwsTOrKz2Y6/HtajGnjZdxMWZ9LHtPFhrq1bdqjhfAFjMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAygGViTh0Lea2X9pf4pSVieRRt0Lea2X9pf4pSTfyKUYPwaejzHOPOV9Z/dw+8OSyJNxc9kt7w5LIk3Dz2c3HbpFknLDk8xzytLuY51pxZ3S+nYAUXAAAAOs6Hf0o7d/fsP3vaGd8lLxf0O/pR27+/Yfve0M95KUqyHwK+vo8y7b+ctf4+suE3TyXQ5u7numPdPJdDm7ue63MF+RbwjfVeeWqnvbXVueWqnvRq5u9Escr4+8XwWMz71pfetKkDR94vgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAygGViTh0Lea2X9pf4pSVieRRr0Lea2X9pf4pSVfyKUYPwaejzHOPOV9ZcPvDksiTcXPZLe8OSyJNw89nNx26RZJyw5PMc8rS7mOeVpxZ3TCnYfYh8XcOOKhM6Ka0mVDY4WF4k2nuiOLXKzGi2mriAFF7rOh39KO3f37D972jnI/wBlLxP0V5mmU6SNu4+JMRWNRwazM+jjeI/ze1czjVmk9qU5DMexrj83mfbimfe7U/8Ar6uK3PSZpZD+7cCZvfsTTr/VtWyM9y5SL2t2MmOo1YMmu8EwhvVsvbr27Gnvg2iXf6tp3G0+K5/NZHqzPio5cszq9Aw2KiaXOzSYUzDY5jA6s9zBxK8Ja806OhTXxLYC1eAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAygGViTh0Lea2X9pf4pSVieRRn0MXiNr5eP8AzL/FKScTEr4HvSjBz/Rp6PMs3iffK+suK3hyWRJuHnsljd94mlkTbhmJvZzMdukWSx9mHKZjnlaXcxzytONO6X07Cqt7V7lK7h0rM9vFSCdHy2Ni2r1ZvPD1LbZ5bKZW/P1vsltMtpGl34dfwv2XZIt1VMFWIoo+DmB22FoGh25ox/vP9GRTbm3Z74zP3v8AoyRhq5+MME5jaj4T9HBRMxMTE8Jjul1mndJO+dPwa4OX3JnJpSOFYxuri8I/vxLaxtvbXpjM/ff6H9G9terM/ff6MtFm9b76KtOkte9i8JfjS7b4usRP7rVelvecxwx83lcx9fL1j4eCvK9JGr57OYOBm8lkZjFxK0maVtWY4zw9NpLbc25HdGZ+9/0UYehaFg41MbC8P1qWi1eOJ6Ynj6mXixPxr/21uDL9Ps2tPlp+zrdRwaW49zndQy9I49kMzManFonxmpzudi0T2st2qmWrh7ddLSajhxEy0uYjhLbZ/G60z2tRj24zLnXNHfsROnesS+EjC2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGULdcTjPdwZeXwaYkxxxJr9jLHexVTw7pU6Kc3GDt7Brx4cL3+KXe31KvguZD+2c5GQydcCuJ1oiZnj3d8t7bXPE4dZ2bGI4LcQhuOwE3b9VcfGW03PnYtW3ajTXMTrWs3msap4SJ8ZyeoY/XmWnibvFLr5dhptw1ePPGy2qxJ4ypc2XfjYV0twUAqzMHH6rMws9NfS1HGX3rSviuYYqrUVN7XUpiOZV8qW+l/NoOvPrOvb1rvayx+7Uug+VbfSk+VbfSc/17es69vWe1k91odB8q2+lP8Xz5Un6TQde3rOvb1ntZPdqW9tqUz6VjFzs2ie1qevb1vnWlSbkqxh6YZeNjdb0sa9uKnjL4smdWammIAFFwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD7WeDIwcXqsZ94qxOik06tvgZ2ax3r06jbhzNHF5j0vvXlfFyYYJsUy2eYzk39LAxcSbLU2mXyZWzVMslNuKSXwFrIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9k=" alt="Dreamland Freelance" style={{ height: 32, width: 32, objectFit: "contain" }} />
        </a>
        <span style={{ fontSize: 12, color: "#444", letterSpacing: "0.06em" }}>© 2026 dreamlandfreelance — All rights reserved</span>
        <div style={{ display: "flex", gap: 24 }}>
          {["GitHub", "LinkedIn", "Twitter"].map(s => (
            <a key={s} href="#" className="nav-link" style={{ fontSize: 12, letterSpacing: "0.06em" }}>{s}</a>
          ))}
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a href="https://wa.me/919850016353?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20project" className="whatsapp-fab" target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.118.553 4.103 1.523 5.83L.058 23.5l5.83-1.493A11.946 11.946 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.896 0-3.66-.52-5.17-1.426l-.37-.22-3.46.887.918-3.353-.24-.384A9.933 9.933 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </a>

    </div>
  );
}
