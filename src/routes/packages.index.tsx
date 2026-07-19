import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search, Star, Clock, ArrowRight, Heart } from "lucide-react";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { PACKAGES } from "@/constants/site";
import { formatINR } from "@/lib/currency";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Luxury", "Honeymoon", "Family", "Adventure"] as const;
const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
] as const;

export const Route = createFileRoute("/packages/")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: (typeof search.category === "string" ? search.category : "All") as (typeof CATEGORIES)[number],
  }),
  head: () => ({
    meta: [
      { title: "Curated Holiday Packages — Viatrip Holidays" },
      {
        name: "description",
        content:
          "Browse hand-crafted luxury holiday packages — Maldives, Santorini, Swiss Alps, Bali, Kashmir and more. Filter by theme, sort by price, book with a concierge.",
      },
      { property: "og:title", content: "Curated Holiday Packages — Viatrip Holidays" },
      {
        property: "og:description",
        content: "Hand-crafted luxury holidays across 60+ destinations, filtered by theme and price.",
      },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const { category: initialCategory } = Route.useSearch();
  const validInitial = (CATEGORIES as readonly string[]).includes(initialCategory) ? initialCategory : "All";
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>(validInitial as (typeof CATEGORIES)[number]);
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("featured");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    let list = [...PACKAGES];
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (q.trim()) {
      const needle = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(needle) ||
          p.location.toLowerCase().includes(needle),
      );
    }
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [category, sort, q]);

  return (
    <PageShell>
      <PageHero
        eyebrow="All Journeys"
        title="Every itinerary, curated with intention"
        subtitle="Filter by theme, sort by price, or search a destination. Every trip is bookable end-to-end with a personal concierge."
      />

      <section className="container-luxe -mt-14 relative z-10">
        <div className="rounded-3xl bg-card p-4 shadow-luxe md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search destination or trip name…"
                className="w-full rounded-full border border-border bg-background py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Sort</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              >
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  category === c
                    ? "bg-sunset-gradient text-white shadow-luxe"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/70",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe py-14 md:py-20">
        <p className="mb-6 text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> {filtered.length === 1 ? "trip" : "trips"}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-16 text-center">
            <p className="text-lg font-medium">No trips match your filters.</p>
            <button onClick={() => { setCategory("All"); setQ(""); }} className="mt-4 text-sm font-semibold text-primary underline">Clear filters</button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-luxe transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <Link to="/packages/$id" params={{ id: p.id }} className="relative block aspect-[4/3] overflow-hidden">
                  <img
                    src={typeof p.image === "string" ? p.image : (p.image as { src: string }).src}
                    alt={p.title}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-sunset-gradient px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    {p.category}
                  </span>
                  <button
                    aria-label="Save trip"
                    className="absolute right-4 top-4 grid size-9 place-items-center rounded-full glass-dark text-white transition-colors hover:bg-white/20"
                    onClick={(e) => e.preventDefault()}
                  >
                    <Heart className="size-4" />
                  </button>
                  <div className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold">
                    {Math.round((1 - p.price / p.strike) * 100)}% OFF
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="size-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-foreground">{p.rating}</span>
                      <span>· {p.reviews} reviews</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {p.nights}N / {p.days}D
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.location}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.inclusions.slice(0, 3).map((inc) => (
                      <span key={inc} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">
                        {inc}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-end justify-between pt-6">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Starting from</p>
                      <p className="mt-0.5 flex items-baseline gap-2">
                        <span className="font-display text-2xl font-bold text-gradient-sunset">{formatINR(p.price)}</span>
                        <span className="text-sm text-muted-foreground line-through">{formatINR(p.strike)}</span>
                      </p>
                    </div>
                    <Link
                      to="/packages/$id"
                      params={{ id: p.id }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
                    >
                      View <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
