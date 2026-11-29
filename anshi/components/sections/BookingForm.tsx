"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { services, site } from "@/config/site";
import { enquirySchema, serviceOptions, type Enquiry } from "@/lib/validations";
import { enquiryMessage, generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { ease } from "@/lib/motion";

const field = "mt-1 block min-h-12 w-full border-0 border-b border-ink/35 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/40 focus:border-btn focus:outline-none focus:ring-0 aria-[invalid=true]:border-[#9B2C1F]";
const label = "text-[11px] font-medium uppercase tracking-[0.25em] text-gold";
const ap = (id: string, err?: string) => ({ "aria-invalid": !!err, "aria-describedby": err ? `${id}-err` : undefined });
function Err({ id, m }: { id: string; m?: string }) {
  return <AnimatePresence>{m && <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 text-sm text-[#9B2C1F]">{m}</motion.p>}</AnimatePresence>;
}

export default function BookingForm() {
  const params = useSearchParams();
  const preset = services.find((s) => s.slug === params.get("service"))?.title as Enquiry["service"] | undefined;
  const [done, setDone] = useState<{ data: Enquiry; stored: boolean } | null>(null);
  const [err, setErr] = useState("");
  const [min, setMin] = useState<string>();
  const top = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema), defaultValues: preset ? { service: preset } : undefined });
  useEffect(() => { const d = new Date(); setMin(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`); }, []);
  const onSubmit = async (d: Enquiry) => {
    setErr("");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error();
      const j = await r.json();
      setDone({ data: d, stored: !!j.stored });
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch { setErr("We could not send your enquiry. Please try again in a moment."); }
  };
  const msg = done ? enquiryMessage(done.data) : generalMessage;
  const wa = whatsappUrl(msg);
  const mail = site.email ? `mailto:${site.email}?subject=${encodeURIComponent("Booking enquiry")}&body=${encodeURIComponent(msg)}` : null;
  return (
    <div ref={top} className="scroll-mt-28">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="border border-accent/40 p-8 md:p-10">
            <h3 className="font-display text-3xl text-gold md:text-4xl">{done.stored ? `Thank you, ${done.data.name.split(" ")[0]}.` : "Your details are ready."}</h3>
            <p className="lead mt-4 text-ink/85">{done.stored ? "Your enquiry has been received. We will get back to you to confirm availability. You can also continue the conversation directly if you prefer." : wa || mail ? "One last step: send your details to us to complete your enquiry. Your message is prefilled." : "Your details are valid, but this site is not yet connected to a booking inbox. Please contact the studio directly."}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              {wa && <Button href={wa} variant={done.stored ? "secondary" : "primary"}>{done.stored ? "Continue on WhatsApp" : "Send on WhatsApp"}</Button>}
              {mail && <Button href={mail} variant={wa ? "secondary" : "primary"}>Send by email</Button>}
              <Button variant="secondary" arrow={false} onClick={() => setDone(null)}>New enquiry</Button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-label="Booking enquiry form">
            <div className="sm:col-span-2"><label className={label} htmlFor="name">Full name <span aria-hidden>*</span></label><input id="name" autoComplete="name" required className={field} {...ap("name", errors.name?.message)} {...register("name")} /><Err id="name" m={errors.name?.message} /></div>
            <div><label className={label} htmlFor="phone">Phone number <span aria-hidden>*</span></label><input id="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} {...ap("phone", errors.phone?.message)} {...register("phone")} /><Err id="phone" m={errors.phone?.message} /></div>
            <div><label className={label} htmlFor="email">Email (optional)</label><input id="email" type="email" autoComplete="email" className={field} {...ap("email", errors.email?.message)} {...register("email")} /><Err id="email" m={errors.email?.message} /></div>
            <div><label className={label} htmlFor="service">Makeup service <span aria-hidden>*</span></label>
              <select id="service" required defaultValue={preset ?? ""} className={`${field} [&>option]:text-ink`} {...ap("service", errors.service?.message)} {...register("service")}><option value="" disabled>Select a service</option>{serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}</select><Err id="service" m={errors.service?.message} /></div>
            <div><label className={label} htmlFor="date">Event date <span aria-hidden>*</span></label><input id="date" type="date" min={min} required className={`${field} `} {...ap("date", errors.date?.message)} {...register("date")} /><Err id="date" m={errors.date?.message} /></div>
            <div className="sm:col-span-2"><label className={label} htmlFor="location">Event location <span aria-hidden>*</span></label><input id="location" autoComplete="off" required className={field} {...ap("location", errors.location?.message)} {...register("location")} /><Err id="location" m={errors.location?.message} /></div>
            <div className="sm:col-span-2"><label className={label} htmlFor="notes">Additional requirements</label><textarea id="notes" rows={3} className={field} {...ap("notes", errors.notes?.message)} {...register("notes")} /><Err id="notes" m={errors.notes?.message} /></div>
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Leave this empty<input tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>
            {err && <p role="alert" className="text-sm text-[#9B2C1F] sm:col-span-2">{err}</p>}
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row">
              <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting}>{isSubmitting ? (<><Loader2 className="animate-spin" size={16} aria-hidden /> Sending</>) : "Send enquiry"}</Button>
            </div>
            <p className="text-xs text-ink/65 sm:col-span-2">Fields marked * are required. See our <a className="underline hover:text-gold" href="/privacy">Privacy Policy</a>.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
