import Button from "@/components/ui/Button";
export default function NotFound() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-sub px-5 text-center text-ink">
      <div><p className="eyebrow">404</p><h1 className="h-section mt-4">This page has slipped away.</h1>
        <p className="lead mx-auto mt-6 max-w-md text-ink/80">The page you are looking for does not exist or has moved.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"><Button href="/">Return home</Button><Button href="/portfolio" variant="secondary">View portfolio</Button></div></div>
    </section>
  );
}
