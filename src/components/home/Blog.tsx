import { motion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/constants/site";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";

export function Blog() {
  return (
    <section id="blog" className="bg-secondary/40 py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Travel Journal"
          title={<>Stories, guides & <span className="text-gradient-sunset italic">local secrets</span></>}
          subtitle="Written by our travel curators, not AI. Long-form journeys and short reads that actually help you plan."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((p) => (
            <motion.article
              key={p.id}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-3xl border border-border bg-card shadow-luxe"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {p.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="size-3" /> {p.read}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {p.title}
                </h3>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Read journal <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
