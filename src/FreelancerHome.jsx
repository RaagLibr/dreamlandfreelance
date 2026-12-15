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

const STATIC_PACKAGES = [
  { key: "basic", name: "Basic", price: "₹2,999/-", color: "#0284c7", desc: "Simple 5-page static presence" },
  { key: "business", name: "Business", price: "₹5,999/-", color: "#16a34a", desc: "Growing small business site" },
  { key: "professional", name: "Professional", price: "₹11,999/-", color: "#dc2626", desc: "Full corporate static website", popular: true },
  { key: "creative", name: "Creative", price: "₹21,999/-", color: "#d97706", desc: "Custom animated brand experience" },
  { key: "extraCreative", name: "Extra Creative", price: "₹39,999/-", color: "#c026d3", desc: "Flagship interactive static build" },
];

const STATIC_FEATURES = [
  { label: "Design Quality", values: ["Basic", "Business", "Professional", "Creative", "Extra Creative (Highly Animated)"] },
  { label: "Home Page", values: [true, true, true, true, true] },
  { label: "Number of Pages", values: ["Up to 5", "Up to 8", "Up to 12", "Up to 15", "20+ / Custom"] },
  { label: "Navigation System", values: [true, true, true, true, "Mega Menu"] },
  { label: "Domain (Free for 1 year)", values: [false, ".in", ".com / .net / .in", ".com / .net / .in", ".com / .net / .in"] },
  { label: "Web Hosting Space (Free for 1 year)", values: ["300 MB", "500 MB", "1 GB", "2 GB", "Unlimited CDN"] },
  { label: "Business Email IDs (Free for 1 year)", values: ["1", "2", "3", "5", "7"] },
  { label: "Inquiry / Contact Page", values: [true, true, true, true, true] },
  { label: "Clean Static HTML / React Code", values: [true, true, true, true, true] },
  { label: "Image Gallery / Showcase", values: [true, true, "Lightbox Zoom", "Lightbox Zoom", "Interactive Gallery"] },
  { label: "Hero Banner / Sliders", values: ["1 Static", "2 Sliders", "3 Sliders", "Custom Animated", "Unlimited"] },
  { label: "Parallax & Scroll Animations", values: [false, "Basic", "Smooth Scroll", "Advanced", "Custom Motion"] },
  { label: "Mobile & Tablet Friendly Design", values: [true, true, true, true, true] },
  { label: "Fast Static Speed Optimization", values: [true, true, true, true, "95+ Lighthouse"] },
  { label: "Search Engine Friendly (Meta SEO)", values: [true, true, true, true, true] },
  { label: "On-Page SEO & Sitemap Setup", values: [false, false, true, true, true] },
  { label: "Forms (Contact / Quote)", values: ["1", "1", "2", "3", "Multiple"] },
  { label: "Social Media Link Integration", values: [false, true, true, true, true] },
  { label: "Google Map Integration", values: [false, true, true, true, true] },
  { label: "WhatsApp Chat Integration", values: [false, false, true, true, true] },
  { label: "Live Chat Integration", values: [false, false, false, false, true] },
  { label: "Free SSL Certificate (HTTPS)", values: [true, true, true, true, true] },
  { label: "Revision Rounds", values: ["1", "2", "3", "4", "Unlimited"] },
  { label: "Estimated Delivery", values: ["4–5 Days", "7 Days", "10 Days", "14 Days", "21 Days"] },
  { label: "Extra Static Pages", values: ["₹400 / page", "₹400 / page", "₹400 / page", "₹400 / page", "Custom"] },
];

