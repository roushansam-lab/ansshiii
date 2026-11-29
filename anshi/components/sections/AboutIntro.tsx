import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ImageReveal, Reveal, SectionHeading } from "@/components/ui/Reveal";
import { img } from "@/config/site";

export default function AboutIntro({ cta = true }: { cta?: boolean }) {
  return (
    <section className="section bg-main">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <ImageReveal className="relative aspect-[4/5] lg:col-span-5 lg:-mt-24">
          <Photo src={img("portrait")} alt="Portrait of the artist at Anshi Makeup Studio" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        </ImageReveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow="The Artist" title={<>Beauty is personal. <em className="font-accent text-[0.82em] text-gold">Artistry</em> makes it unforgettable.</>} />
          <Reveal delay={0.1}>
            <p className="lead mt-8 max-w-xl text-ink/85">Anshi Makeup Studio is devoted to bridal, celebrity and occasion makeup, with every look composed around the person wearing it: her features, her outfit and the moment she is dressing for.</p>
            <p className="lead mt-5 max-w-xl text-ink/85">Each appointment begins with listening. The result is makeup that looks refined, feels comfortable and is unmistakably yours.</p>
            {cta && <div className="mt-10"><Button href="/about" variant="secondary">Discover the artist</Button></div>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
