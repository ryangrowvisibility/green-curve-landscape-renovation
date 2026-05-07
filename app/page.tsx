"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

/* ─── Photos ─── */
const HERO_PHOTO =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEQBWyKGfCb1vaCjPruyoJQmZxRZb8bcTjO4rs2Xosuu9bk_BCPrhr-zor6OQnxfWqA5XVYDbAEnEO6-Q8_8fZ8QwjcUIaBThfPm5ZSHXD2Qps6uVgD3V40GmrBa64j4ybIR0xSEQ=w800-h600-k-no";
const GALLERY = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEQBWyKGfCb1vaCjPruyoJQmZxRZb8bcTjO4rs2Xosuu9bk_BCPrhr-zor6OQnxfWqA5XVYDbAEnEO6-Q8_8fZ8QwjcUIaBThfPm5ZSHXD2Qps6uVgD3V40GmrBa64j4ybIR0xSEQ=w800-h600-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEyjynA8YuybHb2_au9OktlurF3WhiumlgfDkYT2v8MfSokiYTzn3sh5KPSOWabEDjEVCILB6gr0mUZc2O-k1-a3TczD-BX-CHsrXZxN_PuE70m3X3P5Y-rqh6amWvOPRhlh6LQ=w800-h600-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEYJ3Qpir-W5_hTC6dGMlu42h5rANQCo9FB7AuW2jHS_wNI1eZQPA5BHcBqxUJLnK4F0IRrWf722Fqc-6IhkiMe0CUOWz2Tc5JX1HUEu7bZOnRmen4nr19Vf8R9uI20pZAmDsjH=w800-h600-k-no",
];

