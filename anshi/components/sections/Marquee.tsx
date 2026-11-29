const words = ["Bridal Makeup", "Celebrity Makeup", "Party & Occasion Makeup", "Editorial Artistry"];
export default function Marquee() {
  const row = [...words, ...words, ...words, ...words];
  return (
    <div className="overflow-hidden border-y border-accent/50 bg-sub py-5" aria-hidden>
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((k) => (<div key={k} className="flex shrink-0 items-center">{row.map((w, i) => (<span key={i} className="flex items-center whitespace-nowrap font-display text-2xl font-light italic text-ink md:text-3xl"><span className="px-8">{w}</span><span className="h-1.5 w-1.5 rotate-45 bg-accent" /></span>))}</div>))}
      </div>
    </div>
  );
}
