import { motion } from "motion/react";
import { Instagram, ExternalLink } from "lucide-react";
import { INSTAGRAM_TILES } from "@/constants/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";

export function InstagramFeed() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="@viatrip_holidays"
          title={<>Postcards from our <span className="text-gradient-ocean italic">travellers</span></>}
          subtitle="Follow along for daily doses of destination inspiration, insider tips and honest travel diaries."
        />

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_TILES.map((img, i) => (
            <motion.a
              key={i}
              variants={staggerItem}
              href="https://www.instagram.com/viatrip_holidays"
              target="_blank"
              rel="noreferrer"
              className={`group relative block overflow-hidden rounded-2xl ${i === 0 || i === 4 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
            >
              <img src={img} alt="Instagram post" loading="lazy" className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <Instagram className="size-8 text-white drop-shadow-lg" />
              </div>
            </motion.a>
          ))}
        </StaggerGroup>

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.instagram.com/viatrip_holidays"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <Instagram className="size-4" />
            Follow @viatrip_holidays
            <ExternalLink className="size-3.5 text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  );
}
