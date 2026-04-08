/**
 * ============================================================
 *  IN MY SPACE — CONTENT DATA FILE
 *  Edit ONLY this file. Every page updates automatically.
 *  No HTML or CSS knowledge needed.
 * ============================================================
 */

const IMS = {

  /* ── Brand ─────────────────────────────────────────────── */
  brand: {
    name:       "In My Space",
    version:    "v4.0.2-STABLE",
    copyright:  "© 2025 In My Space.",
    tagline:    "Synthetic Horizon Intelligence.",
  },

  /* ── Nav ────────────────────────────────────────────────── */
  nav: [
    { label: "Services",      href: "index.html" },
    { label: "AI Hiring",     href: "hiring-portal.html" },
    { label: "CRM / HRMS",   href: "crm-hrms.html" },
    { label: "SEO Engine",    href: "seo-engine.html" },
    { label: "About",         href: "about.html" },
    { label: "Contact",       href: "contact.html" },
  ],
  navSignIn: { label: "Sign In", href: "#signin" },
  navCTA:    { label: "Get a Demo", href: "contact.html" },

  /* ── Home: Hero ─────────────────────────────────────────── */
  hero: {
    eyebrow: "SYNTHETIC INTELLIGENCE ENGINE V4.8",
    line1:   "Intelligent Systems.",
    line2:   "Human Spaces.",
    body:    "Harnessing high-precision neural architectures to redefine the intersection of operational efficiency and human-centric design.",
    cta1:    { label: "Explore our AI Solutions", href: "hiring-portal.html" },
    cta2:    { label: "Documentation",            href: "#docs" },
    badge:   "NETWORK INTEGRITY: OPTIMAL",
  },

  /* ── Home: Competencies ─────────────────────────────────── */
  competencies: {
    heading: "Core Competencies",
    body:    "Engineered for performance, designed for clarity. Our suite of AI-driven modules integrates seamlessly into existing enterprise ecosystems.",
    counter: "01 / 04",
    items: [
      { icon: "hub",                    title: "Neural Tech",    body: "Proprietary architectures designed for low-latency inference and high-fidelity decision making." },
      { icon: "psychology",             title: "AI/ML Models",   body: "Generative and predictive modelling frameworks tailored to specialised industry datasets." },
      { icon: "analytics",              title: "Data Science",   body: "Advanced analytics that convert raw data into actionable, high-precision business intelligence." },
      { icon: "precision_manufacturing",title: "Automation",     body: "Robotic process automation powered by cognitive learning to eliminate operational friction." },
    ],
  },

  /* ── Home: Hiring teaser ────────────────────────────────── */
  hiringTeaser: {
    eyebrow:  "HIRING REVOLUTION",
    heading:  "The Future of Talent Acquisition.",
    body:     "Our AI Hiring Portal eliminates bias and identifies the ideal-candidate profile through multidimensional neural matching. Experience upto 70% reduction in time-to-hire and processing via our integrated HRMS.",
    features: [
      { title: "Predictive Fit Scoring",  body: "Matches technical skills and cultural alignment with 98% accuracy." },
      { title: "Automated Vetting",       body: "Real-time technical assessments powered by specialised AI agents." },
    ],
    cta:   { label: "View Portal Demo", href: "hiring-portal.html" },
    stats: [
      { label: "ACCURACY",   value: "+94%" },
      { label: "RETENTION",  value: "92%"  },
      { label: "PLACEMENTS", value: "12.4k" },
    ],
  },

  /* ── Home: Management teaser ────────────────────────────── */
  mgmtTeaser: {
    heading: "Unified Management Ecosystem",
    body:    "A single source of truth for your people and your customers. Engineered with the high-precision requirements of global enterprises.",
    cards: [
      {
        icon:  "asterisk",
        title: "Neural CRM",
        body:  "Predict customer behaviour before it happens. Our CRM uses sentiment analysis to guide your sales force to the highest value opportunities.",
        tags:  ["PREDICTIVE SALES", "LEAD SCORING"],
        href:  "crm-hrms.html",
      },
      {
        icon:  "badge",
        title: "Advanced HRMS",
        body:  "Autonomous payroll, talent lifecycle management, and employee experience tracking all within a streamlined dark-interface dashboard.",
        tags:  ["AUTO-PAYROLL", "EXPERIENCE FLOW"],
        href:  "crm-hrms.html",
      },
    ],
  },

  /* ── Home: SEO teaser ───────────────────────────────────── */
  seoTeaser: {
    eyebrow: "SEARCH DOMINANCE",
    heading: "AI-Driven SEO Orchestration.",
    body:    "Skip guessing the algorithm. Our neural search engine mirrors modern search crawlers to optimise your digital footprint for peak organic visibility and authority.",
    stats: [
      { value: "24 hr",  label: "OPTIMISATION CYCLE" },
      { value: "UPTO 412%",  label: "ORGANIC GROWTH AVG." },
    ],
    features: [
      { icon: "share",   title: "Semantic Mapping",   body: "Connecting content to intent through advanced NLP architectures." },
      { icon: "tune",    title: "Core Vitals Tuning", body: "Automated performance optimisation for peak engine performance." },
      { icon: "public",  title: "Global Authority",   body: "Building reputable backlink profiles through verified AI taxonomy." },
      { icon: "speed",   title: "Real-time Crawl",    body: "Instant sitemap refinement based on live algorithm data." },
    ],
    cta: { label: "Explore SEO Engine", href: "seo-engine.html" },
  },

  /* ── Home: CTA Banner ───────────────────────────────────── */
  ctaBanner: {
    heading: "Ready to deploy the future?",
    body:    "Join 400+ forward-thinking organisations using In My Space to power their synthetic operations.",
    cta1:    { label: "INITIALISE SETUP", href: "contact.html" },
    cta2:    { label: "CONTACT SALES",    href: "contact.html" },
  },

  /* ── Footer columns ─────────────────────────────────────── */
  footer: [
    {
      heading: "Products",
      links: [
        { label: "AI Hiring Portal", href: "hiring-portal.html" },
        { label: "Neural CRM",       href: "crm-hrms.html" },
        { label: "Advanced HRMS",    href: "crm-hrms.html" },
        { label: "SEO Engine",       href: "seo-engine.html" },
      ],
    },
    {
      heading: "Ecosystem",
      links: [
        { label: "Privacy Protocol", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Neural API",       href: "#" },
        { label: "Documentation",    href: "#" },
      ],
    },
    {
      heading: "Connect",
      newsletter: true,
      placeholder: "Enter your email",
    },
  ],

  /* ── Hiring Portal page ─────────────────────────────────── */
  hiring: {
    hero: {
      eyebrow:  "AI HIRING PORTAL",
      heading1: "Hire with neural",
      heading2: "precision.",
      body:     "For companies seeking exceptional talent and job seekers ready for their next breakthrough — powered by multidimensional AI matching.",
    },
    audiences: [
      {
        tag:      "FOR COMPANIES",
        heading:  "Eliminate hiring bias. Reduce time-to-hire by 70%.",
        body:     "Our AI engine builds a multidimensional profile of your ideal candidate and matches across 40+ behavioural and technical vectors — surfacing talent you would have missed.",
        features: ["Predictive fit scoring with 98% accuracy", "Automated technical vetting via AI agents", "Real-time candidate pipeline analytics", "Bias-free shortlisting across 12k+ profiles"],
        cta:      { label: "Post a Job", href: "contact.html" },
      },
      {
        tag:      "FOR JOB SEEKERS",
        heading:  "Let AI match you to roles that fit.",
        body:     "Upload your resume once. Our neural engine matches you to the right roles based on your actual skills — not just keywords — and tracks your application in real time.",
        features: ["AI-powered resume parsing and scoring", "Instant match to live job listings", "Real-time application status tracking", "Salary benchmarking by role and city"],
        cta:      { label: "Find Roles", href: "contact.html" },
      },
    ],
    stats: [
      { value: "12.4k", label: "Active Candidates" },
      { value: "847",   label: "Live Job Posts"    },
      { value: "94%",   label: "Match Accuracy"    },
      { value: "70%",   label: "Faster Hiring"     },
    ],
    candidates: [
      { name: "Adrian Voss",    role: "Full-stack Architect", tags: ["RUST", "AWS"],       score: 98, status: "approved" },
      { name: "Elena Thorne",   role: "ML Ops Lead",          tags: ["PYTORCH", "KUBE"],   score: 87, status: "pending"  },
      { name: "Marcus Chen",    role: "UI Engine Dev",         tags: ["WEBGL", "GLSL"],     score: 92, status: "approved" },
      { name: "Sarah J. Miller",role: "Quantum Specialist",   tags: ["QISKIT", "PHD"],     score: 45, status: "rejected" },
    ],
  },

  /* ── CRM/HRMS page ──────────────────────────────────────── */
  crm: {
    hero: {
      eyebrow:  "UNIFIED MANAGEMENT ECOSYSTEM",
      heading1: "Predict. Manage.",
      heading2: "Optimise.",
      body:     "A single command surface for your revenue engine and people operations. Real-time neural synthesis across every customer and employee touchpoint.",
    },
    modules: [
      {
        icon:     "asterisk",
        tag:      "NEURAL CRM",
        heading:  "Revenue Intelligence Layer",
        body:     "Predict customer behaviour before it happens. Our CRM uses real-time sentiment analysis and behavioural graphs to surface the highest-value opportunities automatically.",
        features: ["Lead scoring with 94% prediction accuracy", "AI-generated call scripts per prospect", "Automated pipeline hygiene and deal risk detection", "Sentiment-driven follow-up scheduling"],
        stats:    [{ value: "+38%", label: "CONVERSION LIFT" }, { value: "94%", label: "PIPELINE ACCURACY" }, { value: "6.2k", label: "DEALS TRACKED" }],
      },
      {
        icon:     "badge",
        tag:      "ADVANCED HRMS",
        heading:  "People Operations Engine",
        body:     "Autonomous payroll, talent lifecycle management, and employee experience tracking all within a streamlined dark-interface dashboard built for global teams.",
        features: ["99.9% accurate automated payroll", "AI-driven performance and promotion scoring", "Onboarding time reduced from 14 days to under 3", "Employee NPS tracking in real-time"],
        stats:    [{ value: "99.9%", label: "PAYROLL ACCURACY" }, { value: "82", label: "EMPLOYEE NPS" }, { value: "-60%", label: "ONBOARDING TIME" }],
      },
    ],
  },

  /* ── SEO Engine page ────────────────────────────────────── */
  seo: {
    hero: {
      eyebrow:  "SEARCH DOMINANCE",
      heading1: "AI-Driven SEO",
      heading2: "Orchestration.",
      body:     "Skip guessing the algorithm. Our neural search engine mirrors modern crawlers to optimise your digital footprint for peak organic visibility, authority, and growth.",
    },
    stats: [
      { value: "0.4s",  label: "OPTIMISATION CYCLE" },
      { value: "412%",  label: "ORGANIC GROWTH AVG." },
      { value: "98%",   label: "CRAWL COVERAGE"      },
      { value: "3.2x",  label: "AUTHORITY LIFT"      },
    ],
    features: [
      { icon: "share",         title: "Semantic Mapping",      body: "Connecting content to intent through advanced NLP architectures that mirror how search engines actually think." },
      { icon: "tune",          title: "Core Vitals Tuning",    body: "Automated performance optimisation for peak engine scores — LCP, CLS, FID handled continuously." },
      { icon: "public",        title: "Global Authority",      body: "Building reputable backlink profiles through verified AI taxonomy and publisher outreach automation." },
      { icon: "speed",         title: "Real-time Crawl",       body: "Instant sitemap refinement based on live algorithm signals — never be caught off-guard by updates." },
      { icon: "edit_note",     title: "Content Intelligence",  body: "AI-generated content briefs aligned to search intent, competitor gaps, and your brand voice." },
      { icon: "bar_chart",     title: "Rank Forecasting",      body: "Predictive modelling of keyword ranking trajectories based on your domain authority and competitive set." },
    ],
    process: [
      { step: "01", title: "Audit",     body: "Deep crawl of your existing footprint — technical issues, content gaps, authority signals." },
      { step: "02", title: "Model",     body: "Neural mapping of your ideal keyword universe and content architecture." },
      { step: "03", title: "Optimise",  body: "Continuous automated improvements pushed in real-time as algorithm signals shift." },
      { step: "04", title: "Report",    body: "Live dashboard showing rank movements, traffic attribution, and ROI by page." },
    ],
  },

  /* ── About page ─────────────────────────────────────────── */
  about: {
    eyebrow: "WHO WE ARE",
    heading: "Built at the intersection of intelligence and humanity.",
    body:    "In My Space was founded on a single belief: the most powerful technology should feel effortless. We build AI-native platforms that remove friction from enterprise operations — without removing the human from the equation.",
    stats: [
      { value: "400+", label: "Enterprise Clients"  },
      { value: "98%",  label: "Client Retention"    },
      { value: "4.8",  label: "Avg. Product Rating" },
      { value: "12",   label: "Countries Active"    },
    ],
    mission:  "We believe the highest form of technology is one that disappears into the background — solving hard problems without demanding attention. Every module we build is tested against one benchmark: does it make a human's day measurably better?",
    approach: "We don't build features. We build outcomes. Every design decision, model architecture, and interaction pattern is validated against real-world enterprise workflows before it ships.",
    team: [
      { name: "Alex Mercer",  role: "Founder & CEO",       initials: "AM" },
      { name: "Priya Nair",   role: "Chief AI Officer",    initials: "PN" },
      { name: "Jordan Blake", role: "Head of Engineering", initials: "JB" },
      { name: "Sofia Reyes",  role: "VP Product Design",   initials: "SR" },
    ],
  },

  /* ── Contact page ───────────────────────────────────────── */
  contact: {
    eyebrow: "OPEN A CHANNEL",
    heading: "Let's build something intelligent.",
    body:    "Whether you're ready to deploy or just exploring the architecture — our team responds within 4 hours during business hours (IST).",
    info: [
      { icon: "mail",       label: "Email",    value: "hello@inmyspace.ai"  },
      { icon: "language",   label: "Web",      value: "www.inmyspace.ai"    },
      { icon: "location_on",label: "HQ",       value: "New Delhi, India"    },
    ],
    fields: [
      { id: "name",    label: "Full Name",     type: "text",     placeholder: "Your name"               },
      { id: "email",   label: "Work Email",    type: "email",    placeholder: "you@company.com"         },
      { id: "company", label: "Organisation",  type: "text",     placeholder: "Company name"            },
      { id: "product", label: "Interested In", type: "select",   options: ["AI Hiring Portal", "Neural CRM", "Advanced HRMS", "SEO Engine", "Full Suite"] },
      { id: "message", label: "Message",       type: "textarea", placeholder: "Tell us what you're building…" },
    ],
    submitLabel: "INITIALISE CONTACT",
  },

};