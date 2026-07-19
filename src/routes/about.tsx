import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, Compass, Award, Users } from "lucide-react";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { COUNTERS } from "@/constants/site";
import maldives from "@/assets/hero-maldives.jpg";
import swiss from "@/assets/hero-swiss.jpg";
import santorini from "@/assets/hero-santorini.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Viatrip Holidays — 14 Years of Curated Journeys" },
      {
        name: "description",
        content:
          "We're a small team of curators who believe travel should feel effortless. 14 years, 48,000+ travellers and thousands of stories later, we still hand-craft every trip.",
      },
      { property: "og:title", content: "About Viatrip Holidays — 14 Years of Curated Journeys" },
      { property: "og:description", content: "Meet the team hand-crafting luxury journeys for 48,000+ travellers." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: Heart, title: "People before packages", desc: "Every trip is planned by a human who's actually been there. No call centres, no scripts." },
  { icon: Compass, title: "Curated, not catalogued", desc: "We only put our name on stays we'd send our own family to. Every property personally vetted." },
  { icon: Award, title: "Best-price, honestly", desc: "Direct partnerships with 800+ hotels. No middlemen, no markup — the same price you'd get, minus the work." },
  { icon: Users, title: "Concierge for life", desc: "24×7 WhatsApp support during your trip. And a human relationship for every trip after." },
];

const TEAM = [
  { name: "Aarav Sharma", role: "Founder & Chief Curator", initials: "AS" },
  { name: "Meera Kapoor", role: "Head of Luxury", initials: "MK" },
  { name: "Ravi Menon", role: "Head of Adventure", initials: "RM" },
  { name: "Zoya Iqbal", role: "Concierge Lead", initials: "ZI" },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Story"
        title="Travel, the way it was always meant to feel"
        subtitle="A small team of curators, obsessed with the details you'll never have to think about."
        image={typeof maldives === "string" ? maldives : (maldives as { src: string }).src}
      />

      {/* Story */}
      <section className="container-luxe py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Since 2011</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              We started because we couldn't find <span className="italic text-gradient-sunset">what we wanted to book</span>.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Fourteen years ago, we planned our own honeymoon and realised nobody would sell us
                what we actually wanted — an unhurried, tailored, honestly-priced trip. So we built it.
              </p>
              <p>
                Today, Viatrip Holidays plans over 4,000 journeys a year, from Kashmir houseboats to
                Antarctic expeditions. But the principle hasn't changed: every trip planned by a human,
                for a human.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            <img src={typeof santorini === "string" ? santorini : (santorini as { src: string }).src} alt="" className="aspect-[3/4] rounded-3xl object-cover shadow-luxe" />
            <img src={typeof swiss === "string" ? swiss : (swiss as { src: string }).src} alt="" className="aspect-[3/4] translate-y-8 rounded-3xl object-cover shadow-luxe" />
          </motion.div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-hero-gradient py-20 text-white">
        <div className="container-luxe">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {COUNTERS.map((c) => (
              <div key={c.label} className="text-center">
                <p className="font-display text-5xl font-bold text-gradient-sunset md:text-6xl">
                  {c.value.toLocaleString()}{c.suffix}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-luxe py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">What we believe</p>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Four ideas we won't compromise on</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl border border-border bg-card p-8"
            >
              <span className="grid size-12 place-items-center rounded-full bg-sunset-gradient text-white">
                <v.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">The humans</p>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">The team behind your trip</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t) => (
              <div key={t.name} className="rounded-3xl bg-card p-6 text-center shadow-luxe">
                <div className="mx-auto grid size-20 place-items-center rounded-full bg-sunset-gradient font-display text-xl font-bold text-white">
                  {t.initials}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{t.name}</h3>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
