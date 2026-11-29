import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { services } from "@/config/site";
import { cn } from "@/lib/utils";

export default function ServiceRows() {
  return (
    <section className="section bg-main">
      <div className="wrap space-y-24 md:space-y-32">
        {services.map((s, i) => (
          <article key={s.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6" aria-labelledby={`s-${s.slug}`}>
            <ImageReveal className={cn("relative aspect-[4/5] lg:col-span-6", i % 2 && "lg:order-2 lg:col-start-7")}>
              <Photo src={s.image} alt={`${s.title} by Anshi Makeup Studio`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </ImageReveal>
            <Reveal className={cn("lg:col-span-5", i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
              <p className="eyebrow">{s.label}</p>
              <h2 id={`s-${s.slug}`} className="h-section mt-4 text-ink">{s.title}</h2>
              <p className="lead mt-6 text-ink/85">{s.short}</p>
              <ul className="mt-8 space-y-3">{s.includes.map((x) => (<li key={x} className="flex gap-3 text-[15px] leading-relaxed text-ink/85"><Check size={18} className="mt-1 shrink-0 text-gold" aria-hidden />{x}</li>))}</ul>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row"><Button href={`/services/${s.slug}`} variant="secondary">Explore {s.title.split(" ")[0]}</Button><Button href={`/contact?service=${s.slug}`}>Enquire</Button></div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
