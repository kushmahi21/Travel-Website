import { useEffect, useState } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";

/** Floating WhatsApp / Call / Back-to-top buttons, always visible on desktop + mobile. */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-luxe transition-transform hover:scale-110"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
      <a
        href="tel:+919999999999"
        aria-label="Call Viatrip Holidays"
        className="grid size-12 place-items-center rounded-full bg-gold-gradient text-white shadow-luxe transition-transform hover:scale-110"
      >
        <Phone className="size-5" />
      </a>
      <a
        href="https://wa.me/919999999999?text=Hi%20Viatrip%2C%20I%27d%20love%20to%20plan%20a%20trip"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative grid size-14 place-items-center rounded-full text-white shadow-luxe transition-transform hover:scale-110"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/60" />
        <MessageCircle className="relative size-6" />
      </a>
    </div>
  );
}
