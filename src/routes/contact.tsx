import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { PageShell, PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Agyle ME — UAE Distribution, Wholesale & Trade Enquiries" },
      {
        name: "description",
        content:
          "Get in touch with Agyle ME for UAE distribution, wholesale supply, retail partnership and dealer enquiries. Phone, email, WhatsApp and Dubai location.",
      },
      { property: "og:title", content: "Contact Agyle ME — UAE Distribution & Wholesale" },
      {
        property: "og:description",
        content:
          "Phone, email, WhatsApp and Dubai location for procurement, wholesale and retail partnership enquiries.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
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

function ContactRow({ icon: Icon, title, sub }: { icon: typeof MapPin; title: string; sub: string }) {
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

function ContactPage() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Procurement, partnership or{" "}
            <span className="text-gradient">product enquiry</span>?
          </>
        }
        subtitle="Tell us what you need supplied. Our team responds within one business day across the UAE and GCC."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-6 lg:grid-cols-[1.1fr_1.4fr] lg:px-10">
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 sm:p-10">
            <div className="absolute -right-20 -top-20 size-72 rounded-full bg-primary/20 blur-3xl" />
            <h2 className="font-display text-2xl font-semibold tracking-tight">Get in touch</h2>
            <div className="mt-8 space-y-4">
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

          <form onSubmit={onSubmit} className="rounded-2xl border border-border/60 bg-card p-8 shadow-elegant sm:p-10">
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
                  <motion.span key="sent" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
                    <Check className="size-4" /> Sent — we'll be in touch
                  </motion.span>
                ) : (
                  <motion.span key="idle" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
                    Submit enquiry <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
