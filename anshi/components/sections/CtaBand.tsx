import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function CtaBand({ title = "Your moment deserves exceptional artistry.", service }: { title?: string; service?: string }) {
  return (
    <section className="relative overflow-hidden bg-accent py-24 text-center text-ink md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(248,244,237,0.45),transparent_65%)]" aria-hidden />
      <Reveal className="wrap relative">
        <p className="eyebrow !text-ink">Book Your Session</p>
        <h2 className="h-section mx-auto mt-5 max-w-3xl">{title}</h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button variant="ink" href={service ? `/contact?service=${service}` : "/contact"}>Enquire now</Button>
          <Button href="/portfolio" variant="secondary">View portfolio</Button>
        </div>
      </Reveal>
    </section>
  );
}
