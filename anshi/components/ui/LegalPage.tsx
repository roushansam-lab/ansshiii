import PageHero from "./PageHero";
export default function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow={title} title={title} intro={intro} />
      <section className="section bg-main"><div className="wrap max-w-3xl">
        <p className="text-sm text-ink/70">Last updated: {updated}</p>
        {sections.map((s) => (<div key={s.h} className="mt-12"><h2 className="font-display text-3xl text-ink">{s.h}</h2>{s.p.map((t) => <p key={t} className="lead mt-4 text-ink/85">{t}</p>)}</div>))}
      </div></section>
    </>
  );
}
