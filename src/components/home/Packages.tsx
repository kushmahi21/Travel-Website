import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Star, Plane, Utensils, BedDouble, Camera, ShieldCheck, ArrowRight, Heart } from "lucide-react";
import { PACKAGES } from "@/constants/site";
import { formatINR } from "@/lib/currency";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";

const ICON_MAP: Record<string, React.ReactNode> = {
  Flights: <Plane className="size-3.5" />,
  Meals: <Utensils className="size-3.5" />,
  Hotel: <BedDouble className="size-3.5" />,
  Sightseeing: <Camera className="size-3.5" />,
  Visa: <ShieldCheck className="size-3.5" />,
};

function inclusionIcon(text: string) {
  if (/flight/i.test(text)) return ICON_MAP.Flights;
  if (/meal|breakfast|board/i.test(text)) return ICON_MAP.Meals;
  if (/villa|suite|hotel|chalet|houseboat|lodge/i.test(text)) return ICON_MAP.Hotel;
  if (/tour|cruise|safari|spa|pass|tasting|express|shikara|gondola/i.test(text)) return ICON_MAP.Sightseeing;
  return ICON_MAP.Visa;
}

export function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden bg-gradient-to-b from-secondary/40 to-background py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-20 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />

      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Trending Packages"
          title={<>Journeys designed to be <span className="text-gradient-sunset italic">remembered</span></>}
          subtitle="All-inclusive itineraries with flights, luxury stays, private transfers and hand-picked experiences."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <motion.article
              key={p.id}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-luxe transition-shadow hover:shadow-[0_40px_100px_-30px_oklch(0.28_0.09_245/0.4)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" width={1200} height={825} className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute top-4 left-4 rounded-full bg-sunset-gradient px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg">
                  {p.category}
                </div>
                <button className="absolute top-4 right-4 grid size-10 place-items-center rounded-full glass-dark text-white transition-transform hover:scale-110" aria-label="Add to wishlist">
                  <Heart className="size-4" />
                </button>
                <div className="absolute right-4 bottom-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary shadow">
                  {Math.round((1 - p.price / p.strike) * 100)}% OFF
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Star className="size-3.5 fill-accent text-accent" />
                  <span className="font-semibold text-foreground">{p.rating}</span>
                  <span>· {p.reviews} reviews</span>
                  <span className="ml-auto text-primary">{p.nights}N / {p.days}D</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.location}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.inclusions.slice(0, 4).map((inc) => (
                    <li key={inc} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">
                      <span className="text-primary/80">{inclusionIcon(inc)}</span>
                      {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Starting from</div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl font-semibold text-primary">{formatINR(p.price)}</span>
                      <span className="text-sm text-muted-foreground line-through">{formatINR(p.strike)}</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">per person · twin sharing</div>
                  </div>
                  <Link to="/packages/$id" params={{ id: p.id }} className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105">
                    Book
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
