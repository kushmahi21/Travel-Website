import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { COUNTERS } from "@/constants/site";
import { Reveal } from "@/components/animations/Reveal";

export function Counters() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <section ref={ref} className="relative border-y border-border/60 bg-background py-14">
      <div className="container-luxe">
        <Reveal className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {COUNTERS.map((c) => (
            <CounterItem key={c.label} label={c.label} value={c.value} suffix={c.suffix} start={inView} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Lightweight animated integer counter — easeOutQuint over ~2.2s. */
function CounterItem({ label, value, suffix, start }: { label: string; value: number; suffix: string; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const duration = 2200;
    const startTime = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 5);
      setN(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-semibold text-primary md:text-6xl">
        {n.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground md:text-sm">
        {label}
      </div>
    </div>
  );
}
