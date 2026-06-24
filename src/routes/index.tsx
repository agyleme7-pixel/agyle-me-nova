import { createFileRoute, Link } from "@tanstack/react-router";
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
  Wrench,
  Hammer,
  Flame,
  PenTool,
  GraduationCap,
  ShieldCheck,
  Utensils,
  Factory,
  HardHat,
  Briefcase,
  Hotel,
  Store,
  Landmark,
  Truck,
  Globe2,
  Headphones,
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Check,
} from "lucide-react";
import heroTools from "@/assets/hero-tools.jpg";
import indPower from "@/assets/industry-power.jpg";
import indWelding from "@/assets/industry-welding.jpg";
import indKitchen from "@/assets/industry-kitchen.jpg";
import { SiteHeader, SiteFooter, FloatingActions } from "@/components/site-chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agyle ME — UAE Distributor of Tools, Welding, Office & Home Brands" },
      {
        name: "description",
        content:
          "Agyle Middle East General Trading LLC distributes Deli, ESAB, Tramontina, Delux and Super Deal across the UAE — power tools, welding, office supplies, kitchenware and industrial products.",
      },
      {
        property: "og:title",
        content: "Agyle ME — UAE Distributor of World-Class Tools & Industrial Brands",
      },
      {
        property: "og:description",
        content:
          "Importer, wholesaler and marketplace seller of Deli, ESAB, Tramontina, Delux and Super Deal across the UAE and GCC.",
      },
      { property: "og:url", content: "/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Agyle Middle East General Trading LLC",
          alternateName: "Agyle ME",
          url: "https://agyleme.com",
          description:
            "UAE distributor, importer, wholesaler and marketplace seller of power tools, welding equipment, office supplies, kitchenware and industrial products.",
          areaServed: ["AE", "GCC"],
          brand: ["DELI", "ESAB", "TRAMONTINA", "DELUX", "SUPER DEAL"],
        }),
      },
    ],
  }),
  component: AgylePage,
});

