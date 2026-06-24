import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/brands", label: "Brands" },
  { to: "/products", label: "Products" },
  { to: "/marketplaces", label: "Marketplaces" },
  { to: "/industries", label: "Industries" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`flex items-center justify-between gap-6 rounded-2xl px-4 py-3 transition-all duration-300 ${
            scrolled ? "glass-dark shadow-elegant" : "bg-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5">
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
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                activeProps={{ className: "rounded-md px-3 py-2 text-sm text-foreground bg-muted" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden items-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:brightness-110 lg:inline-flex"
            >
              Get a Quote <ArrowRight className="size-4" />
            </Link>
            <button
              className="grid size-9 place-items-center rounded-md border border-border/60 lg:hidden"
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
              className="glass-dark mt-2 overflow-hidden rounded-2xl p-2 lg:hidden"
            >
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm text-foreground hover:bg-muted"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-md bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Get a Quote
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to?: string }[] }) {
  return (
    <div>
      <div className="mb-3 text-sm font-semibold">{title}</div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l.label}>
            {l.to ? (
              <Link to={l.to} className="transition hover:text-foreground">
                {l.label}
              </Link>
            ) : (
              <span>{l.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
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
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Agyle Middle East General Trading LLC — UAE distributor and importer
              of world-class tools, welding, office, school and household brands.
            </p>
          </div>
          <FooterCol
            title="Company"
            links={[
              { label: "About", to: "/about" },
              { label: "Brands", to: "/brands" },
              { label: "Industries", to: "/industries" },
              { label: "Contact", to: "/contact" },
            ]}
          />
          <FooterCol
            title="Catalog"
            links={[
              { label: "Products", to: "/products" },
              { label: "Marketplaces", to: "/marketplaces" },
              { label: "Power Tools", to: "/products" },
              { label: "Welding", to: "/products" },
              { label: "Office Supplies", to: "/products" },
            ]}
          />
          <div>
            <div className="mb-3 text-sm font-semibold">Get in touch</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Dubai, United Arab Emirates</li>
              <li>sales@agyleme.com</li>
              <li>+971 4 000 0000</li>
            </ul>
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

export function FloatingActions() {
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

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <FloatingActions />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/40 bg-background pt-36 pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-[0.25]" />
        <div className="absolute -left-24 top-10 size-[420px] rounded-full bg-primary/15 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 size-[420px] rounded-full bg-accent/15 blur-[130px]" />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-primary" />
            {eyebrow}
          </div>
          <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
