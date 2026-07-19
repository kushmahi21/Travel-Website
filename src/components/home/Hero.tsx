import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Search, Users, Calendar } from "lucide-react";
import { HERO_SLIDES } from "@/constants/site";

export function Hero() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full overflow-hidden text-white">
      {/* Cinematic slides with ken-burns zoom */}
      <AnimatePresence mode="sync">
        {HERO_SLIDES.map((slide, i) =>
          i === index ? (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1.12 }}
              exit={{ opacity: 0, scale: 1.18 }}
              transition={{ opacity: { duration: 1.4 }, scale: { duration: 8, ease: "linear" } }}
              className="absolute inset-0"
            >
              <img
                src={slide.image}
                alt={slide.title}
                width={1920}
                height={1280}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="size-full object-cover"
              />
            </motion.div>
          ) : null,
        )}
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.14_0.05_255/0.65)] via-[oklch(0.14_0.05_255/0.35)] to-[oklch(0.14_0.05_255/0.85)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.72_0.16_55/0.25),transparent_60%)]" />

      {/* Floating flourish */}
      <div aria-hidden className="pointer-events-none absolute top-[18%] right-[8%] animate-balloon">
        <div className="text-5xl md:text-6xl drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">🎈</div>
      </div>

      {/* Content */}
      <div className="container-luxe relative z-10 flex min-h-[100svh] flex-col justify-center pt-36 pb-24">
        <motion.p
          key={`eyebrow-${index}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/90"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          {HERO_SLIDES[index].eyebrow}
        </motion.p>

        <div className="mt-6 max-w-4xl">
          <motion.h1
            key={`title-${index}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.95] tracking-tight"
          >
            Escape to <span className="text-gradient-sunset italic">{HERO_SLIDES[index].title}</span>
          </motion.h1>
          <motion.p
            key={`tag-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-6 max-w-xl text-lg text-white/85 md:text-xl"
          >
            {HERO_SLIDES[index].tagline} Curated luxury journeys to 60+ destinations — designed
            around you, delivered end-to-end.
          </motion.p>
        </div>

        {/* Glass search card */}
        <SearchCard />

        {/* Slide dots */}
        <div className="mt-10 flex items-center gap-3">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${s.title}`}
              className="group relative h-1 overflow-hidden rounded-full bg-white/25 transition-all"
              style={{ width: i === index ? 56 : 24 }}
            >
              {i === index && (
                <motion.span
                  key={`bar-${index}`}
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 6.5, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-gold-gradient"
                />
              )}
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}

function SearchCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className="mt-12 w-full max-w-5xl"
    >
      <div className="glass rounded-3xl p-2 shadow-luxe">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <Field icon={<MapPin className="size-4" />} label="Where to?" placeholder="Maldives, Bali, Alps…" />
          <Field icon={<Calendar className="size-4" />} label="When" placeholder="Any month" />
          <Field icon={<Users className="size-4" />} label="Travellers" placeholder="2 adults" />
          <button className="group flex items-center justify-center gap-2 rounded-2xl bg-sunset-gradient px-6 py-4 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-[1.02]">
            <Search className="size-4" />
            Find my trip
          </button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/75">
        <span className="uppercase tracking-widest">Trending:</span>
        {["Maldives", "Santorini", "Kashmir", "Dubai", "Bali"].map((t) => (
          <a
            key={t}
            href="#destinations"
            className="rounded-full border border-white/25 bg-white/5 px-3 py-1 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            {t}
          </a>
        ))}
      </div>
    </motion.div>
  );
}

function Field({ icon, label, placeholder }: { icon: React.ReactNode; label: string; placeholder: string }) {
  return (
    <label className="group flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 transition-colors focus-within:bg-white/10">
      <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-accent">{icon}</span>
      <span className="flex flex-1 flex-col text-left">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">{label}</span>
        <input
          type="text"
          placeholder={placeholder}
          className="w-full bg-transparent text-sm font-medium text-white placeholder:text-white/50 focus:outline-none"
        />
      </span>
    </label>
  );
}
