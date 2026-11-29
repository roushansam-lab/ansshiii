import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export default function ContactInfo() {
  const wa = whatsappUrl(generalMessage);
  const rows = [
    wa && { Icon: MessageCircle, label: "WhatsApp", value: "Message us", href: wa },
    site.email && { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    site.instagramUrl && { Icon: Instagram, label: "Instagram", value: "Follow our work", href: site.instagramUrl },
    site.location && { Icon: MapPin, label: "Studio", value: site.location, href: undefined },
  ].filter(Boolean) as { Icon: typeof Mail; label: string; value: string; href?: string }[];
  return (
    <div>
      <p className="lead max-w-sm text-ink/80">Share a few details and we will respond to confirm availability and next steps.</p>
      {rows.length > 0 && (
        <ul className="mt-10 space-y-6">
          {rows.map(({ Icon, label, value, href }) => {
            const body = (<><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/50 text-gold transition-colors group-hover:bg-accent group-hover:text-ink"><Icon size={18} aria-hidden /></span>
              <span><span className="eyebrow block">{label}</span><span className="mt-1 block text-ink">{value}</span></span></>);
            return <li key={label}>{href ? <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="group flex items-center gap-4">{body}</a> : <div className="flex items-center gap-4">{body}</div>}</li>;
          })}
        </ul>
      )}
    </div>
  );
}
