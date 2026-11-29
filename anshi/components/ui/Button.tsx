import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { href?: string; onClick?: () => void; variant?: "primary" | "secondary" | "ink"; children: React.ReactNode; className?: string; type?: "button" | "submit"; disabled?: boolean; arrow?: boolean };
const styles = {
  primary: "border-btn bg-btn text-ink hover:border-accent hover:bg-accent",
  secondary: "border-ink/40 text-ink hover:bg-ink hover:text-main",
  ink: "border-ink bg-ink text-main hover:border-btn hover:bg-btn hover:text-ink",
};
export default function Button({ href, onClick, variant = "primary", children, className, type = "button", disabled, arrow = true }: Props) {
  const cls = cn("group inline-flex min-h-14 items-center justify-center gap-3 rounded-[3px] border px-8 text-center text-[12px] font-semibold uppercase tracking-[0.2em] transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.98]", disabled && "pointer-events-none opacity-50", styles[variant], className);
  const inner = (<>{children}{arrow && <ArrowRight size={16} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}</>);
  if (href && !disabled) {
    if (/^(https?:|mailto:|tel:)/.test(href)) return <a href={href} className={cls} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{inner}</a>;
    return <Link href={href} className={cls}>{inner}</Link>;
  }
  return <button type={type} onClick={onClick} disabled={disabled || (!!href && !onClick && type !== "submit")} className={cls}>{inner}</button>;
}
