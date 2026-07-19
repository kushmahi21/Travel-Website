import { PACKAGES, type Package } from "./site";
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

export interface ItineraryDay {
  day: number;
  title: string;
  desc: string;
}

export interface PackageDetail extends Package {
  subtitle: string;
  description: string;
  gallery: StaticImageData[];
  highlights: string[];
  itinerary: ItineraryDay[];
  exclusions: string[];
  bestSeason: string;
}

const GALLERY_POOL = [maldives, santorini, swiss, dubai, bali, kashmir, paris, thailand, singapore];

const DETAILS: Record<string, Omit<PackageDetail, keyof Package>> = {
  p1: {
    subtitle: "A five-night barefoot-luxury escape on a private atoll",
    description:
      "Wake to a horizon of turquoise on your private overwater villa deck, dive with reef sharks before breakfast, and end the day with a candlelit dinner set on your own sandbank. Every detail — from your seaplane arrival to your couples spa — is quietly orchestrated.",
    gallery: [maldives, thailand, bali, singapore],
    highlights: [
      "Private overwater villa with plunge pool",
      "Champagne welcome & floating breakfast",
      "Sunset dolphin cruise on a private yacht",
      "Couples spa in an overwater pavilion",
      "Priority seaplane transfer",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Seaplane Transfer", desc: "VIP airport greet, seaplane to your resort, welcome ritual and champagne on the deck." },
      { day: 2, title: "House Reef & Sandbank Picnic", desc: "Guided snorkel over the house reef; late-morning private-island picnic with chilled wine." },
      { day: 3, title: "Dolphins & Sunset Cruise", desc: "Morning at the spa, sunset dolphin cruise on a private yacht, dinner under the stars." },
      { day: 4, title: "Dive Day (Optional Add-on)", desc: "Discover-scuba with a resident PADI instructor, or a lazy day of hammocks and cocktails." },
      { day: 5, title: "In-Villa Spa & Beach Dinner", desc: "Ninety-minute couples ritual in your villa; private beach dinner with a personal butler." },
      { day: 6, title: "Departure", desc: "Slow breakfast on the deck, seaplane to Malé and assisted departure." },
    ],
    exclusions: ["Personal expenses & tips", "Travel insurance (available on request)", "Optional add-on excursions"],
    bestSeason: "November – April",
  },
  p2: {
    subtitle: "Six nights of caldera views, cave suites and Aegean sunsets",
    description:
      "Whitewashed lanes, indigo domes and sunsets that make you forget your phone. Split your stay between Oia's cliffside suites and Fira's culinary heart, with a private catamaran day and boutique winery evenings woven in.",
    gallery: [santorini, paris, singapore, maldives],
    highlights: [
      "Cave suite with private jacuzzi over the caldera",
      "Full-day private catamaran with lunch",
      "Assyrtiko wine tasting at a boutique winery",
      "Sunset dinner reservation in Oia",
      "Private photographer for a golden-hour shoot",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Santorini", desc: "Airport pickup, check-in to your cave suite in Oia, welcome dinner overlooking the caldera." },
      { day: 2, title: "Oia at Leisure", desc: "Morning coffee on the terrace, wander the blue-domed lanes, sunset from Ammoudi Bay." },
      { day: 3, title: "Private Catamaran Day", desc: "Board a private catamaran — Red Beach, White Beach, hot springs, on-board lunch." },
      { day: 4, title: "Wineries & Villages", desc: "Boutique winery visits in Pyrgos and Megalochori with a local sommelier." },
      { day: 5, title: "Move to Fira & Photo Shoot", desc: "Transfer to Fira; private photographer captures your golden hour on the caldera edge." },
      { day: 6, title: "Fira & Farewell", desc: "Cable-car down to the old port, seafood taverna lunch, farewell dinner." },
      { day: 7, title: "Departure", desc: "Leisurely breakfast, transfer to the airport." },
    ],
    exclusions: ["Ferry upgrades", "Lunches on free days", "Personal shopping"],
    bestSeason: "May – October",
  },
  p3: {
    subtitle: "Seven alpine nights across Zermatt, Interlaken and the Glacier Express",
    description:
      "Trade sea for summit. Wake to the Matterhorn from your chalet balcony, ski or hike depending on the season, ride the panoramic Glacier Express, and unwind by roaring fires and mountain-view spas each evening.",
    gallery: [swiss, kashmir, paris, santorini],
    highlights: [
      "Private alpine chalet with Matterhorn views",
      "Full Glacier Express panoramic ride, first class",
      "Gornergrat cogwheel railway to 3,089 m",
      "Private ski or hike guide (season dependent)",
      "Cheese-and-fondue evening in a mountain hut",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Zurich", desc: "Meet-and-greet, first-class rail transfer to Interlaken, check-in and evening at leisure." },
      { day: 2, title: "Interlaken & Jungfraujoch", desc: "Full-day excursion to the Top of Europe with guided sightseeing." },
      { day: 3, title: "Interlaken to Zermatt", desc: "Scenic train transfer, chalet check-in, welcome fondue evening." },
      { day: 4, title: "Gornergrat Sunrise", desc: "Early cogwheel railway ride, breakfast at 3,089 m with the Matterhorn." },
      { day: 5, title: "Ski / Hike Day with Guide", desc: "Private guide, half-day on the slopes or a summer wildflower trek." },
      { day: 6, title: "Glacier Express to St. Moritz", desc: "First-class scenic rail journey, arrival at your alpine hotel." },
      { day: 7, title: "St. Moritz at Leisure", desc: "Spa morning, lake walk, farewell dinner." },
      { day: 8, title: "Departure", desc: "Rail transfer to Zurich and international flight." },
    ],
    exclusions: ["Ski equipment rental", "Lift passes beyond the guided day", "Alcohol beyond welcome dinners"],
    bestSeason: "Dec – Mar (Ski) · Jun – Sep (Hike)",
  },
  p4: {
    subtitle: "Six nights across Ubud's rice terraces and Seminyak's sunset coast",
    description:
      "A journey through Bali's two moods — spiritual, green-canopied Ubud and beach-club Seminyak. Private villa with a plunge pool at each stop, a Balinese temple blessing, sunrise on Mount Batur (optional) and a private sunset dinner cruise.",
    gallery: [bali, thailand, singapore, maldives],
    highlights: [
      "Private-pool villas in Ubud and Seminyak",
      "Traditional Balinese temple blessing",
      "Sunset dinner cruise off Benoa",
      "Guided rice-terrace and Tegalalang walk",
      "In-villa Balinese couples massage",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Denpasar", desc: "Airport pickup, transfer to Ubud, check-in, welcome tea." },
      { day: 2, title: "Ubud & Rice Terraces", desc: "Tegalalang terraces, coffee-plantation stop, evening at leisure." },
      { day: 3, title: "Temple Blessing & Art Villages", desc: "Tirta Empul water blessing, Ubud market and craft villages." },
      { day: 4, title: "Ubud to Seminyak", desc: "Scenic transfer, villa check-in, sunset at La Plancha." },
      { day: 5, title: "Seminyak & Sunset Cruise", desc: "Morning beach club day, private catamaran sunset dinner cruise." },
      { day: 6, title: "In-Villa Spa Day", desc: "Balinese couples massage, floating breakfast, farewell dinner." },
      { day: 7, title: "Departure", desc: "Breakfast, transfer to airport." },
    ],
    exclusions: ["Mount Batur sunrise trek (add-on)", "Personal shopping"],
    bestSeason: "April – October",
  },
  p5: {
    subtitle: "Four fast, glossy nights across Downtown and the Palm",
    description:
      "Dubai on a fast, glossy setting — a downtown five-star with Burj Khalifa views, a red-dune desert safari, a dhow cruise on the marina and a full day for the Palm and Atlantis. Perfect long weekend.",
    gallery: [dubai, singapore, paris, santorini],
    highlights: [
      "5★ Downtown hotel with Burj views",
      "Red-dune desert safari with BBQ dinner",
      "At the Top — Burj Khalifa (level 124/125)",
      "Marina dhow cruise with buffet dinner",
      "Half-day city tour with private guide",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Downtown", desc: "Airport pickup, hotel check-in, evening at Dubai Fountain and Downtown." },
      { day: 2, title: "City Tour & Burj Khalifa", desc: "Old-and-new Dubai tour, sunset at Burj Khalifa At the Top." },
      { day: 3, title: "Desert Safari", desc: "Afternoon 4x4 dune-bash, camel ride, henna, live entertainment and BBQ." },
      { day: 4, title: "Palm & Dhow Cruise", desc: "Palm Jumeirah, Atlantis view point, marina dhow cruise dinner." },
      { day: 5, title: "Departure", desc: "Breakfast, checkout, airport transfer." },
    ],
    exclusions: ["Theme-park tickets", "Yacht upgrade", "Meals not specified"],
    bestSeason: "November – March",
  },
  p6: {
    subtitle: "Five paradise nights across Srinagar, Gulmarg and Pahalgam",
    description:
      "Wake up on a Dal Lake houseboat, ride the Gulmarg gondola into the pines, picnic beside a mountain stream in Pahalgam. A slow, cinematic Kashmir itinerary with local guides who genuinely know their valleys.",
    gallery: [kashmir, swiss, bali, maldives],
    highlights: [
      "Deluxe houseboat on Dal Lake",
      "Gulmarg gondola — Phase I and II",
      "Betaab Valley picnic lunch in Pahalgam",
      "Shikara sunrise on Dal Lake",
      "Traditional Wazwan feast on the last night",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Srinagar", desc: "Airport pickup, houseboat check-in, evening shikara ride." },
      { day: 2, title: "Srinagar Gardens", desc: "Mughal Gardens tour, Shankaracharya Temple, Old-city walk." },
      { day: 3, title: "Srinagar to Gulmarg", desc: "Scenic transfer, Gulmarg gondola both phases, evening at the resort." },
      { day: 4, title: "Gulmarg to Pahalgam", desc: "Transfer via Awantipora ruins and saffron fields, Pahalgam check-in." },
      { day: 5, title: "Betaab & Aru Valleys", desc: "Full-day valley excursion, picnic lunch, evening at leisure." },
      { day: 6, title: "Return to Srinagar & Departure", desc: "Morning transfer to Srinagar airport, Wazwan lunch en route." },
    ],
    exclusions: ["Pony rides in Pahalgam", "Winter sports gear in Gulmarg", "Camera fees at monuments"],
    bestSeason: "March – October (Summer) · Dec – Feb (Snow)",
  },
};

export const PACKAGE_DETAILS: PackageDetail[] = PACKAGES.map((p) => {
  const d = DETAILS[p.id];
  if (d) return { ...p, ...d };
  // Fallback for safety
  return {
    ...p,
    subtitle: p.location,
    description: `Discover ${p.title} with our curated itinerary.`,
    gallery: [p.image, ...GALLERY_POOL.slice(0, 3)],
    highlights: p.inclusions,
    itinerary: Array.from({ length: p.days }, (_, i) => ({
      day: i + 1,
      title: i === 0 ? "Arrival" : i === p.days - 1 ? "Departure" : `Day ${i + 1}`,
      desc: "Curated experiences and leisure time.",
    })),
    exclusions: ["Personal expenses", "Travel insurance"],
    bestSeason: "Year-round",
  };
});

export function getPackageById(id: string): PackageDetail | undefined {
  return PACKAGE_DETAILS.find((p) => p.id === id);
}
