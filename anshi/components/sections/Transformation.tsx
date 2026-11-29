import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { hasImage, transformation } from "@/config/site";

/** Renders only when real before.* and after.* photos exist, so no fabricated results are ever shown. */
export default function Transformation() {
  if (!hasImage("before") || !hasImage("after")) return null;
  return (
    <section className="section bg-sub">
      <div className="wrap">
        <SectionHeading center eyebrow="Transformation" title="Drag to see the difference." className="mx-auto max-w-3xl" />
        <Reveal className="mx-auto mt-12 max-w-5xl"><BeforeAfterSlider before={transformation.before} after={transformation.after} /></Reveal>
      </div>
    </section>
  );
}
