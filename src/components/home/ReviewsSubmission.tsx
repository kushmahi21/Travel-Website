import { useState } from "react";
import { Star, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { Reveal } from "@/components/animations/Reveal";

interface Review {
  id: string;
  name: string;
  trip: string;
  rating: number;
  quote: string;
}

const SEED: Review[] = [
  { id: "r1", name: "Ishaan D.", trip: "Bali · 6 nights", rating: 5, quote: "The villa in Ubud was straight out of a magazine. Zero stress, all magic." },
  { id: "r2", name: "Meera R.", trip: "Santorini", rating: 5, quote: "Every restaurant reservation, every sunset spot — perfectly timed." },
];

export function ReviewsSubmission() {
  const [reviews, setReviews] = useState<Review[]>(SEED);
  const [name, setName] = useState("");
  const [trip, setTrip] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || quote.trim().length < 10) {
      toast.error("Please share a name and at least 10 characters of review.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    const next: Review = {
      id: `r${Date.now()}`,
      name: name.trim(),
      trip: trip.trim() || "Recent trip",
      rating,
      quote: quote.trim(),
    };
    setReviews((r) => [next, ...r]);
    setName(""); setTrip(""); setQuote(""); setRating(5);
    setSubmitting(false);
    toast.success("Thank you — your review is live!");
  };

  return (
    <section id="reviews" className="bg-background py-24 md:py-28">
      <div className="container-luxe">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Share your story</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Travelled with us? <span className="text-gradient-sunset italic">Leave a review.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Your words help fellow travellers plan their next chapter. It only takes a minute.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-4 rounded-3xl border border-border bg-card p-6 shadow-luxe md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ananya Sharma" className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Trip</span>
                  <input value={trip} onChange={(e) => setTrip(e.target.value)} placeholder="Maldives · 5 nights" className={inputCls} />
                </label>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your rating</span>
                <div className="mt-1.5 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                      className="transition-transform hover:scale-110"
                    >
                      <Star className={`size-7 ${n <= (hover || rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your review</span>
                <textarea
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  rows={4}
                  placeholder="Tell us about your experience — the moments, the people, the little details…"
                  className={inputCls + " resize-none"}
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sunset-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-[1.01] disabled:opacity-70 sm:w-auto"
              >
                {submitting ? (
                  <><CheckCircle2 className="size-4" /> Posting…</>
                ) : (
                  <>Post review <Send className="size-4" /></>
                )}
              </button>
            </form>
          </Reveal>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {reviews.map((r) => (
                <motion.article
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="flex items-center gap-1 text-accent">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-accent" />
                    ))}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">"{r.quote}"</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="font-display text-base font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.trip}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls = "mt-1.5 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary";
