import { motion } from "motion/react";
import { Sparkles, Headphones, BadgeCheck, Route, FileCheck, ShieldCheck } from "lucide-react";
import { WHY_US } from "@/constants/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";

const ICONS = { Sparkles, Headphones, BadgeCheck, Route, FileCheck, ShieldCheck };

export function WhyUs() {
  return (
    <section id="why" className="bg-background py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Why Viatrip"
          title={<>Fourteen years of getting the <span className="text-gradient-ocean italic">details right</span></>}
          subtitle="What we hand you isn't a booking — it's a fully-produced experience, backed by real humans, on your side."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((w, i) => {
            const Icon = ICONS[w.icon as keyof typeof ICONS];
            return (
              <motion.div
                key={w.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-luxe"
              >
                <div className="absolute top-6 right-6 font-display text-6xl font-semibold text-primary/5 transition-colors group-hover:text-primary/10">
                  0{i + 1}
                </div>
                <div className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.55_0.14_220)] text-primary-foreground shadow-lg transition-transform group-hover:-rotate-6">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
