import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Our Brands — DELI, ESAB, TRAMONTINA, DELUX & SUPER DEAL | Agyle ME UAE" },
      {
        name: "description",
        content:
          "Authorized UAE distributor for DELI, ESAB, TRAMONTINA, DELUX and SUPER DEAL — power tools, welding, kitchenware, office supplies and household products.",
      },
      { property: "og:title", content: "Authorized Brands — Agyle ME UAE" },
      {
        property: "og:description",
        content:
          "DELI, ESAB, TRAMONTINA, DELUX and SUPER DEAL — distributed across the UAE and GCC by Agyle Middle East General Trading LLC.",
      },
      { property: "og:url", content: "/brands" },
    ],
    links: [{ rel: "canonical", href: "/brands" }],
  }),
  component: BrandsPage,
});

const BRANDS = [
  {
    name: "DELI",
    tagline: "Global tools, office & stationery",
    blurb:
      "A global brand spanning power tools, hand tools, office supplies, school stationery, storage and safe boxes — engineered for professional and everyday use.",
    products: ["Power Tools", "Hand Tools", "Office Supplies", "School Supplies", "Stationery", "Storage", "Safe Boxes"],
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
    products: ["Cookware", "Kitchenware", "Garden Tools", "Professional Tools", "BBQ Products"],
    swatch: "from-[#1e8e4a] to-[#0d3f23]",
  },
  {
    name: "DELUX",
    tagline: "Technology & office productivity",
    blurb:
      "Reliable technology accessories and office productivity products that keep modern UAE workspaces running.",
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

function BrandsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our brands"
        title={
          <>
            World-class brands,{" "}
            <span className="text-gradient">distributed locally</span>.
          </>
        }
        subtitle="Agyle ME is the UAE channel partner behind some of the most trusted names in tools, welding, kitchenware and office — making them available to retailers, dealers, businesses and households across the region."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:px-10">
          {BRANDS.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 sm:p-10"
            >
              <div className={`absolute -right-24 -top-24 size-80 rounded-full bg-gradient-to-br ${b.swatch} opacity-25 blur-3xl`} />
              <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
                <span className={`grid h-14 items-center rounded-md bg-gradient-to-br px-5 font-display text-2xl font-bold tracking-[0.2em] text-white shadow-elegant ${b.swatch}`}>
                  {b.name}
                </span>
                <div>
                  <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {b.tagline}
                  </div>
                  <p className="mt-3 max-w-2xl text-foreground/90">{b.blurb}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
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
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                >
                  Enquire <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
