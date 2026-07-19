import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from "lucide-react";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { CurrencyConverter } from "@/components/common/CurrencyConverter";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Viatrip Holidays — Talk to a Human" },
      {
        name: "description",
        content:
          "Reach our concierge team on WhatsApp, phone or email. We reply within 10 minutes on WhatsApp — from Mumbai, Delhi and Bengaluru.",
      },
      { property: "og:title", content: "Contact Viatrip Holidays — Talk to a Human" },
      { property: "og:description", content: "WhatsApp, phone or email. We reply within 10 minutes." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  phone: z.string().trim().min(6, "Please enter a valid number").max(20),
  subject: z.string().min(1, "Choose a topic"),
  message: z.string().trim().min(10, "Tell us a bit more (10+ chars)").max(1000),
});
type FormData = z.infer<typeof schema>;

const OFFICES = [
  { city: "Mumbai", addr: "Level 4, Bandra Kurla Complex, Mumbai 400051", phone: "+91 22 4000 0000" },
  { city: "Delhi", addr: "Cyber Hub, Tower B, DLF Cyber City, Gurugram 122002", phone: "+91 11 4000 0000" },
  { city: "Bengaluru", addr: "The Leela Galleria, Kodihalli, Bengaluru 560008", phone: "+91 80 4000 0000" },
];

const SUBJECTS = ["Plan a new trip", "Existing booking", "Corporate travel", "Partnership / Press", "Other"];

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register, handleSubmit, formState: { errors }, reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    console.log("Contact form", data);
    toast.success("Thanks — we've got it.", {
      description: "A concierge will reply within 60 minutes on business hours.",
    });
    reset();
    setSubmitting(false);
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="We're on WhatsApp too"
        title="Talk to a real travel curator"
        subtitle="No forms in triplicate. No call trees. Just a small team of humans who love planning your next trip."
      />

      {/* Contact cards */}
      <section className="container-luxe -mt-16 relative z-10">
        <div className="grid gap-4 md:grid-cols-3">
          <ContactCard
            icon={<MessageCircle className="size-5" />}
            title="WhatsApp us"
            primary="+91 99999 99999"
            secondary="Replies in under 10 minutes"
            href="https://wa.me/919999999999"
            highlight
          />
          <ContactCard
            icon={<Phone className="size-5" />}
            title="Call our concierge"
            primary="1800 200 4000"
            secondary="Toll-free · 9am – 9pm IST"
            href="tel:18002004000"
          />
          <ContactCard
            icon={<Mail className="size-5" />}
            title="Email"
            primary="hello@viatrip.com"
            secondary="Reply within an hour"
            href="mailto:hello@viatrip.com"
          />
        </div>
      </section>

      {/* Form + offices */}
      <section className="container-luxe py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-card p-8 shadow-luxe md:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Send us a note</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">Tell us about your dream trip</h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <Field label="Your name" error={errors.name?.message}>
                <input {...register("name")} placeholder="Ananya Sharma" className={inputCls} />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input type="email" {...register("email")} placeholder="you@email.com" className={inputCls} />
              </Field>
              <Field label="Phone / WhatsApp" error={errors.phone?.message}>
                <input {...register("phone")} placeholder="+91 99999 99999" className={inputCls} />
              </Field>
              <Field label="Topic" error={errors.subject?.message}>
                <select {...register("subject")} className={inputCls} defaultValue="">
                  <option value="" disabled>Choose one…</option>
                  {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Where are you dreaming of? Any dates or preferences?"
                    className={`${inputCls} resize-none`}
                  />
                </Field>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-sunset-gradient px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-luxe transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send message"}
              <Send className="size-4" />
            </button>
          </motion.form>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Our offices</p>
              <h2 className="mt-3 font-display text-3xl font-semibold">Three cities, one team</h2>
              <p className="mt-2 text-muted-foreground">Drop by for a chai and to plan your trip in person.</p>
            </div>

            <div className="space-y-4">
              {OFFICES.map((o) => (
                <div key={o.city} className="rounded-3xl border border-border bg-card p-6">
                  <div className="flex items-start justify-between">
                    <h3 className="font-display text-xl font-semibold">{o.city}</h3>
                    <MapPin className="size-4 text-primary" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{o.addr}</p>
                  <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    <Phone className="size-3.5" /> {o.phone}
                  </a>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-hero-gradient p-6 text-white">
              <Clock className="size-5 text-gradient-sunset" />
              <h3 className="mt-3 font-display text-xl font-semibold">Concierge hours</h3>
              <div className="mt-3 space-y-1.5 text-sm text-white/80">
                <p className="flex justify-between"><span>Monday – Saturday</span><span className="font-semibold text-white">9am – 9pm IST</span></p>
                <p className="flex justify-between"><span>Sunday</span><span className="font-semibold text-white">10am – 6pm IST</span></p>
                <p className="flex justify-between"><span>WhatsApp emergency</span><span className="font-semibold text-white">24×7</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map + Currency Converter */}
      <section className="container-luxe pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-3xl border border-border shadow-luxe">
            <iframe
              title="Viatrip Holidays HQ · Mumbai"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.634!2d72.8687!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzM0LjYiTiA3MsKwNTInMDcuMyJF!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="480"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Plan your budget</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">Currency converter</h2>
            <p className="mt-2 text-muted-foreground">Get a quick sense of your holiday budget in INR.</p>
            <div className="mt-6">
              <CurrencyConverter />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

const inputCls = "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function ContactCard({ icon, title, primary, secondary, href, highlight }: {
  icon: React.ReactNode; title: string; primary: string; secondary: string; href: string; highlight?: boolean;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={`group rounded-3xl p-6 shadow-luxe transition-all hover:-translate-y-1 ${highlight ? "bg-sunset-gradient text-white" : "bg-card"}`}
    >
      <span className={`grid size-11 place-items-center rounded-full transition-transform group-hover:scale-110 ${highlight ? "bg-white/20 text-white" : "bg-sunset-gradient text-white"}`}>
        {icon}
      </span>
      <p className={`mt-4 text-xs font-semibold uppercase tracking-wider ${highlight ? "text-white/80" : "text-muted-foreground"}`}>{title}</p>
      <p className="mt-1 font-display text-xl font-semibold">{primary}</p>
      <p className={`mt-1 text-xs ${highlight ? "text-white/80" : "text-muted-foreground"}`}>{secondary}</p>
    </a>
  );
}
