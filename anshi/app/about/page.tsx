import PageHero from "@/components/ui/PageHero";
import AboutIntro from "@/components/sections/AboutIntro";
import Process from "@/components/sections/Process";
import CtaBand from "@/components/sections/CtaBand";
import { Stagger, StaggerItem, SectionHeading } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About", `Meet the artist behind ${site.name}: personal, considered makeup for brides, celebrities and special occasions.`, "/about");
const principles = [
  { t: "Personal, never templated", d: "Every look begins with your features, your skin tone and your outfit, not a preset." },
  { t: "Considered finish", d: "A refined result that photographs beautifully and still feels comfortable to wear." },
  { t: "Listening first", d: "We take time to understand the occasion and how you want to feel before a single brush is lifted." },
];
export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Artistry that begins with listening." intro={`The philosophy behind ${site.name}: makeup that is personal, polished and unmistakably yours.`} italic={[3]} />
      <AboutIntro cta={false} />
      <section className="section bg-sub">
        <div className="wrap">
          <SectionHeading eyebrow="Our Approach" title="What guides every look." className="max-w-3xl" />
          <Stagger className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {principles.map((p, i) => (<StaggerItem key={p.t} className="border-t border-ink/25 pt-6"><span className="font-display text-lg text-gold">0{i + 1}</span><h3 className="mt-3 font-display text-[28px] text-ink">{p.t}</h3><p className="mt-3 text-[15px] leading-relaxed text-ink/85">{p.d}</p></StaggerItem>))}
          </Stagger>
          {site.credentials.length > 0 && (<ul className="mt-16 flex flex-wrap gap-3">{site.credentials.map((c) => <li key={c} className="border border-ink/30 px-5 py-3 text-sm text-ink">{c}</li>)}</ul>)}
        </div>
      </section>
      <Process />
      <CtaBand />
    </>
  );
}
