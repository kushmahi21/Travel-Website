import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Star, Clock, MapPin, Check, X, ArrowLeft, Heart, Share2,
  ChevronRight, Sparkles, Sun, Users,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { getPackageById, PACKAGE_DETAILS, type PackageDetail } from "@/constants/packages-detail";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { formatINR } from "@/lib/currency";
import { toast } from "sonner";

export const Route = createFileRoute("/packages/$id")({
  loader: ({ params }): PackageDetail => {
    const pkg = getPackageById(params.id);
    if (!pkg) throw notFound();
    return pkg;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Trip not found — Viatrip Holidays" }, { name: "robots", content: "noindex" }] };
    }
    const img = typeof loaderData.image === "string" ? loaderData.image : (loaderData.image as { src: string }).src;
    return {
      meta: [
        { title: `${loaderData.title} — Viatrip Holidays` },
        { name: "description", content: loaderData.description.slice(0, 155) },
        { property: "og:title", content: `${loaderData.title} — Viatrip Holidays` },
        { property: "og:description", content: loaderData.description.slice(0, 155) },
        { property: "og:image", content: img },
        { name: "twitter:image", content: img },
      ],
    };
  },
  component: PackageDetailPage,
  notFoundComponent: () => (
    <PageShell>
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-5xl font-semibold">Trip not found</h1>
        <p className="mt-4 text-muted-foreground">The itinerary you're looking for doesn't exist.</p>
        <Link to="/packages" className="mt-8 inline-flex rounded-full bg-sunset-gradient px-6 py-3 text-sm font-semibold text-white shadow-luxe">
          Browse all trips
        </Link>
      </div>
    </PageShell>
  ),
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <PageShell>
        <div className="container-luxe py-32 text-center">
          <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
        </div>
      </PageShell>
    );
  },
});

function imgSrc(i: unknown): string {
  return typeof i === "string" ? i : (i as { src: string }).src;
}

