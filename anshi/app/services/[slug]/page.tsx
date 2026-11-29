import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ImageReveal, Reveal, SectionHeading } from "@/components/ui/Reveal";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import CtaBand from "@/components/sections/CtaBand";
import { portfolio, services } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = services.find((x) => x.slug === params.slug);
  return s ? pageMeta(s.title, s.short, `/services/${s.slug}`) : {};
}
export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const items = portfolio.filter((p) => p.category === s.slug);
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <PageHero eyebrow={s.title} title={s.title} intro={s.short} crumbs={[{ label: "Services", href: "/services" }]} />
      <section className="section bg-main">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
          <ImageReveal className="relative aspect-[4/5] lg:col-span-5"><Photo src={s.image} alt={`${s.title} by Anshi Makeup Studio`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" priority /></ImageReveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">{s.label}</p>
            {s.intro.map((p) => <p key={p} className="lead mt-6 text-ink/85 first:mt-4">{p}</p>)}
            <h2 className="mt-12 font-display text-3xl text-ink">What to expect</h2>
            <ul className="mt-5 space-y-3">{s.includes.map((x) => <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-ink/85"><Check size={18} className="mt-1 shrink-0 text-gold" aria-hidden />{x}</li>)}</ul>
            <p className="mt-4 text-sm text-ink/70">Final inclusions are confirmed at your consultation.</p>
            <h2 className="mt-12 font-display text-3xl text-ink">Ideal for</h2>
            <ul className="mt-5 flex flex-wrap gap-3">{s.idealFor.map((x) => <li key={x} className="border border-ink/30 px-4 py-2 text-sm text-ink">{x}</li>)}</ul>
            <div className="mt-12"><Button href={`/contact?service=${s.slug}`}>Enquire now</Button></div>
          </Reveal>
        </div>
      </section>
      {items.length > 0 && (
        <section className="section bg-sub"><div className="wrap"><SectionHeading eyebrow="Selected Work" title={`${s.title} portfolio.`} className="mb-12" /><PortfolioGallery items={items} showFilters={false} /></div></section>
      )}
      <section className="section bg-main"><div className="wrap"><SectionHeading eyebrow="Also Offered" title="Explore other services." className="mb-10" />
        <div className="grid gap-6 md:grid-cols-2">{others.map((o) => (<Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center justify-between border border-ink/25 p-8 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-main"><span><span className="eyebrow block group-hover:text-accent">{o.label}</span><span className="mt-2 block font-display text-3xl">{o.title}</span></span><span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-1">→</span></Link>))}</div></div></section>
      <CtaBand service={s.slug} />
    </>
  );
}
