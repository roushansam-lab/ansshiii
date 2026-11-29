import PageHero from "@/components/ui/PageHero";
import ServiceRows from "@/components/sections/ServiceRows";
import Accordion from "@/components/ui/Accordion";
import CtaBand from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/Reveal";
import { faqs, site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", `Bridal, celebrity and party & occasion makeup services from ${site.name}.`, "/services");
export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Makeup for every moment that matters." intro="Three signature services, each designed around you, your outfit and the occasion." italic={[3]} />
      <ServiceRows />
      <section className="section bg-sub">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <SectionHeading eyebrow="Good to Know" title="Questions, answered." className="lg:col-span-4" />
          <div className="lg:col-span-7 lg:col-start-6"><Accordion items={faqs} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
