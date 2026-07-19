import { motion } from "motion/react";
import { Star, Cloud, Moon } from "lucide-react";
import { DESTINATIONS, type Destination } from "@/constants/site";
import { formatINR } from "@/lib/currency";
import { Reveal, StaggerGroup, staggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

export function Destinations() {
  return (
    <section id="destinations" className="relative bg-background py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Popular Destinations"
          title={<>Where the world's <span className="text-gradient-ocean italic">wanderers</span> are heading</>}
          subtitle="Every stay hand-picked, every detail vetted. From overwater villas to alpine chalets."
        />
        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <DestinationCard key={d.id} d={d} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function DestinationCard({ d }: { d: Destination }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="group relative overflow-hidden rounded-3xl bg-card shadow-luxe hover-lift"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={d.image}
          alt={`${d.name}, ${d.country}`}
          loading="lazy"
          width={1200}
          height={1500}
          className="size-full scale-105 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-xs text-white">
          <span>{d.flag}</span>
          <span className="font-medium">{d.country}</span>
        </div>
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full glass-dark px-3 py-1.5 text-xs text-white">
          <Star className="size-3 fill-accent text-accent" />
          <span className="font-semibold">{d.rating}</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl font-semibold leading-tight">{d.name}</h3>
            <p className="mt-1 text-sm text-white/80">{d.tagline}</p>
            <div className="mt-3 flex items-center gap-4 text-xs text-white/75">
              <span className="inline-flex items-center gap-1"><Moon className="size-3" /> {d.nights} nights</span>
              <span className="inline-flex items-center gap-1"><Cloud className="size-3" /> {d.weather}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest text-white/60">from</div>
            <div className="font-display text-2xl font-semibold text-gradient-sunset">
              {formatINR(d.price)}
            </div>
          </div>
        </div>
      </div>

      {/* Sheen on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-1000 group-hover:translate-x-full group-hover:opacity-100"
      />
    </motion.article>
  );
}
