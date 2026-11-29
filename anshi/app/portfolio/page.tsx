import PageHero from "@/components/ui/PageHero";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import Transformation from "@/components/sections/Transformation";
import CtaBand from "@/components/sections/CtaBand";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Portfolio", `A gallery of bridal, celebrity and party makeup looks by ${site.name}.`, "/portfolio");
export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="A gallery of finished looks." intro="Bridal, celebrity and occasion makeup. Select any image to view it full screen." italic={[3]} />
      <section className="section bg-main"><div className="wrap"><PortfolioGallery /></div></section>
      <Transformation />
      <CtaBand />
    </>
  );
}
