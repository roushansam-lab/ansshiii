"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { generalMessage, waEnabled, whatsappUrl } from "@/lib/whatsapp";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 700); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const wa = whatsappUrl(generalMessage);
  const cls = "grid h-12 w-12 place-items-center rounded-full shadow-lg transition-transform duration-300 hover:-translate-y-0.5";
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <AnimatePresence>
        {show && <motion.button key="top" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`${cls} border border-accent bg-main text-gold`}><ArrowUp size={18} /></motion.button>}
      </AnimatePresence>
      {waEnabled && wa && <a aria-label="Chat on WhatsApp" href={wa} target="_blank" rel="noopener noreferrer" className={`${cls} bg-btn text-ink`}><MessageCircle size={20} /></a>}
    </div>
  );
}
