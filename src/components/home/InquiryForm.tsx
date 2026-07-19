import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

const schema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  destination: z.string().trim().min(2, "Where would you like to go?").max(80),
  date: z.string().min(1, "Pick a travel month"),
  travellers: z.string().min(1, "How many travellers?"),
  budget: z.string().min(1, "Choose a budget"),
  message: z.string().max(600).optional(),
});

type FormValues = z.infer<typeof schema>;

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 900));
    console.info("Inquiry submitted", data);
    toast.success("Your inquiry is on its way — we'll reply within 2 hours.");
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="inquiry" className="relative overflow-hidden bg-hero-gradient py-24 text-white md:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,oklch(0.72_0.16_55/0.28),transparent_60%)]" />
      <div className="container-luxe relative">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <SectionHeading
              invert
              align="left"
              eyebrow="Start Planning"
              title={<>Let's design your <span className="text-gradient-sunset italic">next great trip</span></>}
              subtitle="Tell us the shape of the trip you're dreaming of — we'll come back within 2 hours with a curated proposal."
            />
            <div className="mt-10 space-y-4 text-sm text-white/80">
              <p>📞 <span className="text-white font-semibold">+91 99999 99999</span> · Mon–Sun 9am–9pm</p>
              <p>✉️ <span className="text-white font-semibold">hello@viatrip.com</span></p>
              <p>📍 A-402, Skyline Corporate Park, Mumbai · Delhi · Bengaluru</p>
            </div>
          </div>

          <Reveal className="rounded-3xl glass-dark p-6 shadow-luxe md:p-10">
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name?.message}>
                <input {...register("name")} placeholder="Aarav Sharma" className={inputCls} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <input {...register("phone")} placeholder="+91 98765 43210" className={inputCls} />
              </Field>
              <Field label="Email" error={errors.email?.message} full>
                <input type="email" {...register("email")} placeholder="you@email.com" className={inputCls} />
              </Field>
              <Field label="Destination" error={errors.destination?.message}>
                <input {...register("destination")} placeholder="Maldives" className={inputCls} />
              </Field>
              <Field label="Travel month" error={errors.date?.message}>
                <input type="month" {...register("date")} className={inputCls} />
              </Field>
              <Field label="Travellers" error={errors.travellers?.message}>
                <select {...register("travellers")} className={inputCls} defaultValue="">
                  <option value="" disabled>Select</option>
                  <option>2 adults</option>
                  <option>2 adults + 1 child</option>
                  <option>Family (4+)</option>
                  <option>Solo</option>
                  <option>Group (6+)</option>
                </select>
              </Field>
              <Field label="Budget per person" error={errors.budget?.message}>
                <select {...register("budget")} className={inputCls} defaultValue="">
                  <option value="" disabled>Select</option>
                  <option>Under ₹60,000</option>
                  <option>₹60,000 – ₹1,25,000</option>
                  <option>₹1,25,000 – ₹2,50,000</option>
                  <option>₹2,50,000+</option>
                </select>
              </Field>
              <Field label="Anything else? (optional)" full>
                <textarea {...register("message")} rows={4} placeholder="Anniversary, dietary needs, must-do experiences…" className={inputCls} />
              </Field>

              <div className="sm:col-span-2">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-sunset-gradient px-6 py-4 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-[1.01] disabled:opacity-70"
                >
                  {submitted ? (
                    <><CheckCircle2 className="size-4" /> Sent — we'll be in touch</>
                  ) : (
                    <>{isSubmitting ? "Sending…" : "Get my custom itinerary"} <Send className="size-4 transition-transform group-hover:translate-x-1" /></>
                  )}
                </motion.button>
                <p className="mt-3 text-center text-xs text-white/60">
                  By submitting you agree to our privacy policy. We never share your info.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none transition-colors focus:border-accent focus:bg-white/10";

function Field({ label, error, full, children }: { label: string; error?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-white/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </label>
  );
}
