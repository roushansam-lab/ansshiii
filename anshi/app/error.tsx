"use client";
import Button from "@/components/ui/Button";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="grid min-h-[100svh] place-items-center bg-sub px-5 text-center text-ink">
      <div><p className="eyebrow">Something went wrong</p><h1 className="h-section mt-4">Please try again.</h1><div className="mt-10"><Button onClick={reset} arrow={false}>Retry</Button></div></div>
    </section>
  );
}
