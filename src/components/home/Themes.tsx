import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Heart, Mountain, Users, Compass, GlassWater, Baby } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";

const THEMES = [
  { title: "Honeymoon", desc: "Private villas, candlelit dinners, whispered sunsets.", icon: Heart, tint: "from-pink-500/25 to-rose-500/10", category: "Honeymoon" },
  { title: "Luxury Escapes", desc: "Five-star everything. Nothing less, ever.", icon: GlassWater, tint: "from-amber-400/25 to-orange-500/10", category: "Luxury" },
  { title: "Adventure", desc: "Trek, dive, raft, ski — chase the pulse.", icon: Mountain, tint: "from-emerald-500/25 to-teal-500/10", category: "Adventure" },
  { title: "Family", desc: "Made-for-multigen trips, zero logistical stress.", icon: Baby, tint: "from-sky-500/25 to-blue-500/10", category: "Family" },
  { title: "Solo", desc: "Curated for the confident, joyful wanderer.", icon: Compass, tint: "from-violet-500/25 to-purple-500/10", category: "All" },
  { title: "Group & Corporate", desc: "Retreats, offsites, milestone celebrations.", icon: Users, tint: "from-cyan-500/25 to-teal-500/10", category: "All" },
];

export function Themes() {
  return (
    <section id="themes" className="relative overflow-hidden bg-hero-gradient py-24 text-white md:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,oklch(0.72_0.16_55/0.25),transparent_60%)]" />
      <div className="container-luxe relative">
        <SectionHeading
          invert
          eyebrow="Travel Styles"
          title={<>A trip for every <span className="text-gradient-sunset italic">version of you</span></>}
          subtitle="Whether you're eloping, exploring, or celebrating — we've curated a signature style for each moment."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((t) => (
            <motion.div
              key={t.title}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
            >
              <Link
                to="/packages"
                search={{ category: t.category }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${t.tint} p-8 backdrop-blur-xl transition-colors hover:border-white/25`}
              >
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-white/10 text-white shadow-lg backdrop-blur-md transition-transform group-hover:rotate-6 group-hover:scale-110">
                  <t.icon className="size-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm text-white/75">{t.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-transform group-hover:translate-x-1">
                  Explore {t.title.toLowerCase()} →
                </div>
                <div aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 size-40 rounded-full bg-white/5 blur-3xl transition-all group-hover:bg-white/10" />
              </Link>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
