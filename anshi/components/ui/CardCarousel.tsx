"use client";
/**
 * Adapted from Skiper 48 Carousel_002 (React + Swiper) by @gurvinder-singh02 / Skiper UI.
 * Free-version licence requires attribution to Skiper UI (https://skiper-ui.com); credit retained here and in the footer.
 */
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { Autoplay, EffectCards, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/pagination";
import Photo from "./Photo";
import { cn } from "@/lib/utils";

const ctl = "grid h-11 w-11 place-items-center rounded-full border border-ink/30 text-ink transition-colors duration-300 hover:border-accent hover:text-gold";
export function CardCarousel({ images, className, delay = 1.1 }: { images: { src: string; alt: string }[]; className?: string; delay?: number }) {
  const swiper = useRef<SwiperType | null>(null);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toggle = () => { if (!swiper.current) return; if (playing) swiper.current.autoplay.stop(); else swiper.current.autoplay.start(); setPlaying(!playing); };
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay }} className={cn("relative mx-auto w-full", className)}
      role="group" aria-roledescription="carousel" aria-label="Featured makeup looks" onFocus={() => swiper.current?.autoplay?.stop()}>
      <Swiper onSwiper={(s) => { swiper.current = s; if (reduce) { s.autoplay.stop(); setPlaying(false); } }} onSlideChange={(s) => setI(s.realIndex)}
        effect="cards" grabCursor loop keyboard={{ enabled: true }}
        autoplay={{ delay: 3800, disableOnInteraction: true, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }} className="Carousal_002 h-[360px] w-[250px] sm:h-[460px] sm:w-[320px] lg:h-[540px] lg:w-[380px]"
        modules={[EffectCards, Autoplay, Pagination]}>
        {images.map((im, n) => (
          <SwiperSlide key={n} className="relative overflow-hidden rounded-[4px] shadow-[0_24px_50px_-22px_rgba(41,35,31,0.55)]">
            <Photo src={im.src} alt={im.alt} fill sizes="(min-width:1024px) 380px, 320px" className="object-cover" priority={n === 0} draggable={false} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-1 flex items-center justify-center gap-3">
        <button aria-label="Previous look" onClick={() => swiper.current?.slidePrev()} className={ctl}><ChevronLeftIcon size={18} /></button>
        <button aria-label={playing ? "Pause automatic rotation" : "Start automatic rotation"} onClick={toggle} className={ctl}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
        <button aria-label="Next look" onClick={() => swiper.current?.slideNext()} className={ctl}><ChevronRightIcon size={18} /></button>
      </div>
      <p className="sr-only" aria-live="polite">Look {i + 1} of {images.length}</p>
    </motion.div>
  );
}
