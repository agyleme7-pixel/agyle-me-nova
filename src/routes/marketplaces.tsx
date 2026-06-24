import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ShoppingCart, ArrowUpRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/marketplaces")({
  head: () => ({
    meta: [
      { title: "Marketplace Presence — Amazon UAE, Noon, Trendyol, Carrefour | Agyle ME" },
      {
        name: "description",
        content:
          "Agyle ME products are available across leading UAE marketplaces: Amazon UAE, Noon, Trendyol and Carrefour Marketplace.",
      },
      { property: "og:title", content: "Available Across Leading UAE Marketplaces" },
      {
        property: "og:description",
        content:
          "Shop Agyle ME brands on Amazon UAE, Noon, Trendyol and Carrefour Marketplace — UAE distribution at your fingertips.",
      },
      { property: "og:url", content: "/marketplaces" },
    ],
    links: [{ rel: "canonical", href: "/marketplaces" }],
  }),
  component: MarketplacesPage,
});

const MARKETPLACES = [
  { name: "Amazon UAE", note: "Multi-brand storefront across tools, office and home." },
  { name: "Noon", note: "Featured seller for power tools, welding and kitchenware." },
  { name: "Trendyol", note: "Cross-border catalog with regional fulfillment." },
  { name: "Carrefour Marketplace", note: "Retail + online distribution across the UAE." },
];

function MarketplacesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Marketplace presence"
        title={
          <>
            Available across leading{" "}
            <span className="text-gradient">UAE marketplaces</span>.
          </>
        }
        subtitle="Beyond traditional distribution, our catalog is live across the UAE's largest online platforms — putting authorized brands one click away from households and businesses."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-2">
            {MARKETPLACES.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
              >
                <div className="mb-6 grid size-11 place-items-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/30">
                  <ShoppingCart className="size-5" />
                </div>
                <div className="font-display text-2xl font-semibold tracking-tight">{m.name}</div>
                <div className="mt-2 text-sm text-muted-foreground">{m.note}</div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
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
        </div>
      </section>
    </PageShell>
  );
}
