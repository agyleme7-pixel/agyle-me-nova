import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  HardHat, Factory, Wrench, GraduationCap, Briefcase, Hotel, Store, Landmark, ArrowUpRight,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site-chrome";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — Construction, Manufacturing, Education & More | Agyle ME UAE" },
      {
        name: "description",
        content:
          "Agyle ME supplies construction, manufacturing, education, government, corporate, hospitality and retail customers across the UAE with tools, welding and office products.",
      },
      { property: "og:title", content: "Industries We Serve — Agyle ME UAE" },
      {
        property: "og:description",
        content:
          "Distribution and wholesale supply to construction, manufacturing, education, government, hospitality, retail and corporate sectors across the UAE.",
      },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

const INDUSTRIES = [
  { icon: HardHat, t: "Construction", d: "Power tools, hand tools, welding and PPE for contractors and project sites." },
  { icon: Factory, t: "Manufacturing", d: "Workshop, welding consumables and industrial supplies for plants and factories." },
  { icon: Wrench, t: "Industrial", d: "Storage, MRO and trade-grade tooling for workshops and service businesses." },
  { icon: GraduationCap, t: "Education", d: "School stationery, classroom and back-to-school supplies for institutions." },
  { icon: Briefcase, t: "Corporate Offices", d: "Office supplies, productivity tech and workspace essentials." },
  { icon: Hotel, t: "Hospitality", d: "Kitchenware, cookware, BBQ and housekeeping consumables." },
  { icon: Store, t: "Retail", d: "Wholesale supply to retail shelves and dealer networks across the UAE." },
  { icon: Landmark, t: "Government", d: "Tender-ready supply for ministries, municipalities and public projects." },
];

function IndustriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Industries we serve"
        title={
          <>
            From job sites to{" "}
            <span className="text-gradient">government corridors</span>.
          </>
        }
        subtitle="The breadth of our catalog means one trusted procurement contact for everything from welding rods to office paper — across every sector that runs the UAE."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => (
              <motion.div
                key={ind.t}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.05, duration: 0.5 }}
                className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
              >
                <span className="grid size-12 place-items-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30 transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <ind.icon className="size-5" />
                </span>
                <div className="font-display text-lg font-semibold tracking-tight">{ind.t}</div>
                <p className="text-sm text-muted-foreground">{ind.d}</p>
                <ArrowUpRight className="absolute right-5 top-5 size-4 text-muted-foreground transition group-hover:text-primary" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
