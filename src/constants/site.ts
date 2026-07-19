import type { StaticImageData } from "@/types";
import maldives from "@/assets/hero-maldives.jpg";
import santorini from "@/assets/hero-santorini.jpg";
import swiss from "@/assets/hero-swiss.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import bali from "@/assets/dest-bali.jpg";
import kashmir from "@/assets/dest-kashmir.jpg";
import paris from "@/assets/dest-paris.jpg";
import thailand from "@/assets/dest-thailand.jpg";
import singapore from "@/assets/dest-singapore.jpg";

export const HERO_SLIDES = [
  {
    id: "maldives",
    image: maldives,
    eyebrow: "Overwater Villa · 5 Nights",
    title: "Maldives",
    tagline: "Where the ocean writes its own poetry.",
  },
  {
    id: "santorini",
    image: santorini,
    eyebrow: "Cliffside Suites · 6 Nights",
    title: "Santorini",
    tagline: "Whitewashed dreams above the Aegean.",
  },
  {
    id: "swiss",
    image: swiss,
    eyebrow: "Alpine Chalet · 7 Nights",
    title: "Swiss Alps",
    tagline: "A private summit, sunrise on your terrace.",
  },
] as const;

export interface Destination {
  id: string;
  name: string;
  country: string;
  flag: string;
  image: StaticImageData;
  price: number;
  nights: number;
  rating: number;
  weather: string;
  tagline: string;
}

export const DESTINATIONS: Destination[] = [
  { id: "maldives", name: "Maldives", country: "Maldives", flag: "🇲🇻", image: maldives, price: 1849, nights: 5, rating: 4.9, weather: "29°C", tagline: "Private overwater villas" },
  { id: "santorini", name: "Santorini", country: "Greece", flag: "🇬🇷", image: santorini, price: 1620, nights: 6, rating: 4.8, weather: "26°C", tagline: "Caldera-view suites" },
  { id: "swiss", name: "Swiss Alps", country: "Switzerland", flag: "🇨🇭", image: swiss, price: 2140, nights: 7, rating: 4.9, weather: "8°C", tagline: "Glacier lodges" },
  { id: "dubai", name: "Dubai", country: "UAE", flag: "🇦🇪", image: dubai, price: 999, nights: 4, rating: 4.7, weather: "34°C", tagline: "Sky-high skyline suites" },
  { id: "bali", name: "Bali", country: "Indonesia", flag: "🇮🇩", image: bali, price: 1120, nights: 6, rating: 4.8, weather: "28°C", tagline: "Rice-terrace retreats" },
  { id: "kashmir", name: "Kashmir", country: "India", flag: "🇮🇳", image: kashmir, price: 780, nights: 5, rating: 4.7, weather: "12°C", tagline: "Shikara mornings on Dal" },
  { id: "paris", name: "Paris", country: "France", flag: "🇫🇷", image: paris, price: 1780, nights: 5, rating: 4.8, weather: "16°C", tagline: "Left-Bank boutique stays" },
  { id: "thailand", name: "Phi Phi", country: "Thailand", flag: "🇹🇭", image: thailand, price: 940, nights: 6, rating: 4.7, weather: "31°C", tagline: "Turquoise-bay hideaways" },
  { id: "singapore", name: "Singapore", country: "Singapore", flag: "🇸🇬", image: singapore, price: 1350, nights: 4, rating: 4.8, weather: "30°C", tagline: "Marina infinity pools" },
];

export interface Package {
  id: string;
  title: string;
  location: string;
  image: StaticImageData;
  nights: number;
  days: number;
  price: number;
  strike: number;
  rating: number;
  reviews: number;
  category: "Luxury" | "Honeymoon" | "Family" | "Adventure";
  inclusions: string[];
}

export const PACKAGES: Package[] = [
  {
    id: "p1", title: "Maldives Overwater Escape", location: "Malé · North Atoll", image: maldives,
    nights: 5, days: 6, price: 1849, strike: 2299, rating: 4.9, reviews: 428,
    category: "Honeymoon",
    inclusions: ["5★ Overwater Villa", "Return Flights", "All Meals", "Seaplane Transfer", "Couple Spa"],
  },
  {
    id: "p2", title: "Santorini Caldera Sunsets", location: "Oia · Fira", image: santorini,
    nights: 6, days: 7, price: 1620, strike: 1990, rating: 4.8, reviews: 312,
    category: "Luxury",
    inclusions: ["Cliffside Cave Suite", "Return Flights", "Breakfast", "Private Catamaran", "Wine Tasting"],
  },
  {
    id: "p3", title: "Swiss Alps Glacier Retreat", location: "Zermatt · Interlaken", image: swiss,
    nights: 7, days: 8, price: 2140, strike: 2600, rating: 4.9, reviews: 265,
    category: "Adventure",
    inclusions: ["Alpine Chalet", "Return Flights", "Half Board", "Glacier Express", "Ski Passes"],
  },
  {
    id: "p4", title: "Bali Rice-Terrace Journey", location: "Ubud · Seminyak", image: bali,
    nights: 6, days: 7, price: 1120, strike: 1450, rating: 4.8, reviews: 519,
    category: "Family",
    inclusions: ["Private Villa + Pool", "Return Flights", "Breakfast", "Temple Tour", "Sunset Cruise"],
  },
  {
    id: "p5", title: "Dubai Skyline Experience", location: "Downtown · Palm", image: dubai,
    nights: 4, days: 5, price: 999, strike: 1290, rating: 4.7, reviews: 782,
    category: "Family",
    inclusions: ["5★ City Hotel", "Return Flights", "Desert Safari", "Burj Khalifa", "Dhow Cruise"],
  },
  {
    id: "p6", title: "Kashmir Shikara Mornings", location: "Srinagar · Gulmarg · Pahalgam", image: kashmir,
    nights: 5, days: 6, price: 780, strike: 1100, rating: 4.7, reviews: 634,
    category: "Luxury",
    inclusions: ["Deluxe Houseboat", "All Meals", "Gondola Ride", "Shikara Tour", "Local Transfers"],
  },
];

