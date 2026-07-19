import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants/site";
import { SectionHeading } from "@/components/common/SectionHeading";

/** Duplicated for a seamless infinite marquee. */
const LOOP = [...TESTIMONIALS, ...TESTIMONIALS];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-secondary/40 py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Traveller Stories"
          title={<>Real trips, real <span className="text-gradient-sunset italic">people</span></>}
          subtitle="4.9 average across 12,400+ reviews on Google, TripAdvisor and Instagram."
        />
      </div>

      <div className="relative mt-14 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex w-max gap-6 pr-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 55, ease: "linear", repeat: Infinity }}
        >
          {LOOP.map((t, i) => (
            <article
              key={`${t.name}-${i}`}
              className="relative flex w-[340px] shrink-0 flex-col rounded-3xl border border-border bg-card p-7 shadow-luxe md:w-[420px]"
            >
              <Quote className="absolute top-6 right-6 size-8 text-primary/10" />
              <div className="flex items-center gap-1 text-accent">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="size-4 fill-accent" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/85">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.55_0.14_220)] font-display text-sm font-semibold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.trip}</div>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