function PackageDetailPage() {
  const pkg: PackageDetail = Route.useLoaderData();
  const [activeImg, setActiveImg] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const gallery = [pkg.image, ...pkg.gallery];

  const related = PACKAGE_DETAILS.filter((p) => p.id !== pkg.id).slice(0, 3);

  const handleBook = () => setBookingOpen(true);


  return (
    <PageShell>
      {/* Breadcrumbs */}
      <div className="container-luxe pt-2">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link to="/packages" className="hover:text-foreground">Packages</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{pkg.title}</span>
        </nav>
      </div>

      {/* Hero + gallery */}
      <section className="container-luxe pt-6">
        <div className="grid gap-4 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-luxe md:col-span-2 md:aspect-[16/10]"
          >
            <img src={imgSrc(gallery[activeImg])} alt={pkg.title} className="size-full object-cover" />
            <div className="absolute left-4 top-4 flex gap-2">
              <span className="rounded-full bg-sunset-gradient px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {pkg.category}
              </span>
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold">
                {Math.round((1 - pkg.price / pkg.strike) * 100)}% OFF
              </span>
            </div>
          </motion.div>
          <div className="grid grid-cols-4 gap-3 md:grid-cols-2">
            {gallery.slice(0, 4).map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative aspect-square overflow-hidden rounded-2xl transition-all ${activeImg === i ? "ring-2 ring-primary ring-offset-2" : "opacity-80 hover:opacity-100"}`}
              >
                <img src={imgSrc(g)} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Title bar */}
      <section className="container-luxe mt-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" /> {pkg.location}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-tight md:text-5xl">
              {pkg.title}
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{pkg.subtitle}</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{pkg.rating}</span>
              <span className="text-muted-foreground">({pkg.reviews} reviews)</span>
            </span>
            <button className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-secondary">
              <Heart className="size-4" />
            </button>
            <button className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-secondary">
              <Share2 className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Content + sticky booking */}
      <section className="container-luxe mt-12 grid gap-10 pb-24 lg:grid-cols-[1fr_380px]">
        <div className="space-y-14">
          {/* Quick facts */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Fact icon={<Clock className="size-5" />} label="Duration" value={`${pkg.nights}N / ${pkg.days}D`} />
            <Fact icon={<Users className="size-5" />} label="Group" value="Private" />
            <Fact icon={<Sun className="size-5" />} label="Best Season" value={pkg.bestSeason} />
            <Fact icon={<Sparkles className="size-5" />} label="Style" value={pkg.category} />
          </div>

          <div>
            <SectionTitle>About this journey</SectionTitle>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{pkg.description}</p>
          </div>

          <div>
            <SectionTitle>Trip highlights</SectionTitle>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {pkg.highlights.map((h) => (
                <div key={h} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-sunset-gradient text-white">
                    <Sparkles className="size-4" />
                  </span>
                  <p className="text-sm font-medium">{h}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle>Day-by-day itinerary</SectionTitle>
            <ol className="relative mt-8 border-l-2 border-dashed border-primary/30">
              {pkg.itinerary.map((d, i) => (
                <motion.li
                  key={d.day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="relative mb-8 pl-8"
                >
                  <span className="absolute -left-[17px] top-0 grid size-8 place-items-center rounded-full bg-sunset-gradient font-display text-sm font-bold text-white shadow-luxe">
                    {d.day}
                  </span>
                  <h4 className="font-display text-xl font-semibold">{d.title}</h4>
                  <p className="mt-1.5 text-muted-foreground">{d.desc}</p>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <SectionTitle>Inclusions</SectionTitle>
              <ul className="mt-6 space-y-2.5">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionTitle>Exclusions</SectionTitle>
              <ul className="mt-6 space-y-2.5">
                {pkg.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky booking sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-card p-6 shadow-luxe">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-gradient-sunset">{formatINR(pkg.price)}</span>
              <span className="text-lg text-muted-foreground line-through">{formatINR(pkg.strike)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">per person · twin sharing</p>

            <div className="mt-6 rounded-2xl bg-secondary/50 p-4 text-sm">
              <p className="flex items-center gap-2 font-semibold">
                <Sun className="size-4 text-primary" /> Live availability
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Best window: <span className="font-medium text-foreground">{pkg.bestSeason}</span>
              </p>
              <p className="mt-3 flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-500" /> Open</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-amber-400" /> Limited</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-neutral-300" /> Full</span>
              </p>
            </div>

            <button
              onClick={handleBook}
              className="mt-6 w-full rounded-full bg-sunset-gradient py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-luxe transition-transform hover:scale-[1.02]"
            >
              Request Booking
            </button>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-full border border-border bg-background py-3.5 text-center text-sm font-semibold transition-colors hover:bg-secondary"
            >
              Chat on WhatsApp
            </a>

            <div className="mt-6 space-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
              <p className="flex items-center gap-2"><Check className="size-3.5 text-emerald-600" /> Free cancellation up to 21 days</p>
              <p className="flex items-center gap-2"><Check className="size-3.5 text-emerald-600" /> 25% advance secures the booking</p>
              <p className="flex items-center gap-2"><Check className="size-3.5 text-emerald-600" /> No hidden fees, ever</p>
            </div>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="bg-secondary/40 py-20">
        <div className="container-luxe">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">You might also love</p>
              <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Similar journeys</h2>
            </div>
            <Link to="/packages" className="hidden items-center gap-1.5 text-sm font-semibold text-primary hover:underline md:inline-flex">
              <ArrowLeft className="size-4 rotate-180" /> All trips
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                to="/packages/$id"
                params={{ id: r.id }}
                className="group overflow-hidden rounded-3xl bg-card shadow-luxe transition-all hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={imgSrc(r.image)} alt={r.title} className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.location}</p>
                  <p className="mt-3 font-display text-xl font-bold text-gradient-sunset">{formatINR(r.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} pkg={pkg} />
    </PageShell>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="text-primary">{icon}</div>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold">{value}</p>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-semibold md:text-4xl">{children}</h2>
  );
}