export const COUNTERS = [
  { label: "Happy Travellers", value: 48000, suffix: "+" },
  { label: "Destinations", value: 62, suffix: "" },
  { label: "Years of Journeys", value: 14, suffix: "" },
  { label: "Five-Star Reviews", value: 12400, suffix: "+" },
];

export const WHY_US = [
  { title: "Handpicked Stays", desc: "Every villa, suite and lodge is personally vetted by our travel curators.", icon: "Sparkles" },
  { title: "24×7 Trip Concierge", desc: "A dedicated human on WhatsApp — from the first idea to your last flight home.", icon: "Headphones" },
  { title: "Best-Price Promise", desc: "Direct partnerships with 800+ luxury hotels mean no middlemen, no markup.", icon: "BadgeCheck" },
  { title: "Bespoke Itineraries", desc: "No cookie-cutter tours. Every day of your trip is designed around you.", icon: "Route" },
  { title: "Visa & Documentation", desc: "End-to-end visa assistance for 60+ countries, done for you.", icon: "FileCheck" },
  { title: "Trusted Since 2011", desc: "14 years of curated journeys, 48,000+ travellers, thousands of stories.", icon: "ShieldCheck" },
];

export const TESTIMONIALS = [
  { name: "Ananya & Karthik", trip: "Maldives Honeymoon", quote: "The overwater villa at sunset was everything we imagined — and Viatrip handled every tiny detail so we could just be present.", rating: 5, initials: "AK" },
  { name: "The Mehta Family", trip: "Swiss Alps · 7 nights", quote: "From the airport pickup in Zurich to the private mountain lodge, felt like a five-star experience end-to-end.", rating: 5, initials: "SM" },
  { name: "Priya Nair", trip: "Santorini Solo Trip", quote: "As a solo traveller I felt looked-after but never micromanaged. Genuinely the most memorable trip of my life.", rating: 5, initials: "PN" },
  { name: "Rohan Iyer", trip: "Bali Family Escape", quote: "Three generations, one perfect trip. The kids still ask when we're going back to the villa in Ubud.", rating: 5, initials: "RI" },
  { name: "Farhan & Zoya", trip: "Kashmir · Winter", quote: "Woke up to snow on the houseboat balcony and hot kahwa waiting. Storybook stuff.", rating: 5, initials: "FZ" },
  { name: "Neha Kapoor", trip: "Dubai Luxury Weekend", quote: "Booked in 20 minutes, upgraded on arrival. Viatrip's relationships with hotels are next-level.", rating: 5, initials: "NK" },
];

export const FAQS = [
  { q: "How far in advance should I book?", a: "For peak-season and honeymoon trips (Nov–Feb, May–Jun), 8–12 weeks ahead lets us secure the best villas and lowest airfares. For weekend escapes, 2–3 weeks is comfortable." },
  { q: "Can everything be customised?", a: "Yes — every itinerary you see is a starting point. Rooms, dates, activities, city order, add-on nights, meal plans, private guides: we tailor to you." },
  { q: "How does the payment work?", a: "A 25% advance secures your booking and flights. The balance is due 21 days before departure. We accept UPI, all major cards, net banking and bank transfer." },
  { q: "Do you handle visas?", a: "For 60+ countries, yes. Our visa desk prepares your file, checks documents and coordinates with the consulate on your behalf." },
  { q: "What about travel insurance?", a: "Comprehensive travel insurance is optional but strongly recommended. We partner with leading insurers and add it in a single click." },
  { q: "What if I need to cancel?", a: "Cancellations are handled per hotel and airline policy, communicated transparently before you book. Trip-protection add-ons let you cancel for any reason." },
];

export const BLOG_POSTS = [
  { id: "b1", title: "The Overwater Villa Guide: Choosing Your Perfect Maldives Stay", category: "Maldives", read: "8 min", image: maldives },
  { id: "b2", title: "Santorini Beyond Instagram: 5 Villages Only Locals Know", category: "Greece", read: "6 min", image: santorini },
  { id: "b3", title: "First-Timer's Guide to a Swiss Alps Winter Escape", category: "Switzerland", read: "10 min", image: swiss },
];

export const INSTAGRAM_TILES = [maldives, santorini, dubai, bali, thailand, singapore, kashmir, paris, swiss];
