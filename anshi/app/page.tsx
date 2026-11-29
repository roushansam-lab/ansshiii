import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import AboutIntro from "@/components/sections/AboutIntro";
import ServicesGrid from "@/components/sections/ServicesGrid";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import BridalEditorial from "@/components/sections/BridalEditorial";
import Transformation from "@/components/sections/Transformation";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import InstagramGallery from "@/components/sections/InstagramGallery";
import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutIntro />
      <ServicesGrid />
      <section className="section bg-main">
        <div className="wrap">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Portfolio" title="A gallery of finished looks." />
            <Button href="/portfolio" variant="secondary">View full portfolio</Button>
          </div>
          <PortfolioGallery showFilters={false} limit={6} />
        </div>
      </section>
      <BridalEditorial />
      <Transformation />
      <Process />
      <Testimonials />
      <InstagramGallery />
      <CtaBand />
    </>
  );
}
