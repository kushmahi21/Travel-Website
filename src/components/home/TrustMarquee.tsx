import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

const LOGOS = ["Condé Nast", "TripAdvisor", "Forbes Travel", "Google Partner", "Lonely Planet", "IATA Member", "SkyTeam", "Trustpilot"];

export function TrustMarquee() {
  const loop = [...LOGOS, ...LOGOS];
  return (
    <section className="border-y border-border/60 bg-secondary/30 py-8">
      <div className="container-luxe mb-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
        <Sparkles className="size-3.5 text-accent" /> As featured in
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex w-max gap-14 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {loop.map((l, i) => (
            <span key={i} className="font-display text-xl font-semibold text-foreground/40 transition-colors hover:text-foreground/80 md:text-2xl">
              {l}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
