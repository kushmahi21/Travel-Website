import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative overflow-x-clip bg-background">
      <Header />
      <div className="pt-24">{children}</div>
      <Footer />
    </main>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-hero-gradient"
        style={image ? { backgroundImage: `linear-gradient(180deg, oklch(0.15 0.05 250 / 0.55), oklch(0.12 0.05 250 / 0.85)), url(${image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
      />
      <div className="container-luxe py-24 md:py-32 text-center text-white">
        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
            <span className="h-px w-8 bg-gold-gradient" />
            {eyebrow}
            <span className="h-px w-8 bg-gold-gradient" />
          </p>
        )}
        <h1 className="mx-auto max-w-4xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
