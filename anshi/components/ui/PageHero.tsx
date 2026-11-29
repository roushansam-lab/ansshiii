import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { WordReveal } from "./Reveal";

export default function PageHero({ eyebrow, title, intro, crumbs = [], italic = [] }: { eyebrow: string; title: string; intro?: string; crumbs?: { label: string; href: string }[]; italic?: number[] }) {
  return (
    <section className="grain relative overflow-hidden bg-sub text-ink">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(197,164,109,0.45)_0%,rgba(232,220,203,0)_60%)]" aria-hidden />
      <div className="wrap relative pb-20 pt-40 md:pb-28 md:pt-48">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink/70">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          {crumbs.map((c) => (<span key={c.href} className="flex items-center gap-2"><ChevronRight size={12} aria-hidden /><Link href={c.href} className="transition-colors hover:text-gold">{c.label}</Link></span>))}
          <ChevronRight size={12} aria-hidden /><span className="text-gold" aria-current="page">{eyebrow}</span>
        </nav>
        <WordReveal text={title} className="h-hero max-w-5xl" italic={italic} />
        {intro && <p className="lead mt-8 max-w-xl text-ink/80">{intro}</p>}
      </div>
    </section>
  );
}
