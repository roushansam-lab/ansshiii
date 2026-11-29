/** Single source of truth for brand details. Edit here; nothing else needs touching. */
export const site = {
  name: "Anshi Makeup Studio",
  tagline: "Luxury bridal, celebrity & occasion makeup artistry",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://anshi-roan.vercel.app",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "", // digits with country code, e.g. 919XXXXXXXXX
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  location: process.env.NEXT_PUBLIC_LOCATION ?? "",
  /** Shown on the About page when filled, e.g. ["8 years of professional experience", "Certified by ..."]. Leave empty if not supplied. */
  credentials: [] as string[],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],
};

/**
 * Images: drop a file named exactly like the key into /public/images (e.g. hero-1.jpg, p3.webp, portrait.png)
 * and it replaces the placeholder automatically at the next build. No code changes needed.
 */
const imageMap: Record<string, string> = JSON.parse(process.env.NEXT_PUBLIC_IMAGE_MAP || "{}");
export const img = (name: string) => imageMap[name] ?? `/images/placeholder/${name}.svg`;
export const hasImage = (name: string) => name in imageMap;

export const heroImages = [1, 2, 3, 4, 5, 6].map((n) => ({ src: img(`hero-${n}`), alt: `Featured makeup look ${n} by ${site.name}` }));

export type ServiceSlug = "bridal" | "celebrity" | "party";
export const services: {
  slug: ServiceSlug; title: string; short: string; image: string; intro: string[]; includes: string[]; idealFor: string[]; label: string;
}[] = [
  { slug: "bridal", title: "Bridal Makeup", label: "For the bride", image: img("service-bridal"),
    short: "Considered, camera-ready bridal looks designed around your outfit, jewellery and ceremony.",
    intro: ["Your wedding look should feel like you on the most photographed day of your life. Every bridal look begins with a conversation about the ceremony, your outfit and jewellery, the lighting, and the way you want to feel.", "From there, the look is designed around your features and skin tone, never copied from a template."],
    includes: ["A consultation to understand your outfit, jewellery and ceremony", "A look designed around your features and skin tone", "Skin preparation and application on the day, timed to your schedule", "Guidance on keeping the look fresh through the celebrations"],
    idealFor: ["Wedding day and ceremony looks", "Engagement and pre-wedding events", "Reception and sangeet looks"] },
  { slug: "celebrity", title: "Celebrity Makeup", label: "For the camera", image: img("service-celebrity"),
    short: "Polished editorial and red-carpet style makeup for shoots, appearances and public events.",
    intro: ["Makeup for the camera is different from makeup for the room. Celebrity and editorial looks are built to hold up under studio lighting, close-up photography and long schedules.", "We work with you, your stylist and your team to match the creative direction of the day."],
    includes: ["Look planning alongside your stylist or creative team", "A finish suited to photography, video and live lighting", "Application on set or at your venue", "Flexible timing around call sheets and appearances"],
    idealFor: ["Photo and video shoots", "Public appearances and events", "Editorial and campaign work"] },
  { slug: "party", title: "Party & Occasion Makeup", label: "For every occasion", image: img("service-party"),
    short: "Refined looks for engagements, receptions, parties and every occasion that matters.",
    intro: ["Not every important evening is a wedding. For parties, family functions and milestone celebrations, you deserve a look that is polished, comfortable and unmistakably yours.", "Tell us about the occasion and your outfit and we will shape a look that suits both."],
    includes: ["A short consultation on the occasion and your outfit", "A look from soft and natural to full glamour", "Application timed to your event", "Advice on products and finishes that suit your skin"],
    idealFor: ["Parties and receptions", "Family functions and festivals", "Graduations, anniversaries and milestones"] },
];

export type Category = ServiceSlug;
export type PortfolioItem = { src: string; alt: string; category: Category; ratio: string };
export const categoryName: Record<Category, string> = { bridal: "Bridal", celebrity: "Celebrity", party: "Party & Occasion" };
export const portfolio: PortfolioItem[] = [
  { src: img("p1"), alt: "Bridal makeup look", category: "bridal", ratio: "aspect-[4/5]" },
  { src: img("p2"), alt: "Celebrity makeup look", category: "celebrity", ratio: "aspect-[3/2]" },
  { src: img("p3"), alt: "Party makeup look", category: "party", ratio: "aspect-[3/4]" },
  { src: img("p4"), alt: "Bridal makeup look", category: "bridal", ratio: "aspect-[4/5]" },
  { src: img("p5"), alt: "Bridal makeup detail", category: "bridal", ratio: "aspect-[3/2]" },
  { src: img("p6"), alt: "Celebrity makeup look", category: "celebrity", ratio: "aspect-[3/4]" },
  { src: img("p7"), alt: "Party makeup look", category: "party", ratio: "aspect-[4/5]" },
  { src: img("p8"), alt: "Party makeup look", category: "party", ratio: "aspect-[3/2]" },
];

/** Shown only when BOTH real photos (before.jpg + after.jpg in /public/images) exist. Must be the same client, with permission. */
export const transformation = { before: { src: img("before"), alt: "Client before makeup" }, after: { src: img("after"), alt: "Same client after makeup" } };

export const processSteps = [
  { n: "01", title: "Consultation", text: "We discuss the occasion, your outfit, your preferences and the look you have in mind." },
  { n: "02", title: "Skin Preparation", text: "Your skin is prepared with products chosen to suit you, forming the base for the application." },
  { n: "03", title: "Personalized Makeup Artistry", text: "Each look is built around your features, tone and personal style, never a template." },
  { n: "04", title: "The Final Look", text: "A final review in natural light so you leave feeling like yourself, only more polished." },
];

/** Add real, authorised reviews here. The section appears automatically once at least one exists. */
export const testimonials: { name: string; event: string; text: string }[] = [];

export const faqs = [
  { q: "How do I book?", a: "Send an enquiry through the contact form or message us on WhatsApp with your date, location and the service you need. We will confirm availability and next steps." },
  { q: "How early should I enquire?", a: "As soon as your date is confirmed. Popular dates, especially in wedding season, can fill up well in advance." },
  { q: "Can I share reference looks?", a: "Yes. Bring or send any inspiration you like, along with your outfit and jewellery details. It helps us design a look that fits the whole picture." },
  { q: "How is pricing decided?", a: "Pricing depends on the service, the occasion and any travel involved. It is shared once we understand your requirements." },
];

export const instagramImages = [1, 2, 3, 4, 5, 6].map((n) => ({ src: img(`ig${n}`), alt: `Instagram post ${n} from ${site.name}` }));
