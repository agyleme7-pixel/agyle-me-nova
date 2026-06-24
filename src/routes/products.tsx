import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Wrench, Hammer, Flame, PenTool, GraduationCap, ShieldCheck, Utensils, Factory, Package, ArrowRight,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site-chrome";
import heroTools from "@/assets/hero-tools.jpg";
import indPower from "@/assets/industry-power.jpg";
import indWelding from "@/assets/industry-welding.jpg";
import indKitchen from "@/assets/industry-kitchen.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Power Tools, Welding, Office & Kitchen Supplies UAE | Agyle ME" },
      {
        name: "description",
        content:
          "Browse Agyle ME's UAE distribution catalog: power tools, hand tools, welding equipment, office supplies, stationery, school products, safe boxes, kitchenware and industrial products.",
      },
      { property: "og:title", content: "Products — Agyle ME UAE Distribution" },
      {
        property: "og:description",
        content:
          "Power tools, welding, office, school, kitchenware and industrial products — stocked and distributed across the UAE.",
      },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

const CATEGORIES = [
  { icon: Wrench, t: "Power Tools", d: "Drills, grinders, saws and cordless platforms for trade and industry." },
  { icon: Hammer, t: "Hand Tools", d: "Pliers, wrenches, screwdrivers and complete professional sets." },
  { icon: Flame, t: "Welding Equipment", d: "ESAB welding machines, consumables and industrial PPE." },
  { icon: PenTool, t: "Office Supplies", d: "Stationery and office essentials for modern UAE workplaces." },
  { icon: GraduationCap, t: "School & Stationery", d: "Back-to-school product range from DELI and partner brands." },
  { icon: ShieldCheck, t: "Safe Boxes", d: "Home and commercial safes for secure storage of valuables and documents." },
  { icon: Utensils, t: "Kitchen & Household", d: "Tramontina cookware, kitchenware, BBQ and home essentials." },
  { icon: Factory, t: "Industrial Products", d: "Storage, workshop and industrial supplies for plants and warehouses." },
  { icon: Package, t: "Consumer Goods", d: "Daily essentials and household items under Super Deal." },
];

const FEATURED = [
  { brand: "DELI", name: "Cordless Impact Drill", category: "Power Tools", image: heroTools },
  { brand: "DELI", name: "Electronic Safe Box", category: "Safe Boxes", image: heroTools },
  { brand: "ESAB", name: "MIG Welding Machine", category: "Welding", image: indWelding },
  { brand: "TRAMONTINA", name: "Stainless Cookware Set", category: "Kitchen", image: indKitchen },
  { brand: "DELI", name: "Premium Office Stationery", category: "Office Supplies", image: indPower },
  { brand: "DELUX", name: "Workspace Tech Kit", category: "Office Tech", image: indPower },
];

function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Ten categories,{" "}
            <span className="text-gradient">one trusted supplier</span>.
          </>
        }
        subtitle="From workshop floors to office desks — we stock and supply the categories UAE businesses, retailers and households use every day."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Product categories
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 3) * 0.06, duration: 0.5 }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
              >
                <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
                <div className="mb-5 inline-grid size-12 place-items-center rounded-md bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-primary/30">
                  <c.icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-border/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Featured products
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            A taste of the catalog — thousands more SKUs in stock across all brands.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((p, i) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.05, duration: 0.5 }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md bg-background/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground backdrop-blur">
                    {p.brand}
                  </span>
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.category}</div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight">{p.name}</h3>
                  <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Request quote <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
