import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ShieldCheck, Globe2, Truck, Store, Headphones, ShoppingCart, ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Agyle ME — UAE Trading, Import & Distribution Company" },
      {
        name: "description",
        content:
          "Agyle Middle East General Trading LLC is a UAE-based distributor, importer and wholesaler of tools, welding, office and household brands across the UAE and GCC.",
      },
      { property: "og:title", content: "About Agyle ME — UAE Trading & Distribution" },
      {
        property: "og:description",
        content:
          "A UAE general trading company importing and distributing global brands across retail, wholesale, B2B and online marketplaces.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: ShieldCheck, t: "Authorized distribution", d: "Licensed UAE distributor for trusted global brands across multiple product categories." },
  { icon: Globe2, t: "Global brand reach", d: "Direct relationships with manufacturers in Europe, Asia and the Americas." },
  { icon: Truck, t: "UAE & GCC logistics", d: "Warehousing in the UAE and same-day / next-day delivery across the Emirates." },
  { icon: Store, t: "Retail & wholesale", d: "From single pallets to container loads — and direct supply to retail shelves." },
  { icon: Headphones, t: "Dedicated support", d: "Account managers and technical product support, not call-center scripts." },
  { icon: ShoppingCart, t: "Marketplace ready", d: "Stock available on Amazon UAE, Noon, Trendyol and Carrefour Marketplace." },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Agyle ME"
        title={
          <>
            A UAE trading company built around{" "}
            <span className="text-gradient">trusted global brands</span>.
          </>
        }
        subtitle="Agyle Middle East General Trading LLC imports, distributes and supplies professional tools, welding equipment, office and school supplies, kitchenware and industrial products across the UAE and GCC."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Who we are
            </h2>
            <p className="mt-5 text-muted-foreground">
              Headquartered in Dubai, Agyle ME is a UAE-based general trading,
              import and distribution company supplying retailers, dealers,
              wholesalers, government tenders, corporate buyers and online
              marketplaces. We carry deep inventory of professional and
              consumer products from authorized global manufacturers.
            </p>
            <p className="mt-4 text-muted-foreground">
              We move volume — from container-scale wholesale to single-SKU
              fulfillment on UAE marketplaces — and we back every shipment with
              local warehousing, accountable account management and after-sales
              technical support.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What we do
            </h2>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              <li>• Import and distribute global brands across the UAE & GCC</li>
              <li>• Supply retailers, wholesalers, dealers and B2B customers</li>
              <li>• Operate as featured sellers on Amazon UAE, Noon, Trendyol & Carrefour</li>
              <li>• Service government, education, hospitality and industrial procurement</li>
              <li>• Warehouse, fulfill and ship across all seven Emirates</li>
            </ul>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:brightness-110"
            >
              Talk to our team <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-border/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            What we stand for
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.t}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="rounded-2xl border border-border/60 bg-card p-6"
              >
                <div className="mb-4 grid size-10 place-items-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
                  <v.icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">{v.t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
