import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Counters } from "@/components/home/Counters";
import { Destinations } from "@/components/home/Destinations";
import { Packages } from "@/components/home/Packages";
import { Themes } from "@/components/home/Themes";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import { ReviewsSubmission } from "@/components/home/ReviewsSubmission";
import { InstagramFeed } from "@/components/home/InstagramFeed";
import { Blog } from "@/components/home/Blog";
import { FAQ } from "@/components/home/FAQ";
import { InquiryForm } from "@/components/home/InquiryForm";
import { TrustMarquee } from "@/components/home/TrustMarquee";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      <Header />
      <Hero />
      <Counters />
      <Destinations />
      <Packages />
      <Themes />
      <WhyUs />
      <TrustMarquee />
      <Testimonials />
      <ReviewsSubmission />
      <InstagramFeed />
      <Blog />
      <FAQ />
      <InquiryForm />
      <Footer />
    </main>
  );
}
