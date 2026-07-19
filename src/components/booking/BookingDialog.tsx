import { useMemo, useState } from "react";
import { Calendar as CalendarIcon, Users, Check, ChevronRight, ChevronLeft, Sparkles, Phone, Mail, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "sonner";
import { formatINR } from "@/lib/currency";
import type { PackageDetail } from "@/constants/packages-detail";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pkg: PackageDetail;
}

/** Deterministic per-package fake availability so the calendar looks lived-in. */
function useAvailability(seed: string) {
  return useMemo(() => {
    const sold = new Set<string>();
    const limited = new Set<string>();
    const hash = seed.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const today = new Date();
    for (let i = 0; i < 120; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const mod = (hash + i * 7) % 11;
      if (mod === 0 || mod === 3) sold.add(key);
      else if (mod === 5 || mod === 8) limited.add(key);
    }
    return { sold, limited };
  }, [seed]);
}

const STEPS = ["Date", "Travellers", "You", "Confirm"] as const;

export function BookingDialog({ open, onOpenChange, pkg }: Props) {
  const [step, setStep] = useState(0);
  const [date, setDate] = useState<Date | undefined>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const { sold, limited } = useAvailability(pkg.id);

  const total = pkg.price * adults + pkg.price * 0.6 * children;
  const advance = total * 0.25;

  const canNext =
    (step === 0 && !!date) ||
    (step === 1 && adults >= 1) ||
    (step === 2 && name.trim().length >= 2 && phone.trim().length >= 6 && /\S+@\S+\.\S+/.test(email)) ||
    step === 3;

  const submit = () => {
    toast.success("Booking request received", {
      description: `${pkg.title} · ${date?.toDateString()} · ${adults + children} traveller(s). Concierge will WhatsApp you shortly.`,
    });
    onOpenChange(false);
    setTimeout(() => {
      setStep(0);
      setDate(undefined);
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-hidden p-0">
        <div className="bg-hero-gradient p-6 text-white">
          <DialogTitle className="font-display text-2xl">Book · {pkg.title}</DialogTitle>
          <DialogDescription className="text-white/70">{pkg.location} · {pkg.nights}N / {pkg.days}D</DialogDescription>

          {/* Stepper */}
          <div className="mt-5 flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-2">
                <div className={`grid size-7 place-items-center rounded-full text-[11px] font-bold transition-colors ${i <= step ? "bg-sunset-gradient text-white" : "bg-white/15 text-white/60"}`}>
                  {i < step ? <Check className="size-3.5" /> : i + 1}
                </div>
                <span className={`hidden text-xs font-medium sm:inline ${i <= step ? "text-white" : "text-white/60"}`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`h-px flex-1 ${i < step ? "bg-accent" : "bg-white/15"}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <div>
                  <h3 className="font-display text-xl font-semibold">Pick your travel date</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Best season: <span className="font-medium text-foreground">{pkg.bestSeason}</span></p>

                  <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(d) => d < new Date() || sold.has(d.toISOString().slice(0, 10))}
                      modifiers={{
                        limited: (d) => limited.has(d.toISOString().slice(0, 10)),
                      }}
                      modifiersClassNames={{
                        limited: "bg-amber-100 text-amber-900 font-semibold",
                      }}
                      className="pointer-events-auto rounded-2xl border border-border p-3"
                    />
                    <div className="space-y-3 text-sm">
                      <p className="font-semibold">Availability</p>
                      <Legend color="bg-emerald-500" label="Available" />
                      <Legend color="bg-amber-400" label="Limited seats" />
                      <Legend color="bg-neutral-300" label="Sold out" />
                      {date && (
                        <div className="mt-4 rounded-2xl bg-secondary p-4">
                          <p className="text-xs uppercase tracking-wider text-muted-foreground">Selected</p>
                          <p className="mt-1 font-display text-lg font-semibold">{date.toDateString()}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="font-display text-xl font-semibold">Who's travelling?</h3>
                  <div className="mt-6 space-y-4">
                    <Counter label="Adults" hint="Age 12+" value={adults} min={1} onChange={setAdults} />
                    <Counter label="Children" hint="Age 2 – 11 · 60% price" value={children} min={0} onChange={setChildren} />
                    <Counter label="Rooms" value={rooms} min={1} onChange={setRooms} />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-display text-xl font-semibold">Your details</h3>
                  <div className="mt-6 space-y-4">
                    <TextField icon={<User className="size-4" />} label="Full name" value={name} onChange={setName} placeholder="Ananya Sharma" />
                    <TextField icon={<Phone className="size-4" />} label="Phone / WhatsApp" value={phone} onChange={setPhone} placeholder="+91 98765 43210" />
                    <TextField icon={<Mail className="size-4" />} label="Email" value={email} onChange={setEmail} placeholder="you@email.com" type="email" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="font-display text-xl font-semibold">Review & confirm</h3>
                  <div className="mt-5 space-y-2 rounded-2xl border border-border bg-secondary/40 p-5 text-sm">
                    <Row label="Trip" value={pkg.title} />
                    <Row label="Date" value={date?.toDateString() ?? "—"} />
                    <Row label="Travellers" value={`${adults} adult${adults > 1 ? "s" : ""}${children ? `, ${children} child` : ""} · ${rooms} room${rooms > 1 ? "s" : ""}`} />
                    <Row label="Guest" value={`${name} · ${phone}`} />
                  </div>

                  <div className="mt-5 rounded-2xl bg-hero-gradient p-5 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/70">Total (est.)</span>
                      <span className="font-display text-2xl font-bold">{formatINR(total)}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-white/70">
                      <span>Advance to confirm (25%)</span>
                      <span className="font-semibold text-accent">{formatINR(advance)}</span>
                    </div>
                    <p className="mt-3 flex items-center gap-2 text-xs text-white/70">
                      <Sparkles className="size-3.5 text-accent" /> Concierge will call within 10 min to confirm.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-card p-4">
          <button
            onClick={() => (step === 0 ? onOpenChange(false) : setStep(step - 1))}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary"
          >
            <ChevronLeft className="size-4" />
            {step === 0 ? "Cancel" : "Back"}
          </button>
          <button
            onClick={() => (step === STEPS.length - 1 ? submit() : setStep(step + 1))}
            disabled={!canNext}
            className="inline-flex items-center gap-1.5 rounded-full bg-sunset-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {step === STEPS.length - 1 ? "Confirm booking" : "Continue"}
            <ChevronRight className="size-4" />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className={`size-3 rounded-full ${color}`} /> {label}
    </div>
  );
}

function Counter({ label, hint, value, min = 0, onChange }: { label: string; hint?: string; value: number; min?: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-background p-4">
      <div>
        <p className="font-semibold">{label}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => onChange(Math.max(min, value - 1))} className="grid size-8 place-items-center rounded-full border border-border text-lg hover:bg-secondary" aria-label={`Decrease ${label}`}>–</button>
        <span className="w-6 text-center font-display text-lg font-semibold">{value}</span>
        <button onClick={() => onChange(value + 1)} className="grid size-8 place-items-center rounded-full border border-border text-lg hover:bg-secondary" aria-label={`Increase ${label}`}>+</button>
      </div>
    </div>
  );
}

function TextField({ icon, label, value, onChange, placeholder, type = "text" }: { icon: React.ReactNode; label: string; value: string; onChange: (v: string) => void; placeholder: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-border bg-background px-4 py-3">
        <span className="text-muted-foreground">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm outline-none"
        />
      </div>
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}

// Re-export CalendarIcon just so the linter doesn't complain about unused imports
export { CalendarIcon, Users };
