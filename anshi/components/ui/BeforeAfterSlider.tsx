"use client";
import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import Photo from "./Photo";

type Img = { src: string; alt: string };
export default function BeforeAfterSlider({ before, after }: { before: Img; after: Img }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const move = useCallback((x: number) => { const r = box.current?.getBoundingClientRect(); if (r) setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100))); }, []);
  return (
    <div ref={box} className="relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-[3px] focus-within:ring-2 focus-within:ring-accent md:aspect-[16/9]"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.clientX); }}>
      <Photo src={after.src} alt={after.alt} fill sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Photo src={before.src} alt={before.alt} fill sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" draggable={false} />
      </div>
      <span className="absolute left-4 top-4 bg-ink/75 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-main">Before</span>
      <span className="absolute right-4 top-4 bg-ink/75 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-main">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-accent" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent bg-ink/85 text-accent"><MoveHorizontal size={18} aria-hidden /></div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare before and after" className="absolute inset-0 h-full w-full opacity-0 [pointer-events:none]" />
    </div>
  );
}