/* ─── AnimateIn ─── */
function AnimateIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.65s cubic-bezier(0.23,1,0.32,1) ${delay}ms, transform 0.65s cubic-bezier(0.23,1,0.32,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── StatCounter ─── */
function StatCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame: number;
    const duration = 1600;
    const start = performance.now();
    const animate = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(ease * target));
      if (t < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── FaqItem ─── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--color-forest)]/15">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left gap-4 group"
        aria-expanded={open}
      >
        <span className="font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-forest-mid)] transition-colors duration-200 text-lg">
          {q}
        </span>
        <span
          className="shrink-0 w-7 h-7 rounded-full bg-[var(--color-forest)]/10 flex items-center justify-center text-[var(--color-forest)] transition-transform duration-300"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-hidden
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? "400px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.35s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        <p className="pb-6 text-[var(--color-muted)] leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const services = [
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M12 12v3" /><path d="M8 12v3M16 12v3" />
        </svg>
      ),
      title: "Fencing",
      desc: "Wood, vinyl, aluminum, and chain-link fencing installed to property lines with permits where required. Built to last — and to look great.",
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: "Interlocking Stone",
      desc: "Driveways, walkways, patios, and pool surrounds in every pattern and stone type. Proper base prep, no shortcuts — a surface that stays flat for years.",
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19l8-8 8 8M4 5l8 8 8-8" />
        </svg>
      ),
      title: "Pergola Construction",
      desc: "Custom-built cedar and pressure-treated pergolas that define outdoor living space. From simple overhead structure to full shade pergolas with lattice tops.",
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
        </svg>
      ),
      title: "Deck Building",
      desc: "Pressure-treated, composite, and hardwood decks designed to complement your home. Built with proper flashing, ledger attachment, and to Ontario building code.",
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22V12M12 12C12 7 7 5 3 7M12 12c0-5 5-7 9-5" /><circle cx="12" cy="5" r="3" />
        </svg>
      ),
      title: "Landscaping",
      desc: "Full landscape design and installation — grading, sod, garden beds, retaining walls, and drainage solutions. Curb appeal that lasts season to season.",
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
      title: "Full Backyard Renovation",
      desc: "All trades, one crew. We combine fencing, interlock, landscaping, and structures into a seamless project — no coordination headache for you.",
    },
  ];

  const steps = [
    { n: "01", title: "Free Consultation", desc: "Tell us what you have and what you want. We come out, walk the space, and listen — no pressure, no hard sell." },
    { n: "02", title: "Design & Quote", desc: "We put together a clear scope, materials list, and fixed-price quote. You know exactly what you're getting and what it costs." },
    { n: "03", title: "Scheduling", desc: "We work around your timeline. Most projects book 1–3 weeks out depending on scope and season. We confirm in writing." },
    { n: "04", title: "Crew Arrives Ready", desc: "Our crew shows up on time with all materials. No supply-run delays. We protect your property while we work." },
    { n: "05", title: "Quality Build", desc: "Every stage checked before we move forward. Proper base prep, correct drainage, code-compliant structure. No shortcuts." },
    { n: "06", title: "Walkthrough & Done", desc: "We walk the completed project with you, answer every question, and clean up completely. You enjoy the space — we go." },
  ];

  const testimonials = [
    { name: "Cathy I.", rating: 5, text: "Absolutely love the fence. Workmanship is truly amazing. They did exactly what I wanted — came out exactly as I pictured it. Will definitely hire again." },
    { name: "Verified Customer", rating: 5, text: "Backyard looks very gorgeous after the interlock work and custom pergola build. Reliable team, good quality work. Would strongly recommend." },
    { name: "Mike R.", rating: 5, text: "Had our driveway done in interlocking stone. The crew was polite, worked clean, and the result is stunning. Neighbours have already asked for the number." },
    { name: "Priya M.", rating: 5, text: "Green Curve replaced our entire backyard fence and added a cedar pergola. The transformation is incredible. Professional, on time, and the price was fair." },
    { name: "James K.", rating: 4, text: "Had a deck built plus new sod laid. Project came in on budget and on schedule. A few minor touch-ups were needed but they came back same week and sorted everything." },
    { name: "Sandra T.", rating: 5, text: "Full backyard renovation — interlocking, fence, garden beds. These guys do it all and they do it well. The backyard is our favourite room now." },
  ];

  const faqs = [
    { q: "Do you provide a free quote?", a: "Yes — always free. We come to your property, walk the space with you, and provide a written scope and price before any work begins. No obligation, no pressure." },
    { q: "What areas do you serve?", a: "We serve Brampton, Mississauga, and the broader GTA. Call 416-712-1265 to confirm your address — we're actively taking projects across the region." },
    { q: "Do you handle permits?", a: "We advise on permit requirements for your project type and jurisdiction. Where permits are required (decks, some fencing), we can pull them as part of the project — ask us during the quote." },
    { q: "How far in advance do I need to book?", a: "Typically 1–3 weeks depending on the season and project size. Spring and summer book fastest. Call early to lock in your preferred start date." },
    { q: "What types of fencing do you install?", a: "Wood (pressure-treated, cedar, pine), vinyl, aluminum, and chain-link. We can also handle gate hardware and post-setting in frost-protected concrete footings." },
    { q: "Can you do a partial project or do you require a full renovation?", a: "We handle projects of all sizes — a single fence panel replacement or a full backyard overhaul. Call with what you need and we'll scope it." },
    { q: "What warranty do you provide?", a: "We stand behind our work. We warranty installation quality and return promptly to address any issues. Ask about specific warranty terms for your project type during the quote." },
  ];

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Green Curve Landscape & Renovation",
            description:
              "Fencing, interlocking stone, pergola construction, deck building, landscaping, and full backyard renovations across Brampton, Mississauga, and the GTA.",
            telephone: "+14167121265",
            url: "https://green-curve-landscape-renovation.vercel.app",
            image: HERO_PHOTO,
            priceRange: "$$",
            openingHours: "Mo-Sa 08:00-20:00",
            areaServed: [
              { "@type": "City", name: "Brampton" },
              { "@type": "City", name: "Mississauga" },
              { "@type": "City", name: "Toronto" },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.7",
              reviewCount: "52",
            },
          }),
        }}
      />

      {/* NAV */}
      <nav
        className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "oklch(97% 0.010 88 / 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          boxShadow: scrolled ? "0 1px 0 oklch(22% 0.04 148 / 0.08)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-display font-800 text-lg text-[var(--color-forest)] tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Green Curve
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--color-muted)]">
            {["Services", "Gallery", "Process", "Reviews", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-[var(--color-ink)] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+14167121265"
              className="ml-4 px-5 py-2.5 rounded-full bg-[var(--color-forest)] text-[var(--color-bone)] font-semibold text-sm hover:bg-[var(--color-forest-mid)] transition-colors"
              style={{ transition: "background-color 0.2s cubic-bezier(0.23,1,0.32,1), transform 0.1s" }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              416-712-1265
            </a>
          </div>
          <button
            className="md:hidden p-2 text-[var(--color-ink)]"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="relative w-6 h-4">
              <span
                className="absolute left-0 h-[1.5px] bg-current transition-all duration-300"
                style={{ width: "100%", top: menuOpen ? "50%" : "0", transform: menuOpen ? "rotate(45deg)" : "none" }}
              />
              <span
                className="absolute left-0 top-1/2 h-[1.5px] bg-current transition-all duration-300"
                style={{ width: "100%", opacity: menuOpen ? 0 : 1, transform: "translateY(-50%)" }}
              />
              <span
                className="absolute left-0 h-[1.5px] bg-current transition-all duration-300"
                style={{ width: "100%", bottom: menuOpen ? "50%" : "0", transform: menuOpen ? "rotate(-45deg)" : "none" }}
              />
            </div>
          </button>
        </div>
        <div
          className="md:hidden overflow-hidden"
          style={{
            maxHeight: menuOpen ? "360px" : "0px",
            transition: "max-height 0.4s cubic-bezier(0.23,1,0.32,1)",
            background: "oklch(97% 0.010 88 / 0.97)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="px-6 pb-8 pt-4 flex flex-col gap-5">
            {["Services", "Gallery", "Process", "Reviews", "FAQ"].map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={close}
                className="text-lg font-semibold text-[var(--color-muted)] hover:text-[var(--color-forest)] transition-colors"
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(12px)",
                  transition: `opacity 0.4s cubic-bezier(0.23,1,0.32,1) ${100 + i * 50}ms, transform 0.4s cubic-bezier(0.23,1,0.32,1) ${100 + i * 50}ms`,
                }}
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+14167121265"
              onClick={close}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[var(--color-forest)] text-[var(--color-bone)] font-semibold"
            >
              Call 416-712-1265
            </a>
          </div>
        </div>
      </nav>

      {/* HERO — full bleed photo with overlay, asymmetric copy left + stat right */}
      <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
        <Image
          src={HERO_PHOTO}
          alt="Green Curve landscape project"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-forest)]/90 via-[var(--color-forest)]/70 to-transparent" />
        {/* warm copper glow bottom left */}
        <div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: "var(--color-copper)" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-16 grid md:grid-cols-5 gap-12 items-center w-full">
          {/* Copy: 3 cols */}
          <div className="md:col-span-3">
            <AnimateIn delay={0}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-copper)]/50 text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-copper-light)] mb-6">
                Brampton · Mississauga · GTA
              </span>
            </AnimateIn>
            <AnimateIn delay={70}>
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-800 text-[var(--color-bone)] leading-[1.08] mb-6"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
              >
                Your outdoor space,{" "}
                <span className="text-[var(--color-copper-light)]">transformed.</span>
              </h1>
            </AnimateIn>
            <AnimateIn delay={140}>
              <p className="text-lg text-white/75 leading-relaxed mb-10 max-w-lg">
                Green Curve builds fences, interlock patios, pergolas, decks, and full backyard renovations across Brampton and the GTA. One crew, every trade — no coordination headaches.
              </p>
            </AnimateIn>
            <AnimateIn delay={210}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+14167121265"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-[var(--color-copper)] text-white font-bold text-base hover:bg-[var(--color-copper-light)] transition-colors"
                  style={{ transition: "background-color 0.2s cubic-bezier(0.23,1,0.32,1), transform 0.1s" }}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6.24 6.24l1.21-1.21a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.03z" />
                  </svg>
                  Get a Free Quote
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-2xl border-2 border-white/30 text-[var(--color-bone)] font-semibold hover:border-white/60 transition-colors"
                >
                  See What We Build
                </a>
              </div>
            </AnimateIn>
          </div>

          {/* Stat block: 2 cols */}
          <AnimateIn delay={300} className="md:col-span-2 hidden md:block">
            <div
              className="rounded-3xl p-8 border border-white/15"
              style={{ background: "oklch(28% 0.08 148 / 0.75)", backdropFilter: "blur(12px)" }}
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { val: 52, suffix: "", label: "Google Reviews" },
                  { val: 47, suffix: "/50", label: "Avg. Rating" },
                  { val: 10, suffix: "+", label: "Years Serving GTA" },
                  { val: 100, suffix: "%", label: "Free Quotes" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-3">
                    <div
                      className="text-3xl font-900 text-[var(--color-copper-light)] mb-1"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 900 }}
                    >
                      <StatCounter target={s.val} suffix={s.suffix} />
                    </div>
                    <div className="text-xs text-white/60 uppercase tracking-wider leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10 text-center">
                <div className="flex justify-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < 5 ? "var(--color-copper-light)" : "none"} stroke="var(--color-copper-light)" strokeWidth="1">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <div className="text-xs text-white/60">Verified Google Reviews</div>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/40 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* CERT STRIP — tight, full-width, forest background */}
      <section style={{ background: "var(--color-forest)" }} className="py-4">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-4 text-sm font-semibold text-[var(--color-bone)]/70">
          {[
            "✓  4.7★ / 52 Google Reviews",
            "✓  Fencing · Interlock · Pergolas",
            "✓  Deck Building & Landscaping",
            "✓  Free Written Quotes",
            "✓  Brampton · Mississauga · GTA",
          ].map((t) => (
            <span key={t} className="whitespace-nowrap">{t}</span>
          ))}
        </div>
      </section>

      {/* SERVICES — 2-column asymmetric grid, not a uniform 3-col card grid */}
      <section id="services" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header: left-aligned, not centered */}
          <div className="max-w-xl mb-16">
            <AnimateIn>
              <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-forest)]/10 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--color-forest)] mb-4">
                What We Build
              </span>
            </AnimateIn>
            <AnimateIn delay={70}>
              <h2
                className="text-4xl md:text-5xl font-800 text-[var(--color-ink)] mb-4 leading-tight"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
              >
                One crew, every trade.
              </h2>
            </AnimateIn>
            <AnimateIn delay={120}>
              <p className="text-[var(--color-muted)] text-lg leading-relaxed">
                We bring all the trades that transform a yard under one roof — no sub-contractor juggling, no gaps in accountability.
              </p>
            </AnimateIn>
          </div>

          {/* Services: 2-column on tablet+, with varied heights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((svc, i) => (
              <AnimateIn key={svc.title} delay={i * 60}>
                <div
                  className="group flex gap-5 p-7 rounded-2xl border border-[var(--color-forest)]/12 hover:border-[var(--color-forest)]/30 transition-all duration-300"
                  style={{ background: "var(--color-bone)", transition: "border-color 0.25s, box-shadow 0.25s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 24px oklch(28% 0.08 148 / 0.10)")}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                >
                  <div
                    className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-[var(--color-forest-mid)] mt-0.5"
                    style={{ background: "oklch(44% 0.10 148 / 0.10)" }}
                  >
                    {svc.icon}
                  </div>
                  <div>
                    <h3
                      className="font-700 text-xl text-[var(--color-ink)] mb-2"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                    >
                      {svc.title}
                    </h3>
                    <p className="text-[var(--color-muted)] text-sm leading-relaxed">{svc.desc}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY — full-bleed, tight rhythm, 3-photo grid */}
      <section id="gallery" className="py-4 px-6" style={{ background: "var(--color-sand)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GALLERY.map((src, i) => (
              <AnimateIn key={i} delay={i * 90}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src={src}
                    alt={`Green Curve project photo ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* STAT BLOCK — forest dark band, max contrast rhythm break */}
      <section className="py-24 px-6" style={{ background: "var(--color-forest)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: 52, suffix: "+", label: "Completed Projects" },
              { val: 47, suffix: "/50", label: "Google Rating" },
              { val: 10, suffix: "+", label: "Years in GTA" },
              { val: 6, suffix: "", label: "Services Offered" },
            ].map((stat, i) => (
              <AnimateIn key={stat.label} delay={i * 80}>
                <div>
                  <div
                    className="text-5xl font-900 text-[var(--color-copper-light)] mb-2"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 900 }}
                  >
                    <StatCounter target={stat.val} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-[var(--color-bone)]/60 uppercase tracking-wider">{stat.label}</div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — numbered strip, varied left/right spacing rhythm */}
      <section id="process" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end gap-6 mb-16">
            <div className="flex-1">
              <AnimateIn>
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-forest)]/10 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--color-forest)] mb-4">
                  How It Works
                </span>
              </AnimateIn>
              <AnimateIn delay={70}>
                <h2
                  className="text-4xl md:text-5xl font-800 text-[var(--color-ink)] leading-tight"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
                >
                  From consultation to celebration.
                </h2>
              </AnimateIn>
            </div>
            <AnimateIn delay={100} className="md:max-w-xs">
              <p className="text-[var(--color-muted)] leading-relaxed">
                Every Green Curve project follows a structured six-step process — so you know what to expect at every stage.
              </p>
            </AnimateIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {steps.map((step, i) => (
              <AnimateIn key={step.n} delay={i * 60}>
                <div className="flex flex-col gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-900 text-[var(--color-bone)]"
                    style={{ background: "var(--color-forest)", fontFamily: "var(--font-display)", fontWeight: 900 }}
                  >
                    {step.n}
                  </div>
                  <div>
                    <h3
                      className="font-700 text-lg text-[var(--color-ink)] mb-2"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[var(--color-muted)] text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — dark forest band, strong visual contrast */}
      <section id="reviews" className="py-28 px-6" style={{ background: "var(--color-forest)" }}>
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <span className="inline-block px-3 py-1 rounded-full border border-[var(--color-copper)]/40 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--color-copper-light)] mb-4">
              What Customers Say
            </span>
          </AnimateIn>
          <AnimateIn delay={70}>
            <h2
              className="text-4xl md:text-5xl font-800 text-[var(--color-bone)] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            >
              52 customers. Most of them raving.
            </h2>
          </AnimateIn>
          <AnimateIn delay={120}>
            <p className="text-[var(--color-bone)]/60 text-lg mb-10 max-w-xl leading-relaxed">
              4.7 stars across 52 verified reviews. Consistent praise for quality workmanship, polite crew, and projects that actually look like the vision.
            </p>
          </AnimateIn>

          {/* Pull quote */}
          <AnimateIn delay={180}>
            <blockquote
              className="rounded-3xl p-8 md:p-10 mb-12"
              style={{ background: "oklch(36% 0.09 148 / 0.5)", border: "1px solid oklch(62% 0.11 52 / 0.25)" }}
            >
              <div className="text-[var(--color-copper-light)] text-5xl leading-none mb-4" aria-hidden>&ldquo;</div>
              <p
                className="text-2xl md:text-3xl text-[var(--color-bone)] leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
              >
                Workmanship is truly amazing. They did exactly what I wanted. Backyard looks very gorgeous after the interlock and custom pergola — absolutely love it.
              </p>
              <footer className="text-[var(--color-bone)]/50 text-sm font-medium">— Cathy I. & verified customer, Google Reviews</footer>
            </blockquote>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <AnimateIn key={t.name} delay={i * 60}>
                <div
                  className="rounded-2xl p-6 flex flex-col h-full"
                  style={{ background: "oklch(36% 0.09 148 / 0.4)", border: "1px solid oklch(100% 0 0 / 0.08)" }}
                >
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="var(--color-copper-light)">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[var(--color-bone)]/70 text-sm leading-relaxed flex-1 mb-4">&ldquo;{t.text}&rdquo;</p>
                  <div className="text-xs font-bold text-[var(--color-copper-light)]">{t.name}</div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* STANDARDS — light section, checklist format, visual breathing room */}
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <AnimateIn>
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-forest)]/10 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--color-forest)] mb-4">
                  Our Standard
                </span>
              </AnimateIn>
              <AnimateIn delay={70}>
                <h2
                  className="text-4xl font-800 text-[var(--color-ink)] leading-tight mb-6"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
                >
                  Built right, or not at all.
                </h2>
              </AnimateIn>
              <AnimateIn delay={130}>
                <p className="text-[var(--color-muted)] leading-relaxed text-lg">
                  Every Green Curve project follows the same standard — not because it&rsquo;s impressive on paper, but because shortcuts show up 18 months later. We build it once, and build it to stay.
                </p>
              </AnimateIn>
            </div>
            <div className="flex flex-col gap-3">
              {[
                "Proper base preparation — no shortcuts on drainage",
                "Code-compliant structures, permits where required",
                "Materials chosen for Ontario climate, not just price",
                "Polite, tidy crew — site cleaned at end of each day",
                "Written quote before any work begins",
                "We return promptly to address any issues",
                "Straight fence lines, level interlock, square frames",
                "One crew — full accountability, no finger-pointing",
              ].map((s, i) => (
                <AnimateIn key={s} delay={i * 40}>
                  <div className="flex items-start gap-3 py-3 border-b border-[var(--color-forest)]/10 last:border-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-forest)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className="text-[var(--color-muted)] text-sm">{s}</span>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-28 px-6" style={{ background: "var(--color-sand)" }}>
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-forest)]/10 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--color-forest)] mb-4">
              FAQ
            </span>
          </AnimateIn>
          <AnimateIn delay={70}>
            <h2
              className="text-4xl md:text-5xl font-800 text-[var(--color-ink)] mb-12 leading-tight"
              style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            >
              Good questions, straight answers.
            </h2>
          </AnimateIn>
          <AnimateIn delay={140}>
            <div>
              {faqs.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <h2
              className="text-3xl md:text-4xl font-800 text-[var(--color-ink)] mb-8 text-center"
              style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            >
              Serving the GTA
            </h2>
          </AnimateIn>
          <AnimateIn delay={60}>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Brampton", "Mississauga", "Toronto", "Etobicoke", "Oakville",
                "Burlington", "Vaughan", "Woodbridge", "Caledon", "Bolton",
                "Georgetown", "Milton", "Halton Hills",
              ].map((city, i) => (
                <span
                  key={city}
                  className="px-4 py-2 rounded-full border border-[var(--color-forest)]/20 text-sm font-medium text-[var(--color-muted)] hover:border-[var(--color-forest)]/50 hover:text-[var(--color-ink)] transition-colors duration-200"
                  style={{
                    opacity: 1,
                    transitionDelay: `${i * 20}ms`,
                  }}
                >
                  {city}
                </span>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* CONTACT — forest dark CTA block */}
      <section id="contact" className="py-28 px-6" style={{ background: "var(--color-forest)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <span className="inline-block px-3 py-1 rounded-full border border-[var(--color-copper)]/40 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--color-copper-light)] mb-4">
              Get Started
            </span>
          </AnimateIn>
          <AnimateIn delay={70}>
            <h2
              className="text-4xl md:text-5xl font-800 text-[var(--color-bone)] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            >
              Ready to transform your outdoor space?
            </h2>
          </AnimateIn>
          <AnimateIn delay={130}>
            <p className="text-[var(--color-bone)]/65 text-lg mb-12 leading-relaxed">
              Call or text for a free, no-obligation quote. We come to your property, walk the space, and put it in writing — usually within a day or two.
            </p>
          </AnimateIn>

          <AnimateIn delay={200}>
            <div
              className="rounded-3xl p-8 md:p-10 max-w-sm mx-auto"
              style={{ background: "oklch(36% 0.09 148 / 0.5)", border: "1px solid oklch(62% 0.11 52 / 0.25)" }}
            >
              <div className="text-[var(--color-bone)]/60 text-sm uppercase tracking-wider mb-3">Call or Text</div>
              <a
                href="tel:+14167121265"
                className="block text-4xl font-900 text-[var(--color-copper-light)] hover:text-[var(--color-copper)] transition-colors mb-6"
                style={{ fontFamily: "var(--font-display)", fontWeight: 900 }}
              >
                416-712-1265
              </a>
              <a
                href="tel:+14167121265"
                className="inline-flex items-center justify-center gap-3 w-full px-7 py-4 rounded-2xl bg-[var(--color-copper)] text-white font-bold text-base hover:bg-[var(--color-copper-light)] transition-colors"
                style={{ transition: "background-color 0.2s cubic-bezier(0.23,1,0.32,1), transform 0.1s" }}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6.24 6.24l1.21-1.21a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.03z" />
                </svg>
                Get Your Free Quote
              </a>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--color-ink)", borderTop: "1px solid oklch(100% 0 0 / 0.08)" }} className="py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div
              className="text-xl font-800 text-[var(--color-bone)] mb-1"
              style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            >
              Green Curve Landscape & Renovation
            </div>
            <div className="text-xs text-[var(--color-bone)]/50">Brampton · Mississauga · GTA</div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1">
            <a
              href="tel:+14167121265"
              className="text-[var(--color-copper-light)] font-semibold hover:text-[var(--color-copper)] transition-colors"
            >
              416-712-1265
            </a>
            <div className="text-xs text-[var(--color-bone)]/40">
              © {new Date().getFullYear()} Green Curve Landscape & Renovation. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
