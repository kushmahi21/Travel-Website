import { Plane, Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[oklch(0.14_0.05_255)] pt-20 pb-8 text-white">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />

      <div className="container-luxe relative">
        {/* Newsletter */}
        <div className="mb-16 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="font-display text-3xl font-semibold md:text-4xl">Get travel inspiration, monthly.</h3>
              <p className="mt-2 text-sm text-white/70">Handpicked destinations, seasonal offers, no spam.</p>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); toast.success("Welcome aboard! Check your inbox."); (e.currentTarget as HTMLFormElement).reset(); }}
              className="flex gap-2 rounded-full bg-white/5 p-2 backdrop-blur-md"
            >
              <input required type="email" placeholder="your@email.com" className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none" />
              <button className="rounded-full bg-sunset-gradient px-6 py-3 text-sm font-semibold text-white shadow-luxe transition-transform hover:scale-105">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-full bg-gold-gradient">
                <Plane className="size-4 -rotate-45 text-primary" />
              </span>
              <span className="font-display text-2xl font-semibold">Via<span className="text-gradient-sunset">trip</span></span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-white/70">
              Curated luxury holidays across 60+ destinations. Handcrafted by real travel humans since 2011.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-white/70">
              <a href="tel:+919999999999" className="inline-flex items-center gap-2 hover:text-white"><Phone className="size-4 text-accent" /> +91 99999 99999</a>
              <a href="mailto:hello@viatrip.com" className="inline-flex items-center gap-2 hover:text-white"><Mail className="size-4 text-accent" /> hello@viatrip.com</a>
              <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-accent" /> Mumbai · Delhi · Bengaluru</span>
            </div>
            <div className="mt-6 flex gap-3">
              {[{ Icon: Instagram, href: "https://www.instagram.com/viatrip_holidays" }, { Icon: Facebook, href: "#" }, { Icon: Youtube, href: "#" }].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer" aria-label="social" className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:scale-110 hover:bg-white/10">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Destinations" links={["Maldives", "Santorini", "Swiss Alps", "Bali", "Dubai", "Kashmir"]} />
          <FooterCol title="Company" links={["About Viatrip", "Travel Journal", "Careers", "Press", "Privacy Policy", "Terms of Service"]} />
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Viatrip Holidays. Crafted with care.</p>
          <p>Made for wanderers, worldwide.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{title}</h4>
      <ul className="space-y-2 text-sm text-white/70">
        {links.map((l) => (
          <li key={l}><a href="#" className="transition-colors hover:text-white">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
