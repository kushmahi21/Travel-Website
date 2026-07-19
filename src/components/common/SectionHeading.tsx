import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";

interface Props {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  invert?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center", invert = false }: Props) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] ${invert ? "text-accent" : "text-primary/70"}`}>
        <span className={`h-px w-8 ${invert ? "bg-accent" : "bg-primary/50"}`} />
        {eyebrow}
      </p>
      <h2 className={`mt-4 font-display text-4xl font-semibold leading-[1.05] md:text-6xl ${invert ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mx-auto mt-5 max-w-2xl text-base md:text-lg ${invert ? "text-white/75" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
