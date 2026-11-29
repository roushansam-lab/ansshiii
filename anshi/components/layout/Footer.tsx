import Link from "next/link";
import { services, site } from "@/config/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export default function Footer() {
  const wa = whatsappUrl(generalMessage);
  const link = "text-sm text-ink/75 transition-colors hover:text-gold";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <footer className="relative overflow-hidden bg-sub text-ink">
      <div className="wrap section pb-10">
        <p className="select-none font-display text-[clamp(4rem,16vw,14rem)] font-light leading-[0.85] text-ink/[0.06]" aria-hidden>Anshi</p>
        <div className="mt-[-1rem] grid gap-12 md:grid-cols-12 md:mt-[-2.5rem]">
          <div className="md:col-span-5"><p className="font-display text-3xl">Anshi <span className="text-gold">Makeup Studio</span></p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/75">{site.tagline}. Artistry designed around your individuality and your most unforgettable occasions.</p></div>
          <div className="md:col-span-2"><p className="eyebrow mb-4">Explore</p><ul className="space-y-3">{site.nav.map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}</ul></div>
          <div className="md:col-span-2"><p className="eyebrow mb-4">Services</p><ul className="space-y-3">{services.map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
          <div className="md:col-span-3"><p className="eyebrow mb-4">Contact</p><ul className="space-y-3">
            <li><Link className={link} href="/contact">Book a session</Link></li>
            {wa && <li><a className={link} href={wa} {...ext}>WhatsApp</a></li>}
            {site.instagramUrl && <li><a className={link} href={site.instagramUrl} {...ext}>Instagram</a></li>}
            {site.email && <li><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.location && <li className="text-sm text-ink/75">{site.location}</li>}</ul></div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-ink/15 pt-6 text-xs text-ink/65 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex gap-6"><Link className="hover:text-gold" href="/privacy">Privacy Policy</Link><Link className="hover:text-gold" href="/terms">Terms &amp; Conditions</Link></p>
          <p>Hero carousel by <a className="underline hover:text-gold" href="https://skiper-ui.com" {...ext}>Skiper UI</a></p>
        </div>
      </div>
    </footer>
  );
}
