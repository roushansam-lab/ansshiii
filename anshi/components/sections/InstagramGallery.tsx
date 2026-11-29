import { Instagram } from "lucide-react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { Stagger, StaggerItem, SectionHeading } from "@/components/ui/Reveal";
import { instagramImages, site } from "@/config/site";

/** Renders only once an Instagram URL is configured. Manually curated images, not a fake live feed. */
export default function InstagramGallery() {
  if (!site.instagramUrl) return null;
  return (
    <section className="section bg-sub">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Follow Along" title="On Instagram." />
          <Button href={site.instagramUrl} variant="secondary">Follow on Instagram</Button>
        </div>
        <Stagger className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6" each={0.06}>
          {instagramImages.map((p) => (
            <StaggerItem key={p.src}>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Open our Instagram profile" className="group relative block aspect-square overflow-hidden rounded-[2px]">
                <Photo src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover transition-transform duration-[450ms] group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-ink/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"><Instagram className="text-accent" size={22} aria-hidden /></span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
