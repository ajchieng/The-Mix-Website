"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, Users, Radio, TrendingUp } from "lucide-react";

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(22px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PHRASES = [
  "industry access you can't chat gpt",
  "a room where doors actually open",
  "the network Harvard forgot to build",
  "real relationships. real industry.",
];

const PILLARS = [
  {
    n: "01", Icon: Users,
    title: "Artist Networking",
    body: "Build direct relationships between student artists, producers, and business-minded collaborators across Boston's music ecosystem.",
  },
  {
    n: "02", Icon: Radio,
    title: "Industry Exposure",
    body: "Run panels, listening rooms, and guest sessions with alumni and professionals from music, media, and entertainment.",
  },
  {
    n: "03", Icon: TrendingUp,
    title: "Career Development",
    body: "Support members with project launches, branding strategy, and business fundamentals for sustainable careers in music.",
  },
];

const EVENTS = [
  {
    tag: "Listening Room", date: "Mar 2025",
    title: "Off The Record: Spring Showcase",
    body: "A curated evening of works-in-progress from Mix members, with live feedback from industry guests.",
    img: "1598488035139-bdbb2231ce04",
  },
  {
    tag: "Panel", date: "Feb 2025",
    title: "Breaking In: A&R & Label Strategy",
    body: "Three label executives from Atlantic, Def Jam, and Republic join for a candid conversation on artist development.",
    img: "1540575861122-a6f98c80df8a",
  },
  {
    tag: "Workshop", date: "Jan 2025",
    title: "Sync Licensing Masterclass",
    body: "Learn how to pitch your music for film, TV, and advertising with veteran music supervisor Mia Torres.",
    img: "1511379938547-c1f69419868d",
  },
];

const STATS = [
  { value: "120+", label: "Active Members" },
  { value: "18",   label: "Events / Year"  },
  { value: "30+",  label: "Guest Speakers" },
  { value: "5",    label: "Universities"   },
];

const NAV = ["The Hub", "Join The Mix", "The Team", "Contact", "Press"];

// ─── Label component ──────────────────────────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-mono text-[8.5px] tracking-[0.3em] uppercase text-primary">
      <span className="block h-px w-5 bg-primary flex-shrink-0" />
      {children}
    </span>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [typed, setTyped]           = useState("");
  const [phraseIdx, setPhraseIdx]   = useState(0);
  const [deleting, setDeleting]     = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    if (!deleting && typed === phrase) {
      const t = setTimeout(() => setDeleting(true), 2800);
      return () => clearTimeout(t);
    }
    if (deleting && typed === "") {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % PHRASES.length);
      return;
    }
    const t = setTimeout(
      () => setTyped(deleting ? phrase.slice(0, typed.length - 1) : phrase.slice(0, typed.length + 1)),
      deleting ? 30 : 65
    );
    return () => clearTimeout(t);
  }, [typed, deleting, phraseIdx]);

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden font-sans antialiased">

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/97 backdrop-blur-2xl border-b border-border shadow-[0_1px_0_0_rgba(139,92,246,0.08)]" : "bg-transparent"
      }`}>
        <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />
        <div className="mx-auto max-w-7xl px-8 h-[58px] flex items-center justify-between">
          <a href="#" className="group flex flex-col gap-[3px] leading-none">
            <span className="font-display text-[1.05rem] font-bold tracking-[0.08em] uppercase text-foreground group-hover:text-primary transition-colors duration-200">
              The Mix
            </span>
            <span className="font-mono text-[7px] tracking-[0.26em] uppercase text-muted-foreground">
              Harvard × Berkeley
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((link) => (
              <a key={link} href="#"
                className="font-sans text-[12.5px] tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-200"
              >{link}</a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#join"
              className="hidden md:inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-5 py-2 text-[12.5px] font-medium tracking-wide hover:bg-primary/80 transition-colors duration-200"
            >
              Apply Now <ArrowRight size={11} />
            </a>
            <button
              className="md:hidden text-muted-foreground hover:text-foreground p-1 transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-background/99 backdrop-blur-2xl border-t border-border px-8 py-7 flex flex-col gap-5">
            {NAV.map((link) => (
              <a key={link} href="#" onClick={() => setMobileOpen(false)}
                className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
              >{link}</a>
            ))}
            <a href="#join" onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-5 py-2.5 text-[12.5px] font-medium w-fit mt-1"
            >Apply Now <ArrowRight size={11} /></a>
          </div>
        )}
      </header>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-end pb-24 pt-36 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1800&h=1200&fit=crop&auto=format&q=80"
            alt="Live music performance"
            className="w-full h-full object-cover object-center"
            style={{ filter: "brightness(0.28) saturate(0.6)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/98 via-background/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
          {/* Soft purple bloom */}
          <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-primary/8 blur-[120px] pointer-events-none" />
        </div>

        <div className="relative mx-auto max-w-7xl px-8 w-full">
          <div
            style={{ opacity: 1, transform: "none" }}
            className="flex flex-col gap-0"
          >
            <div className="mb-8">
              <Label>Harvard × Berkeley Music Industry Network</Label>
            </div>

            <h1
              className="font-display font-bold leading-[0.92] max-w-[14ch] mb-7"
              style={{ fontSize: "clamp(2.75rem, 6vw, 5.25rem)", letterSpacing: "-0.015em" }}
            >
              One network.
              <br />
              <em className="text-primary not-italic">Endless sound.</em>
            </h1>

            <p className="font-sans text-muted-foreground text-[14.5px] max-w-[38ch] leading-[1.8] mb-10">
              The Mix helps students build momentum through practical programming,
              peer collaboration, and direct industry access — with members from
              Babson, Northeastern, and Emerson.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-24">
              <a href="#hub"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 font-medium text-[13px] tracking-wide hover:bg-primary/80 transition-all duration-200 hover:gap-3"
              >
                Explore Programs <ArrowRight size={12} />
              </a>
              <a href="#contact"
                className="inline-flex items-center gap-2 border border-foreground/18 text-foreground/75 px-7 py-3 font-medium text-[13px] tracking-wide hover:border-foreground/40 hover:text-foreground transition-all duration-200"
              >
                Get In Touch
              </a>
            </div>

            {/* Stats bar */}
            <div className="flex flex-wrap gap-12 pt-8 border-t border-border/40">
              {STATS.map(({ value, label }, i) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <span
                    className="font-display font-bold leading-none tabular-nums"
                    style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)" }}
                  >
                    {value}
                  </span>
                  <span className="font-mono text-[8px] tracking-[0.25em] uppercase text-muted-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ── TYPEWRITER ──────────────────────────────────────────────────────── */}
      <section className="relative py-44 md:py-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card via-[#0E0828] to-card" />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(#8B5CF6 1px, transparent 1px), linear-gradient(90deg, #8B5CF6 1px, transparent 1px)", backgroundSize: "72px 72px" }}
        />
        {/* Bloom */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/6 blur-[100px] pointer-events-none" />

        <div className="relative mx-auto max-w-5xl px-8 text-center">
          <Reveal>
            <span className="font-mono text-[8.5px] tracking-[0.32em] uppercase text-muted-foreground block mb-10">
              What we actually offer
            </span>
            <p
              className="font-display font-bold text-foreground leading-tight min-h-[1.15em]"
              style={{ fontSize: "clamp(1.85rem, 4.5vw, 4rem)", letterSpacing: "-0.015em" }}
            >
              {typed}
              <span
                className="inline-block bg-primary ml-1.5 align-middle animate-[blink_1s_step-end_infinite]"
                style={{ width: "2px", height: "0.78em" }}
              />
            </p>
          </Reveal>
        </div>
        <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
      </section>

      {/* ── PILLARS ─────────────────────────────────────────────────────────── */}
      <section id="hub" className="py-28 md:py-40 border-t border-border">
        <div className="mx-auto max-w-7xl px-8">
          <Reveal className="grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-20 mb-20 items-end">
            <div>
              <Label>Core Pillars</Label>
              <h2
                className="font-display font-bold leading-[1.05] mt-5"
                style={{ fontSize: "clamp(2rem, 3.2vw, 2.6rem)", letterSpacing: "-0.015em" }}
              >
                What We Focus On
              </h2>
            </div>
            <p className="font-sans text-muted-foreground text-[14px] leading-[1.85] max-w-[52ch] md:ml-auto">
              Every program connects back to one of three outcomes: relationships,
              visibility, and career readiness — not abstract values, but the
              measurable result of every event, session, and resource we run.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {PILLARS.map(({ n, Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="bg-background h-full p-10 group hover:bg-card transition-colors duration-300 cursor-default flex flex-col">
                  <div className="flex items-start justify-between mb-12">
                    <span className="font-mono text-[8px] tracking-[0.22em] uppercase text-muted-foreground">{n}</span>
                    <Icon size={15} className="text-primary/60 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <h3
                    className="font-display font-bold mb-4 leading-snug group-hover:text-primary transition-colors duration-300"
                    style={{ fontSize: "1.2rem", letterSpacing: "-0.005em" }}
                  >
                    {title}
                  </h3>
                  <p className="font-sans text-muted-foreground text-[13px] leading-[1.8] mt-auto">
                    {body}
                  </p>
                  <div className="mt-10 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-primary">Learn more</span>
                    <ArrowRight size={9} className="text-primary" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS ──────────────────────────────────────────────────────────── */}
      <section id="events" className="py-28 md:py-40 border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <Label>Recent Programming</Label>
              <h2
                className="font-display font-bold leading-[1.05] mt-5"
                style={{ fontSize: "clamp(2rem, 3.2vw, 2.6rem)", letterSpacing: "-0.015em" }}
              >
                Off The Record
              </h2>
            </div>
            <a href="#"
              className="inline-flex items-center gap-2 font-mono text-[8px] tracking-[0.22em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-200 group shrink-0 pb-1"
            >
              View all events
              <ArrowRight size={9} className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {EVENTS.map(({ tag, date, title, body, img }, i) => (
              <Reveal key={title} delay={i * 80}>
                <article className="group cursor-pointer flex flex-col h-full">
                  <div className="relative overflow-hidden aspect-[16/10] mb-6 bg-muted flex-shrink-0">
                    <img
                      src={`https://images.unsplash.com/photo-${img}?w=640&h=400&fit=crop&auto=format&q=70`}
                      alt={title}
                      className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]"
                      style={{ filter: "brightness(0.5) saturate(0.6)" }}
                    />
                    <div className="absolute inset-0 bg-background/25 group-hover:bg-background/5 transition-colors duration-500" />
                    <span className="absolute top-4 left-4 font-mono text-[7.5px] tracking-[0.22em] uppercase bg-primary text-primary-foreground px-2.5 py-1.5">
                      {tag}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1">
                    <span className="font-mono text-[8px] tracking-[0.22em] uppercase text-muted-foreground mb-2.5">
                      {date}
                    </span>
                    <h3
                      className="font-display font-bold mb-3 leading-snug group-hover:text-primary transition-colors duration-300"
                      style={{ fontSize: "1.1rem", letterSpacing: "-0.005em" }}
                    >
                      {title}
                    </h3>
                    <p className="font-sans text-muted-foreground text-[13px] leading-[1.8] flex-1">
                      {body}
                    </p>
                    <div className="mt-6 pt-5 border-t border-border/60">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.2em] uppercase text-primary group-hover:gap-2.5 transition-all duration-200">
                        Read more <ArrowRight size={9} />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE ───────────────────────────────────────────────────────────── */}
      <section className="border-t border-border py-28 md:py-36">
        <div className="mx-auto max-w-5xl px-8">
          <Reveal>
            <div className="grid md:grid-cols-[140px_1fr] gap-12 md:gap-24 items-start">
              <div className="pt-1.5">
                <div className="h-px w-7 bg-primary mb-5" />
                <span className="font-mono text-[8px] tracking-[0.28em] uppercase text-muted-foreground leading-loose block">
                  From the<br />community
                </span>
              </div>
              <blockquote>
                <p
                  className="font-display font-bold text-foreground leading-[1.18] mb-9"
                  style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.9rem)", letterSpacing: "-0.01em" }}
                >
                  "The Mix gave me a direct line to A&R contacts I would have
                  spent years trying to reach on my own. It's not about who you
                  know — it's about who you're in the room with."
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary/12 border border-primary/20 flex-shrink-0" />
                  <div>
                    <div className="font-sans text-[13px] font-medium text-foreground leading-none mb-1.5">
                      Jordan M.
                    </div>
                    <div className="font-mono text-[7.5px] tracking-[0.18em] uppercase text-muted-foreground">
                      Harvard '24 · A&R, Columbia Records
                    </div>
                  </div>
                </footer>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── JOIN CTA ────────────────────────────────────────────────────────── */}
      <section id="join" className="relative py-40 md:py-56 border-t border-border overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=1600&h=900&fit=crop&auto=format&q=65"
            alt="Studio mixing board"
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.18) saturate(0.4)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/85" />
          {/* Purple bloom */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-primary/8 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-xl px-8 text-center">
          <Reveal>
            <div className="flex justify-center mb-7">
              <div className="h-px w-7 bg-primary" />
            </div>
            <Label>Membership</Label>
            <h2
              className="font-display font-bold leading-[1.04] mt-5 mb-6"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", letterSpacing: "-0.015em" }}
            >
              Ready to be part<br />of the mix?
            </h2>
            <p className="font-sans text-muted-foreground text-[14.5px] mb-10 leading-[1.8] max-w-[40ch] mx-auto">
              Applications open each semester. We look for students serious about
              music — whether you make it, market it, or fund it.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="#"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 font-medium text-[13px] tracking-wide hover:bg-primary/80 transition-all duration-200 hover:gap-3"
              >
                Apply for Membership <ArrowRight size={12} />
              </a>
              <a href="#"
                className="inline-flex items-center gap-2 border border-foreground/18 text-foreground/75 px-8 py-3 font-medium text-[13px] tracking-wide hover:border-foreground/40 hover:text-foreground transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-card/60">
        <div className="mx-auto max-w-7xl px-8 py-16">
          <div className="grid md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-12 md:gap-8 mb-14">
            <div>
              <div
                className="font-display font-bold tracking-[0.06em] uppercase text-foreground mb-1.5"
                style={{ fontSize: "1rem" }}
              >
                The Mix
              </div>
              <div className="font-mono text-[7px] tracking-[0.24em] uppercase text-muted-foreground mb-6">
                Harvard × Berkeley Music Industry Network
              </div>
              <p className="font-sans text-[12.5px] text-muted-foreground leading-[1.8] max-w-[26ch]">
                Building the next generation of music industry leaders across
                Boston's university community.
              </p>
            </div>

            {[
              { h: "Navigate",  links: ["Home", "The Hub", "The Team", "Press"] },
              { h: "Community", links: ["Join The Mix", "Contact", "Alumni"] },
              { h: "Follow",    links: ["Instagram", "LinkedIn", "Spotify"] },
            ].map(({ h, links }) => (
              <div key={h}>
                <div className="font-mono text-[7.5px] tracking-[0.26em] uppercase text-muted-foreground mb-6">{h}</div>
                <nav className="flex flex-col gap-3.5">
                  {links.map((l) => (
                    <a key={l} href="#"
                      className="font-sans text-[12.5px] text-muted-foreground hover:text-foreground transition-colors duration-200 inline-flex items-center gap-1.5 group w-fit"
                    >
                      {l}
                      {h === "Follow" && (
                        <ArrowUpRight size={9} className="opacity-0 group-hover:opacity-50 transition-opacity" />
                      )}
                    </a>
                  ))}
                </nav>
              </div>
            ))}
          </div>

          <div className="pt-7 border-t border-border flex flex-col md:flex-row justify-between gap-2">
            <span className="font-mono text-[8.5px] tracking-widest uppercase text-muted-foreground/60">
              © 2025 The Mix. All rights reserved.
            </span>
            <span className="font-mono text-[8.5px] tracking-widest uppercase text-muted-foreground/60">
              Boston, MA
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