/* ---------------- Helpers ---------------- */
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
    <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground backdrop-blur">
      <span className="size-1.5 rounded-full bg-primary" />
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-[3.5rem]">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-lg text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    { href: "#brands", label: "Brands" },
    { href: "#categories", label: "Categories" },
    { href: "#marketplaces", label: "Marketplaces" },
    { href: "#industries", label: "Industries" },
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
            scrolled ? "glass-dark shadow-elegant" : "bg-transparent"
          }`}
        >
          <a href="#" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground shadow-elegant">
              <span className="font-display text-base font-bold">A</span>
            </span>
            <div className="leading-tight">
              <div className="font-display text-base font-semibold tracking-wide">
                AGYLE<span className="text-primary"> ME</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                General Trading LLC
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:brightness-110 md:inline-flex"
            >
              Get a Quote <ArrowRight className="size-4" />
            </a>
            <button
              className="grid size-9 place-items-center rounded-md border border-border/60 md:hidden"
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
              className="glass-dark mt-2 overflow-hidden rounded-2xl p-2 md:hidden"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm text-foreground hover:bg-muted"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-md bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Get a Quote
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
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(e.clientX - r.left - r.width / 2);
        my.set(e.clientY - r.top - r.height / 2);
      }}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background pt-28"
    >
      {/* Background */}
      <motion.div style={{ y: imgY }} className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={heroTools}
          alt=""
          className="size-full scale-110 object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="bg-grid absolute inset-0 opacity-[0.25]" />
      </motion.div>

      {/* Mouse glow */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[130px]"
      />
      <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-[420px] rounded-full bg-accent/25 blur-[120px] animate-blob" />

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <Eyebrow>UAE Distributor · Importer · Wholesaler</Eyebrow>

          <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
            Powering industries,{" "}
            <span className="text-gradient">businesses & workspaces</span>{" "}
            across the UAE.
          </h1>

          <p className="mt-7 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Trusted distributor of world-class tools, stationery, welding
            solutions, office supplies and household products — from authorized
            brands to retailers, dealers and marketplaces across the GCC.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#categories"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-elegant transition hover:brightness-110"
            >
              Explore Products
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-md border border-border/70 bg-background/60 px-6 py-3.5 text-base font-semibold text-foreground backdrop-blur transition hover:bg-muted"
            >
              Contact Us
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Brand strip */}
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-l-2 border-primary/70 pl-5">
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Authorized brands
            </span>
            {["DELI", "ESAB", "TRAMONTINA", "DELUX", "SUPER DEAL"].map((b) => (
              <span
                key={b}
                className="font-display text-sm font-bold tracking-[0.18em] text-foreground/85"
              >
                {b}
              </span>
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
            className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-primary to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Company Overview / Counters ---------------- */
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

function CompanyOverview() {
  const stats = [
    { v: 12, s: "+", l: "Years in business" },
    { v: 10, s: "+", l: "Product categories" },
    { v: 5, s: "", l: "Brands represented" },
    { v: 4, s: "", l: "Marketplaces live" },
    { v: 250, s: "+", l: "Dealer network" },
  ];
  return (
    <Section className="border-y border-border/40 bg-background">
      <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1.5fr]">
        <div>
          <Eyebrow>About Agyle ME</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            A UAE general trading company built around{" "}
            <span className="text-gradient">trusted global brands</span>.
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Agyle Middle East General Trading LLC imports, distributes and
            supplies professional tools, welding equipment, office and school
            supplies, kitchenware and industrial products to retailers, dealers,
            wholesalers and online marketplaces across the UAE and GCC.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="bg-card p-6"
            >
              <div className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {s.l}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Our Brands ---------------- */
type Brand = {
  name: string;
  tagline: string;
  products: string[];
  blurb: string;
  swatch: string; // tailwind gradient class string applied to a div
};

const BRANDS: Brand[] = [
  {
    name: "DELI",
    tagline: "Global tools, office & stationery",
    blurb:
      "A global brand spanning power tools, hand tools, office supplies, school stationery, storage and safe boxes — engineered for professional and everyday use.",
    products: [
      "Power Tools",
      "Hand Tools",
      "Office Supplies",
      "School Supplies",
      "Stationery",
      "Storage Products",
      "Safe Boxes",
    ],
    swatch: "from-[#c83232] to-[#7a0f0f]",
  },
  {
    name: "ESAB",
    tagline: "Welding & cutting technology",
    blurb:
      "A globally trusted welding brand delivering welding machines, consumables and industrial welding solutions for fabrication, construction and manufacturing.",
    products: ["Welding Machines", "Welding Consumables", "Industrial Welding Solutions"],
    swatch: "from-[#ffd400] to-[#a67100]",
  },
  {
    name: "TRAMONTINA",
    tagline: "Kitchenware, cookware & tools",
    blurb:
      "An international brand offering professional cookware, kitchenware, BBQ products, garden tools and trade-grade hand tools, crafted to last.",
    products: ["Kitchenware", "Cookware", "Garden Tools", "Professional Tools", "BBQ Products"],
    swatch: "from-[#1e8e4a] to-[#0d3f23]",
  },
  {
    name: "DELUX",
    tagline: "Technology & office productivity",
    blurb:
      "Reliable technology accessories and office productivity products that keep modern workspaces running.",
    products: ["Office Tech", "Productivity Accessories", "Workspace Essentials"],
    swatch: "from-[#3b82f6] to-[#1e3a8a]",
  },
  {
    name: "SUPER DEAL",
    tagline: "Consumer & household",
    blurb:
      "An accessible consumer and household range designed for everyday families across the UAE.",
    products: ["Household", "Daily Essentials", "Consumer Goods"],
    swatch: "from-[#f97316] to-[#7c2d12]",
  },
];

function BrandsSection() {
  const [active, setActive] = useState(0);
  const b = BRANDS[active];
  return (
    <Section id="brands" className="relative">
      <div className="pointer-events-none absolute right-0 top-10 -z-10 size-[480px] rounded-full bg-primary/10 blur-[130px]" />
      <SectionHeader
        eyebrow="Our brands"
        title={
          <>
            World-class brands,{" "}
            <span className="text-gradient">distributed locally</span>.
          </>
        }
        subtitle="We're the UAE channel partner behind some of the most trusted names in tools, welding, office and home — bringing them to retailers, dealers and customers across the region."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        {/* Selector */}
        <div className="space-y-2">
          {BRANDS.map((br, i) => (
            <button
              key={br.name}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`group flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition-all ${
                i === active
                  ? "border-primary/70 bg-card shadow-elegant"
                  : "border-border/60 bg-card/40 hover:border-border"
              }`}
            >
              <div>
                <div className="font-display text-xl font-bold tracking-[0.14em]">
                  {br.name}
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">{br.tagline}</div>
              </div>
              <ArrowUpRight
                className={`size-5 transition ${
                  i === active ? "text-primary" : "text-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Showcase */}
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div
                className={`absolute -right-20 -top-20 size-72 rounded-full bg-gradient-to-br ${b.swatch} opacity-30 blur-3xl`}
              />
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-12 items-center rounded-md bg-gradient-to-br px-4 font-display text-xl font-bold tracking-[0.2em] text-white shadow-elegant ${b.swatch}`}
                >
                  {b.name}
                </span>
                <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  {b.tagline}
                </span>
              </div>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/90">
                {b.blurb}
              </p>

              <div className="mt-8">
                <div className="mb-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Product range
                </div>
                <div className="flex flex-wrap gap-2">
                  {b.products.map((p) => (
                    <span
                      key={p}
                      className="rounded-md border border-border/70 bg-background/60 px-3 py-1.5 text-sm text-foreground/90"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                Enquire about {b.name} <ArrowRight className="size-4" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Product Categories ---------------- */
const CATEGORIES = [
  { icon: Wrench, t: "Power Tools", d: "Drills, grinders, saws and cordless platforms for trade and industry." },
  { icon: Hammer, t: "Hand Tools", d: "Pliers, wrenches, screwdrivers and complete professional sets." },
  { icon: Flame, t: "Welding Equipment", d: "Machines, consumables and PPE from ESAB for serious fabrication." },
  { icon: PenTool, t: "Office Supplies", d: "Everything modern workspaces run on, from Deli and Delux." },
  { icon: GraduationCap, t: "School & Stationery", d: "Stationery and school essentials, ready for back-to-school cycles." },
  { icon: ShieldCheck, t: "Safe Boxes", d: "Home and commercial safes for secure storage of valuables and documents." },
  { icon: Utensils, t: "Kitchen & Household", d: "Tramontina cookware, kitchenware, BBQ and everyday home products." },
  { icon: Factory, t: "Industrial Products", d: "Storage, workshop and industrial supplies for plants and warehouses." },
];

function Categories() {
  return (
    <Section id="categories" className="relative">
      <SectionHeader
        eyebrow="Product categories"
        title={
          <>
            Ten categories,{" "}
            <span className="text-gradient">one trusted supplier</span>.
          </>
        }
        subtitle="From the workshop floor to the office desk — we stock and supply the categories UAE businesses use every day."
      />

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.t}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
          >
            <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
            <div className="mb-5 inline-grid size-12 place-items-center rounded-md bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-primary/30 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
              <c.icon className="size-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{c.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Marketplaces ---------------- */
const MARKETPLACES = [
  { name: "Amazon UAE", note: "Multi-brand storefront" },
  { name: "Noon", note: "Featured seller" },
  { name: "Trendyol", note: "Cross-border catalog" },
  { name: "Carrefour Marketplace", note: "Retail + online" },
];

function Marketplaces() {
  return (
    <Section id="marketplaces" className="relative">
      <div className="pointer-events-none absolute -left-20 top-20 -z-10 size-[420px] rounded-full bg-primary/10 blur-[120px]" />
      <SectionHeader
        eyebrow="Marketplace presence"
        title={
          <>
            Available across leading{" "}
            <span className="text-gradient">online marketplaces</span>.
          </>
        }
        subtitle="Beyond traditional distribution, our catalog is live across the UAE's largest e-commerce platforms — making our brands instantly reachable for households and businesses."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MARKETPLACES.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-7 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
          >
            <div className="mb-6 grid size-11 place-items-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/30">
              <ShoppingCart className="size-5" />
            </div>
            <div className="font-display text-xl font-semibold tracking-tight">{m.name}</div>
            <div className="mt-1 text-sm text-muted-foreground">{m.note}</div>
            <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              View storefront <ArrowUpRight className="size-3.5" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60 sm:grid-cols-3">
        {[
          { k: "48,000+", v: "SKUs listed online" },
          { k: "GCC-wide", v: "Cross-border fulfillment" },
          { k: "24/7", v: "Marketplace operations" },
        ].map((s) => (
          <div key={s.v} className="bg-card p-6">
            <div className="font-display text-2xl font-semibold sm:text-3xl">{s.k}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {s.v}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Why Agyle ME ---------------- */
const WHY = [
  { icon: ShieldCheck, t: "Trusted UAE distributor", d: "A licensed UAE general trading company with a clean compliance record." },
  { icon: Globe2, t: "Global brand partnerships", d: "Authorized partner for DELI, ESAB, TRAMONTINA, DELUX and SUPER DEAL." },
  { icon: Truck, t: "Fast delivery network", d: "Same-day and next-day distribution across the Emirates and GCC." },
  { icon: Store, t: "Wholesale & retail supply", d: "From single pallets to full container loads — and direct to retail shelves." },
  { icon: Headphones, t: "Dedicated customer support", d: "Account managers and technical product support, not call-center scripts." },
  { icon: ShoppingCart, t: "Marketplace availability", d: "Live on Amazon UAE, Noon, Trendyol and Carrefour Marketplace." },
];

function WhySection() {
  return (
    <Section className="relative">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-32">
          <Eyebrow>Why Agyle ME</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            A distribution partner built for the long term.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Our customers come back because the inventory is real, the pricing
            is consistent and the people answering your call know the products.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {WHY.map((w, i) => (
            <motion.div
              key={w.t}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="rounded-2xl border border-border/60 bg-card p-6"
            >
              <div className="mb-4 grid size-10 place-items-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
                <w.icon className="size-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">{w.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{w.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Industries ---------------- */
const INDUSTRIES = [
  { icon: HardHat, t: "Construction" },
  { icon: Factory, t: "Manufacturing" },
  { icon: Wrench, t: "Industrial" },
  { icon: GraduationCap, t: "Education" },
  { icon: Briefcase, t: "Corporate Offices" },
  { icon: Hotel, t: "Hospitality" },
  { icon: Store, t: "Retail" },
  { icon: Landmark, t: "Government" },
];

function Industries() {
  return (
    <Section id="industries" className="relative bg-gradient-to-b from-background via-muted/20 to-background">
      <SectionHeader
        eyebrow="Industries we serve"
        title={
          <>
            From job sites to{" "}
            <span className="text-gradient">government corridors</span>.
          </>
        }
        subtitle="The breadth of our catalog means a single procurement contact for everything from welding rods to office paper."
      />

      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {INDUSTRIES.map((ind, i) => (
          <motion.div
            key={ind.t}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.05, duration: 0.45 }}
            className="group relative flex flex-col items-start gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
          >
            <span className="grid size-12 place-items-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30 transition group-hover:bg-primary group-hover:text-primary-foreground">
              <ind.icon className="size-5" />
            </span>
            <div className="font-display text-lg font-semibold tracking-tight">{ind.t}</div>
            <ArrowUpRight className="absolute right-5 top-5 size-4 text-muted-foreground transition group-hover:text-primary" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Featured Products slider ---------------- */
type Product = {
  brand: string;
  name: string;
  category: string;
  image: string;
};
const PRODUCTS: Product[] = [
  { brand: "DELI", name: "Cordless Impact Drill", category: "Power Tools", image: heroTools },
  { brand: "DELI", name: "Electronic Safe Box", category: "Safe Boxes", image: heroTools },
  { brand: "ESAB", name: "MIG Welding Machine", category: "Welding", image: indWelding },
  { brand: "TRAMONTINA", name: "Stainless Cookware Set", category: "Kitchen", image: indKitchen },
  { brand: "DELI", name: "Premium Office Stationery", category: "Office Supplies", image: indPower },
  { brand: "DELUX", name: "Workspace Tech Kit", category: "Office Tech", image: indPower },
];

function Featured() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };
  return (
    <Section className="relative">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader
          align="left"
          eyebrow="Featured products"
          title={
            <>
              A taste of the catalog.{" "}
              <span className="text-gradient">Thousands more in stock.</span>
            </>
          }
        />
        <div className="flex gap-2">
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous"
            className="grid size-10 place-items-center rounded-md border border-border/60 text-foreground transition hover:bg-muted"
          >
            <ArrowRight className="size-4 rotate-180" />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Next"
            className="grid size-10 place-items-center rounded-md border border-border/60 text-foreground transition hover:bg-muted"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {PRODUCTS.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.05, duration: 0.5 }}
            className="group relative w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-border/60 bg-card sm:w-[360px]"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <span className="absolute left-4 top-4 rounded-md bg-background/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground backdrop-blur">
                {p.brand}
              </span>
            </div>
            <div className="p-6">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {p.category}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight">
                {p.name}
              </h3>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                Request quote <ArrowRight className="size-3.5" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Partners & Clients ---------------- */
const PARTNERS = [
  "Aurelia Group", "Northbeam", "Saffron Co.", "Lumen", "Voltai", "Atlas Holdings",
  "Maris Industrial", "Kavi Trading", "Orbit FM", "Pearl Retail", "Nest Living", "Vela Hospitality",
];
function Partners() {
  return (
    <Section className="relative">
      <SectionHeader
        eyebrow="Partners & clients"
        title={
          <>
            Trusted by dealers,{" "}
            <span className="text-gradient">retailers and enterprises</span>.
          </>
        }
      />
      <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60 sm:grid-cols-3 lg:grid-cols-6">
        {PARTNERS.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 6) * 0.04, duration: 0.4 }}
            className="group grid aspect-[3/2] place-items-center bg-card text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="font-display text-base font-semibold tracking-tight grayscale transition group-hover:grayscale-0 sm:text-lg">
              {p}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */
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
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="w-full rounded-md border border-border/70 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </label>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <Section id="contact" className="relative">
      <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_1.4fr]">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 sm:p-10">
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-primary/20 blur-3xl" />
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Procurement, partnership or product enquiry?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us what you need supplied. Our team responds within one
            business day across the UAE and GCC.
          </p>

          <div className="mt-10 space-y-4">
            <ContactRow icon={MapPin} title="Dubai, United Arab Emirates" sub="Warehousing & operations across the UAE" />
            <ContactRow icon={Phone} title="+971 4 000 0000" sub="Sales & customer support" />
            <ContactRow icon={Mail} title="sales@agyleme.com" sub="General enquiries" />
            <a
              href="https://wa.me/971400000000"
              className="mt-2 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl border border-border/60">
            <iframe
              title="UAE map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=55.1%2C25.05%2C55.4%2C25.30&layer=mapnik"
              className="h-56 w-full grayscale-[0.5]"
              loading="lazy"
            />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-border/60 bg-card p-8 shadow-elegant sm:p-10"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Name" placeholder="Your name" />
            <Field label="Company" placeholder="Company / dealership" />
            <Field label="Email" type="email" placeholder="you@company.com" />
            <Field label="Phone" placeholder="+971 …" />
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Enquiry type
            </span>
            <select className="w-full rounded-md border border-border/70 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30">
              <option>Wholesale / distribution</option>
              <option>Retail partnership</option>
              <option>Marketplace / dealer enquiry</option>
              <option>Product information</option>
              <option>Other</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Message
            </span>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your requirements, products of interest and volumes…"
              className="w-full rounded-md border border-border/70 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </label>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-elegant transition hover:brightness-110"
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
                  Submit enquiry <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </form>
      </div>
    </Section>
  );
}

function ContactRow({
  icon: Icon,
  title,
  sub,
}: {
  icon: typeof MapPin;
  title: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="grid size-10 place-items-center rounded-md border border-border/60 bg-background/50 text-primary">
        <Icon className="size-4" />
      </span>
      <div>
        <div className="font-medium text-foreground">{title}</div>
        <div className="text-muted-foreground">{sub}</div>
      </div>
    </div>
  );
}

/* ---------------- Footer ---------------- */
function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="mb-3 text-sm font-semibold">{title}</div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition hover:text-foreground">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground shadow-elegant">
                <span className="font-display text-base font-bold">A</span>
              </span>
              <div className="leading-tight">
                <div className="font-display text-base font-semibold tracking-wide">
                  AGYLE<span className="text-primary"> ME</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  General Trading LLC
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Agyle Middle East General Trading LLC — UAE distributor of
              world-class tools, welding, office, school and household brands.
            </p>
          </div>
          <FooterCol title="Brands" links={["DELI", "ESAB", "TRAMONTINA", "DELUX", "SUPER DEAL"]} />
          <FooterCol
            title="Categories"
            links={["Power Tools", "Welding", "Office Supplies", "Kitchenware", "Safe Boxes"]}
          />
          <div>
            <div className="mb-3 text-sm font-semibold">Get in touch</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Dubai, United Arab Emirates</li>
              <li>sales@agyleme.com</li>
              <li>+971 4 000 0000</li>
            </ul>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex overflow-hidden rounded-md border border-border/70 bg-background"
            >
              <input
                type="email"
                required
                placeholder="Newsletter email"
                className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none"
              />
              <button className="bg-primary px-4 text-sm font-semibold text-primary-foreground">
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Agyle Middle East General Trading LLC. All rights reserved.</div>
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

/* ---------------- Floating actions ---------------- */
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
            <span className="grid size-10 place-items-center rounded-md bg-primary text-primary-foreground">
              <span className="font-display text-base font-bold">A</span>
            </span>
            <span className="font-display text-xl font-semibold tracking-wide">
              AGYLE<span className="text-primary"> ME</span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Page ---------------- */
function AgylePage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <LoadingOverlay />
      <Navbar />
      <main>
        <Hero />
        <CompanyOverview />
        <BrandsSection />
        <Categories />
        <Marketplaces />
        <WhySection />
        <Industries />
        <Featured />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
