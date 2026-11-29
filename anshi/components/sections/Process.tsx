import { Stagger, StaggerItem, SectionHeading } from "@/components/ui/Reveal";
import { processSteps } from "@/config/site";

export default function Process({ dark = false }: { dark?: boolean }) {
  return (
    <section className={dark ? "section bg-sub text-ink" : "section bg-main"}>
      <div className="wrap">
        <SectionHeading dark={dark} eyebrow="The Makeup Experience" title="From first conversation to final look." className="max-w-3xl" />
        <Stagger className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6" each={0.15}>
          <span className="absolute left-5 top-2 h-full w-px bg-accent/60 md:left-0 md:top-5 md:h-px md:w-full" aria-hidden />
          {processSteps.map((s) => (
            <StaggerItem key={s.n} className="relative pl-16 md:pl-0 md:pt-16">
              <span className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-accent font-display text-lg ${dark ? "bg-sub text-gold" : "bg-main text-gold"}`}>{s.n}</span>
              <h3 className={`font-display text-[26px] ${dark ? "text-ink" : "text-ink"}`}>{s.title}</h3>
              <p className={`mt-3 max-w-xs text-sm leading-relaxed ${dark ? "text-ink/80" : "text-ink/80"}`}>{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
