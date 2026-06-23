import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  AnimatePresence,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Store,
  Truck,
  Package,
  LineChart,
  Megaphone,
  Sparkles,
  Rocket,
  Check,
  Star,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Moon,
  Sun,
  ArrowUp,
  Menu,
  X,
} from "lucide-react";
import heroBoxes from "@/assets/hero-boxes.jpg";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agyle ME — Powering E-Commerce Growth Across the UAE" },
      {
        name: "description",
        content:
          "Agyle ME helps brands scale on Amazon, Noon, Carrefour and leading UAE marketplaces through distribution, marketplace management and growth strategy.",
      },
      { property: "og:title", content: "Agyle ME — Powering E-Commerce Growth Across the UAE" },
      {
        property: "og:description",
        content:
          "Distribution, marketplace management and growth for ambitious brands selling in the UAE.",
      },
      { property: "og:url", content: "/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Agyle ME",
          url: "https://agyleme.com",
          description:
            "UAE-based e-commerce distribution and marketplace management company.",
          areaServed: "AE",
          sameAs: [],
        }),
      },
    ],
  }),
  component: AgylePage,
});

/* ---------------- Theme toggle (local, optional dark) ---------------- */
function useTheme() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

/* ---------------- Section wrapper ---------------- */
function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`section-pad relative ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">{children}</div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </div>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#why", label: "Why Agyle" },
    { href: "#work", label: "Work" },
    { href: "#process", label: "Process" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`flex items-center justify-between gap-6 rounded-2xl px-4 py-3 transition-all duration-300 ${
            scrolled ? "glass shadow-elegant" : "bg-transparent"
          }`}
        >
          <a href="#" className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-elegant">
              <span className="font-display text-sm font-bold">A</span>
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Agyle<span className="text-accent">.</span>ME
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              aria-label="Toggle theme"
              onClick={onToggle}
              className="hidden size-9 place-items-center rounded-lg border border-border/60 text-muted-foreground transition hover:bg-muted hover:text-foreground sm:grid"
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant transition hover:opacity-95 md:inline-flex"
            >
              Get Started <ArrowRight className="size-4" />
            </a>
            <button
              className="grid size-9 place-items-center rounded-lg border border-border/60 md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass mt-2 overflow-hidden rounded-2xl p-2 md:hidden"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-muted"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-lg bg-gradient-to-r from-primary to-accent px-3 py-2.5 text-center text-sm font-medium text-primary-foreground"
              >
                Get Started
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Mouse follow glow
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background pt-28"
    >
      {/* Background image */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={heroBoxes}
          alt=""
          className="size-full object-cover opacity-[0.55] dark:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <div className="bg-grid absolute inset-0 opacity-[0.35]" />
      </div>

      {/* Floating gradients */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute -top-20 left-1/2 -z-10 size-[520px] -translate-x-1/2 rounded-full bg-primary/30 blur-[120px]"
      />
      <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-[420px] rounded-full bg-accent/30 blur-[120px] animate-blob" />
      <div className="pointer-events-none absolute -right-32 top-32 -z-10 size-[420px] rounded-full bg-primary/20 blur-[140px] animate-blob" />

      <motion.div
        style={{ y, opacity }}
        className="mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="mb-6 flex items-center gap-2">
            <Eyebrow>UAE E-Commerce Distribution & Marketplace Growth</Eyebrow>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-tight">
            Powering{" "}
            <span className="text-gradient">e-commerce growth</span>
            <br className="hidden sm:block" /> across the UAE.
          </h1>

          <p className="mt-7 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            We help ambitious brands scale on Amazon, Noon, Carrefour and the
            region's leading marketplaces — through distribution, marketplace
            management, logistics and conversion-grade strategy.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-base font-medium text-primary-foreground shadow-elegant transition hover:translate-y-[-1px] hover:shadow-[0_24px_60px_-20px_color-mix(in_oklch,var(--brand)_55%,transparent)]"
            >
              Get Started
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-border/70 bg-background/60 px-6 py-3.5 text-base font-medium text-foreground backdrop-blur transition hover:bg-muted"
            >
              Contact Us
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* mini stat strip */}
          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-6">
            {[
              { k: "120+", v: "Brand partners" },
              { k: "5★", v: "Account managers" },
              { k: "24/7", v: "UAE operations" },
            ].map((s) => (
              <div key={s.v} className="border-l border-border/60 pl-4">
                <div className="font-display text-2xl font-semibold sm:text-3xl">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span>Scroll</span>
        <div className="relative h-10 w-[1px] overflow-hidden bg-border">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-accent to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Trusted By marquee ---------------- */
const PARTNERS = ["amazon.ae", "noon", "Carrefour", "Sharaf DG", "LuLu", "talabat", "Mumzworld", "Ounass"];
function TrustedBy() {
  const row = [...PARTNERS, ...PARTNERS];
  return (
    <section className="relative border-y border-border/60 bg-background py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="mb-8 text-center text-xs uppercase tracking-[0.32em] text-muted-foreground">
          Trusted across the UAE's leading marketplaces
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max gap-16 animate-marquee">
            {row.map((p, i) => (
              <span
                key={i}
                className="font-display whitespace-nowrap text-2xl font-semibold text-muted-foreground/80 sm:text-3xl"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Counter ---------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

function Stats() {
  const stats = [
    { v: 120, s: "+", l: "Brands managed" },
    { v: 48000, s: "+", l: "Products listed" },
    { v: 2500000, s: "+", l: "Orders processed" },
    { v: 18, s: "+", l: "Marketplace partners" },
  ];
  return (
    <Section className="bg-background">
      <div className="grid grid-cols-2 gap-6 rounded-3xl border border-border/60 bg-gradient-to-br from-muted/40 to-background p-8 sm:p-12 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            className="text-center sm:text-left"
          >
            <div className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <Counter to={s.v} suffix={s.s} />
            </div>
            <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">
              {s.l}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Services ---------------- */
const SERVICES = [
  { icon: ShoppingBag, t: "Amazon Vendor Management", d: "End-to-end vendor central operations, chargebacks, and catalog health." },
  { icon: Store, t: "Amazon Seller Management", d: "Account growth, FBA strategy, account health and reinstatement support." },
  { icon: Package, t: "Noon Marketplace Management", d: "Listings, promotions, and partner manager relationships, handled." },
  { icon: Truck, t: "E-commerce Distribution", d: "Authorized distribution across UAE retail and online channels." },
  { icon: Rocket, t: "Fulfillment & Logistics", d: "Multi-warehouse storage, pick & pack, last-mile and returns." },
  { icon: Sparkles, t: "Product Listing Optimization", d: "Conversion-grade A+ content, imagery, SEO and localization." },
  { icon: Megaphone, t: "Advertising & PPC", d: "Sponsored Products, DSP, retail media — managed profitably." },
  { icon: LineChart, t: "Brand Growth Strategy", d: "Forecasting, pricing, assortment and channel mix for UAE growth." },
];

function Services() {
  return (
    <Section id="services" className="relative">
      <div className="pointer-events-none absolute right-0 top-20 -z-10 size-[480px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          A full-stack growth team for{" "}
          <span className="text-gradient">UAE marketplaces</span>.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Eight specialised services, one accountable team. Pick what you need —
          or hand the whole channel to us.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-elegant"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/0 to-accent/0 opacity-0 transition-opacity duration-500 group-hover:from-primary/10 group-hover:to-accent/10 group-hover:opacity-100" />
            <div className="mb-5 inline-grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-elegant transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
              <s.icon className="size-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
              Learn more <ArrowRight className="size-3.5" />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Why Choose Timeline ---------------- */
const WHY = [
  { t: "Marketplace experts", d: "A decade of category, search and merchandising expertise across UAE platforms." },
  { t: "UAE distribution network", d: "Authorized routes into major retail, grocery and online channels." },
  { t: "Dedicated account managers", d: "Named owners on your business — not a shared inbox." },
  { t: "Fast inventory movement", d: "Sell-through optimisation and weekly replenishment cycles." },
  { t: "Data-driven decisions", d: "Pricing, ads and assortment guided by daily marketplace signals." },
  { t: "Real-time reporting", d: "Live dashboards covering revenue, ad spend, returns and stock cover." },
];

function WhyChoose() {
  return (
    <Section id="why" className="relative">
      <div className="grid items-start gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <Eyebrow>Why Agyle ME</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Built like an in-house team, run like a growth lab.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            We take ownership of the channel — from P&L to PPC. Here's what
            partner brands rely on us for.
          </p>
        </div>

        <div className="relative lg:col-span-7">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
          <ol className="space-y-8">
            {WHY.map((w, i) => (
              <motion.li
                key={w.t}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="relative pl-12"
              >
                <span className="absolute left-0 top-1 grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-elegant">
                  <Check className="size-4" />
                </span>
                <h3 className="font-display text-xl font-semibold">{w.t}</h3>
                <p className="mt-1.5 text-muted-foreground">{w.d}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Success Stories ---------------- */
function MiniBar({ delay = 0, height }: { delay?: number; height: number }) {
  return (
    <motion.div
      initial={{ height: 0 }}
      whileInView={{ height }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="w-3 rounded-t-sm bg-gradient-to-t from-primary to-accent sm:w-4"
    />
  );
}

function StoryCard({
  brand,
  metric,
  label,
  bars,
  delta,
}: {
  brand: string;
  metric: string;
  label: string;
  bars: number[];
  delta: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-elegant"
    >
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">{brand}</div>
        <div className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
          {delta}
        </div>
      </div>
      <div className="mt-4">
        <div className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {metric}
        </div>
        <div className="mt-1 text-sm text-muted-foreground">{label}</div>
      </div>
      <div className="mt-6 flex h-32 items-end gap-2">
        {bars.map((h, i) => (
          <MiniBar key={i} delay={i * 0.05} height={h} />
        ))}
      </div>
    </motion.div>
  );
}

function SuccessStories() {
  return (
    <Section id="work" className="relative bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Proof, not promises</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Outcomes our partners measure in quarters, not years.
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StoryCard
          brand="Personal Care brand"
          metric="+312%"
          label="Revenue growth, 12 months"
          delta="YoY"
          bars={[24, 38, 32, 56, 48, 72, 88, 104, 92, 118, 124, 132]}
        />
        <StoryCard
          brand="Home & Living"
          metric="-41%"
          label="Days of inventory on hand"
          delta="QoQ"
          bars={[120, 112, 108, 96, 92, 84, 78, 70, 66, 62, 58, 52]}
        />
        <StoryCard
          brand="Electronics"
          metric="+2.8x"
          label="Conversion rate on Amazon"
          delta="L90D"
          bars={[18, 22, 26, 30, 38, 46, 54, 60, 68, 78, 86, 94]}
        />
        <StoryCard
          brand="Beauty"
          metric="#1"
          label="Category ranking on Noon"
          delta="Top 1%"
          bars={[40, 44, 56, 62, 68, 74, 84, 92, 96, 104, 116, 128]}
        />
      </div>
    </Section>
  );
}

/* ---------------- Process Horizontal Scroll ---------------- */
const STEPS = [
  { n: "01", t: "Consultation", d: "Channel audit, P&L review and goal alignment." },
  { n: "02", t: "Analysis", d: "Category, competitor and search demand deep-dive." },
  { n: "03", t: "Strategy", d: "Pricing, assortment, content and media roadmap." },
  { n: "04", t: "Execution", d: "Listings live, ads launched, distribution flowing." },
  { n: "05", t: "Optimisation", d: "Weekly tests on creative, bids and merchandising." },
  { n: "06", t: "Scale", d: "Expand SKUs, channels and markets profitably." },
];

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section id="process" ref={ref} className="relative h-[320vh] bg-background">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="bg-dot absolute inset-0 opacity-30" />
          <div className="absolute -top-32 left-1/3 size-[400px] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-0 right-1/3 size-[400px] rounded-full bg-accent/20 blur-[120px]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              A six-step operating system for growth.
            </h2>
          </div>

          <motion.div style={{ x }} className="flex gap-6 will-change-transform">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="relative w-[80vw] shrink-0 rounded-3xl border border-border/60 bg-card p-8 shadow-elegant sm:w-[520px]"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-6xl font-semibold text-gradient">
                    {s.n}
                  </span>
                  <span className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
                    Step
                  </span>
                </div>
                <h3 className="mt-8 font-display text-3xl font-semibold">{s.t}</h3>
                <p className="mt-3 max-w-md text-muted-foreground">{s.d}</p>
                <div className="mt-10 h-px w-full bg-gradient-to-r from-border via-accent/40 to-transparent" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Brands grid ---------------- */
const BRANDS = ["Aurelia", "Northbeam", "Saffron", "Lumen", "Voltai", "Atlas Co.", "Maris", "Kavi", "Orbit", "Pearl", "Nest", "Vela"];
function Brands() {
  return (
    <Section className="relative">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Brands we partner with</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          From challengers to category leaders.
        </h2>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {BRANDS.map((b, i) => (
          <motion.div
            key={b}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 6) * 0.04, duration: 0.4 }}
            className="group grid aspect-[3/2] place-items-center rounded-2xl border border-border/60 bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground hover:shadow-elegant"
          >
            <span className="font-display text-lg font-semibold tracking-tight grayscale transition group-hover:grayscale-0">
              {b}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Testimonials ---------------- */
const TESTIMONIALS = [
  {
    q: "Agyle ME took our Amazon UAE business from rounding-error to our second-largest channel in under a year.",
    n: "Sara H.",
    r: "Head of Digital, Personal Care",
  },
  {
    q: "They run the channel like operators. Weekly numbers, weekly decisions, weekly compounding.",
    n: "Imran K.",
    r: "Founder, Home & Living",
  },
  {
    q: "The distribution network is the real unlock — we went live in retail and online in the same quarter.",
    n: "Lena M.",
    r: "Regional GM, Beauty",
  },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(id);
  }, []);
  return (
    <Section className="relative">
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-8 sm:p-12 lg:p-16">
        <div className="absolute inset-0 -z-10 opacity-60">
          <img src={dubaiSkyline} alt="" className="size-full object-cover opacity-20" />
        </div>
        <Eyebrow>What partners say</Eyebrow>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
                className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl md:text-4xl"
              >
                "{TESTIMONIALS[i].q}"
                <footer className="mt-6 font-sans text-base font-normal text-muted-foreground">
                  <span className="text-foreground">{TESTIMONIALS[i].n}</span> ·{" "}
                  {TESTIMONIALS[i].r}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="size-4 fill-accent text-accent" />
              ))}
            </div>
            <div className="mt-3 font-display text-3xl font-semibold">4.9 / 5</div>
            <div className="text-sm text-muted-foreground">Average partner satisfaction</div>
            <div className="mt-6 flex gap-2">
              {TESTIMONIALS.map((_, k) => (
                <button
                  key={k}
                  aria-label={`Testimonial ${k + 1}`}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all ${
                    k === i ? "w-8 bg-accent" : "w-3 bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <Section id="contact" className="relative">
      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/15 via-card to-accent/10 p-8 sm:p-12">
          <Eyebrow>Let's talk</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us about your brand. We'll come back with a plan.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Whether you're launching in the UAE or scaling an existing channel,
            we'll review your business and respond within one business day.
          </p>
          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <span className="grid size-10 place-items-center rounded-xl border border-border/60 bg-background/50 text-accent">
                <MapPin className="size-4" />
              </span>
              <div>
                <div className="font-medium text-foreground">Dubai, United Arab Emirates</div>
                <div className="text-muted-foreground">Business Bay · serving the GCC</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="grid size-10 place-items-center rounded-xl border border-border/60 bg-background/50 text-accent">
                <Mail className="size-4" />
              </span>
              <div className="text-foreground">hello@agyleme.com</div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="grid size-10 place-items-center rounded-xl border border-border/60 bg-background/50 text-accent">
                <Phone className="size-4" />
              </span>
              <div className="text-foreground">+971 4 000 0000</div>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border/60">
            <iframe
              title="UAE map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=55.1%2C25.05%2C55.4%2C25.30&layer=mapnik"
              className="h-56 w-full grayscale-[0.4]"
              loading="lazy"
            />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-border/60 bg-card p-8 shadow-elegant sm:p-10"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Name" placeholder="Your name" />
            <Field label="Company" placeholder="Brand or company" />
            <Field label="Email" type="email" placeholder="you@brand.com" />
            <Field label="Phone" placeholder="+971 …" />
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your brand, channels and goals…"
              className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-base font-medium text-primary-foreground shadow-elegant transition hover:opacity-95"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.span
                  key="sent"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2"
                >
                  <Check className="size-4" /> Sent — we'll be in touch
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2"
                >
                  Send message <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <a
            href="https://wa.me/971400000000"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border/70 px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
          >
            <MessageCircle className="size-4 text-accent" /> Chat on WhatsApp
          </a>
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-elegant">
                <span className="font-display text-sm font-bold">A</span>
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                Agyle<span className="text-accent">.</span>ME
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              UAE-based e-commerce distribution and marketplace growth partner
              for ambitious brands.
            </p>
          </div>
          <FooterCol
            title="Services"
            links={["Amazon Management", "Noon Management", "Distribution", "Fulfillment", "PPC & Ads"]}
          />
          <FooterCol
            title="Company"
            links={["About", "Work", "Process", "Careers", "Contact"]}
          />
          <div>
            <div className="mb-3 text-sm font-semibold">Newsletter</div>
            <p className="mb-3 text-sm text-muted-foreground">
              UAE marketplace insights, once a month. No spam.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex overflow-hidden rounded-xl border border-border/70 bg-background"
            >
              <input
                type="email"
                required
                placeholder="you@brand.com"
                className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none"
              />
              <button className="bg-gradient-to-r from-primary to-accent px-4 text-sm font-medium text-primary-foreground">
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Agyle ME. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="mb-3 text-sm font-semibold">{title}</div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition hover:text-foreground">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Floating buttons ---------------- */
function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <a
        href="https://wa.me/971400000000"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant transition hover:scale-105"
      >
        <MessageCircle className="size-6" />
        <span className="absolute -inset-1 -z-10 rounded-full bg-[#25D366]/40 blur animate-pulse-glow" />
      </a>
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-24 right-6 z-40 grid size-11 place-items-center rounded-full border border-border/70 bg-background/80 text-foreground backdrop-blur transition hover:bg-muted"
          >
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------------- Loading overlay ---------------- */
function LoadingOverlay() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-background"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
              <span className="font-display text-base font-bold">A</span>
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              Agyle<span className="text-accent">.</span>ME
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Page ---------------- */
function AgylePage() {
  const { dark, toggle } = useTheme();
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <LoadingOverlay />
      <Navbar dark={dark} onToggle={toggle} />
      <main>
        <Hero />
        <TrustedBy />
        <Stats />
        <Services />
        <WhyChoose />
        <SuccessStories />
        <Process />
        <Brands />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