const STATIC_TERMS = [
  "50% advance payment is required to start the project; remaining 50% upon completion prior to final deployment.",
  "Free domain (where included) and static web hosting / business email are covered for the first 1 year; standard renewal rates apply from year 2.",
  "Static websites include pre-built HTML/CSS/React pages without a backend database or admin dashboard.",
  "Client provides text content, logo, and brand imagery (or stock photography can be sourced upon request).",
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
  const [activePackageIdx, setActivePackageIdx] = useState(2);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showTerms, setShowTerms] = useState(false);

  const renderFeatureCell = (val) => {
    if (val === true) return <span style={{ color: "#22c55e", fontSize: 15, fontWeight: 600 }} aria-label="Included">✔</span>;
    if (val === false) return <span style={{ color: "#555", fontSize: 14 }} aria-label="Not included">—</span>;
    return <span>{val}</span>;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    setTimeout(() => setVisible(true), 80);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#0a0a0a", color: "#f0ece4", minHeight: "100vh", overflowX: "clip" }}>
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
        .pricing-table { width: 100%; border-collapse: collapse; background: #111; border: 1px solid #1e1e1e; border-top: 3px solid #22d3ee; }
        .pricing-table th, .pricing-table td { border: 1px solid #1e1e1e; padding: 12px 14px; text-align: center; font-size: 13px; color: #c7c3bc; }
        .pricing-table td:first-child, .pricing-table th:first-child { text-align: left; color: #e5e1d8; font-weight: 400; width: 25%; padding-left: 18px; }
        .pricing-table tbody tr:nth-child(even) { background: #0d0d0d; }
        .pricing-table tbody tr:hover { background: #151515; }
        .pricing-quote-btn { display: inline-block; width: 100%; padding: 10px 12px; background: #22d3ee; color: #0a0a0a; font-size: 12px; font-weight: 600; letter-spacing: 0.04em; text-decoration: none; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s; }
        .pricing-quote-btn:hover { background: #67e8f9; transform: translateY(-1px); }
        .static-pricing-mobile { display: none; }
        .mobile-pkg-tabs { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 16px; }
        .mobile-pkg-tab { flex: 1 0 auto; padding: 10px 14px; background: #111; border: 1px solid #1e1e1e; color: #9e9a93; font-size: 12px; font-family: inherit; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
        .mobile-pkg-tab.active { background: #1a1a1a; color: #f0ece4; border-color: #22d3ee; }
        .faq-item { border-bottom: 1px solid #1a1a1a; }
        .faq-btn { width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 22px 0; display: flex; justify-content: space-between; align-items: center; color: #f0ece4; font-size: 15px; font-family: inherit; font-weight: 400; }
        .faq-btn:hover { color: #22d3ee; }
        .testimonial-card { background: #111; border: 1px solid #1e1e1e; padding: 32px 28px; }
        .whatsapp-fab { position: fixed; bottom: 32px; right: 32px; width: 56px; height: 56px; background: #25D366; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; z-index: 200; box-shadow: 0 4px 20px rgba(37,211,102,0.35); transition: transform 0.2s, box-shadow 0.2s; }
        .whatsapp-fab:hover { transform: scale(1.1); box-shadow: 0 6px 28px rgba(37,211,102,0.5); }
        @media (max-width: 768px) {
          .process-grid { grid-template-columns: 1fr !important; }
          .static-pricing-desktop { display: none !important; }
          .static-pricing-mobile { display: block !important; }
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
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Dreamland Freelance" style={{ height: 40, width: 40, objectFit: "contain" }} />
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
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ marginBottom: 48, textAlign: "center" }}>
            <p style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9e9a93", textTransform: "uppercase", marginBottom: 16 }}>Transparent Pricing</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 300, letterSpacing: "-0.02em", marginBottom: 18 }}>
              Cost of <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#22d3ee" }}>Static Website</span> Design in India
            </h2>
            <p style={{ fontSize: 15, color: "#9e9a93", maxWidth: 820, margin: "0 auto", lineHeight: 1.75 }}>
              Explore our static website packages at Dreamland Freelance, expertly tailored for your business needs at an affordable price. Specializing in static website design and development services in India, we bring your online presence to life with fast, secure, and custom-crafted solutions delivering exceptional value without compromising quality.
            </p>
          </div>

          {/* Desktop Comparison Table */}
          <div className="static-pricing-desktop">
            <table className="pricing-table">
              <thead style={{ position: "sticky", top: 64, zIndex: 20 }}>
                <tr style={{ background: "#181818" }}>
                  <th style={{ fontSize: 14, fontWeight: 600, color: "#f0ece4" }}>Packages</th>
                  {STATIC_PACKAGES.map((pkg) => (
                    <th key={pkg.key} style={{ fontSize: 14, fontWeight: 600, color: "#f0ece4", position: "relative" }}>
                      {pkg.name}
                      {pkg.popular && (
                        <span style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.08em", color: "#22d3ee", textTransform: "uppercase", marginTop: 3 }}>
                          Most Popular
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
                <tr style={{ background: "#141414" }}>
                  <th style={{ fontSize: 14, fontWeight: 600, color: "#f0ece4" }}>Price</th>
                  {STATIC_PACKAGES.map((pkg) => (
                    <th key={pkg.key} style={{ padding: 0 }}>
                      <a
                        href="#contact"
                        onClick={() => setSelectedPlan(pkg)}
                        style={{
                          display: "block",
                          padding: "16px 10px",
                          background: pkg.color,
                          color: "#ffffff",
                          fontSize: 18,
                          fontWeight: 700,
                          textDecoration: "none",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {pkg.price}
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ background: "#161616" }}>
                  <td colSpan={6} style={{ textAlign: "center", fontSize: 13, fontWeight: 500, color: "#22d3ee", letterSpacing: "0.08em", textTransform: "uppercase", padding: "11px 16px" }}>
                    Get started easily
                  </td>
                </tr>
                {STATIC_FEATURES.map((feat) => (
                  <tr key={feat.label}>
                    <td>{feat.label}</td>
                    {feat.values.map((val, idx) => (
                      <td key={STATIC_PACKAGES[idx].key}>{renderFeatureCell(val)}</td>
                    ))}
                  </tr>
                ))}
                <tr style={{ background: "#141414" }}>
                  <td style={{ fontWeight: 500, color: "#9e9a93" }}>Ready to launch?</td>
                  {STATIC_PACKAGES.map((pkg) => (
                    <td key={pkg.key} style={{ padding: "14px 10px" }}>
                      <a href="#contact" className="pricing-quote-btn" onClick={() => setSelectedPlan(pkg)}>
                        Get Quote
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Tabbed View */}
          <div className="static-pricing-mobile">
            <div className="mobile-pkg-tabs" role="tablist" aria-label="Static website packages">
              {STATIC_PACKAGES.map((pkg, idx) => (
                <button
                  key={pkg.key}
                  type="button"
                  role="tab"
                  aria-selected={activePackageIdx === idx}
                  className={`mobile-pkg-tab${activePackageIdx === idx ? " active" : ""}`}
                  onClick={() => setActivePackageIdx(idx)}
                >
                  {pkg.name}
                </button>
              ))}
            </div>
            {(() => {
              const activePkg = STATIC_PACKAGES[activePackageIdx];
              return (
                <div style={{ background: "#111", border: "1px solid #1e1e1e", borderTop: "3px solid #22d3ee" }}>
                  <div style={{ padding: "18px 20px", background: activePkg.color, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600 }}>{activePkg.name}</div>
                      <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>{activePkg.desc}</div>
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700 }}>{activePkg.price}</div>
                  </div>
                  <div>
                    {STATIC_FEATURES.map((feat, fi) => (
                      <div
                        key={feat.label}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                          padding: "11px 16px",
                          borderBottom: "1px solid #1e1e1e",
                          background: fi % 2 === 1 ? "#0d0d0d" : "#111",
                          fontSize: 13,
                        }}
                      >
                        <span style={{ color: "#e5e1d8" }}>{feat.label}</span>
                        <span style={{ color: "#c7c3bc", textAlign: "right", flexShrink: 0 }}>
                          {renderFeatureCell(feat.values[activePackageIdx])}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: 16 }}>
                    <a
                      href="#contact"
                      className="pricing-quote-btn"
                      style={{ textAlign: "center", padding: "13px 16px", fontSize: 13 }}
                      onClick={() => setSelectedPlan(activePkg)}
                    >
                      Get Quote — {activePkg.name} ({activePkg.price})
                    </a>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Terms & Conditions note */}
          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <button
              type="button"
              onClick={() => setShowTerms(!showTerms)}
              style={{
                background: "none",
                border: "none",
                color: "#22d3ee",
                fontSize: 12,
                fontFamily: "inherit",
                cursor: "pointer",
                letterSpacing: "0.04em",
                textDecoration: "underline",
              }}
            >
              *Terms &amp; Conditions
            </button>
            {showTerms && (
              <ul style={{ marginTop: 12, width: "100%", background: "#111", border: "1px solid #1e1e1e", padding: "16px 20px 16px 34px", fontSize: 12, color: "#9e9a93", lineHeight: 1.75 }}>
                {STATIC_TERMS.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            )}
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
          {selectedPlan && (
            <p style={{ fontSize: 13, color: "#22d3ee", marginBottom: 24, letterSpacing: "0.03em" }}>
              Selected Package: <strong>{selectedPlan.name} Static Website</strong> ({selectedPlan.price})
            </p>
          )}
          <a
            href={selectedPlan ? `mailto:dreamlandfreelancers@gmail.com?subject=${encodeURIComponent(`Static Website Quote - ${selectedPlan.name} (${selectedPlan.price})`)}` : "mailto:dreamlandfreelancers@gmail.com"}
            className="btn-primary"
            style={{ fontSize: 15, padding: "16px 40px" }}
          >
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
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Dreamland Freelance" style={{ height: 32, width: 32, objectFit: "contain" }} />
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
