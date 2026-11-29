# Anshi Makeup Studio: multi-page website

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · Swiper · React Hook Form + Zod

## Pages
`/` Home · `/about` · `/services` · `/services/bridal|celebrity|party` · `/portfolio` · `/contact` (booking form) · `/privacy` · `/terms` · custom 404 · sitemap · robots · generated social-share image

## Run
    npm install
    cp .env.example .env.local     # fill in values (see below)
    npm run dev                    # http://localhost:3000
    npm run build && npm start     # production check

## Going live checklist
1. **Photos:** put files in `public/images/` named exactly like the slots: `hero-1`…`hero-6`, `portrait`, `service-bridal|celebrity|party`, `bridal-wide`, `p1`…`p8`, `ig1`…`ig6`, and optionally `before` + `after` (same client, with permission). Extensions: jpg, jpeg, png, webp or avif. They replace placeholders automatically at the next build. Recommended: 1600px+ on the long edge, portrait 4:5 for most.
2. **Environment variables** (Vercel → Settings → Environment Variables): `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LOCATION`, `NEXT_PUBLIC_SITE_URL`. Anything left empty is simply hidden from the site; nothing is invented.
3. **Receive enquiries:** configure WhatsApp and/or email (the form hands the prefilled enquiry over), and/or Supabase (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, server-only):
       create table enquiries (id bigint generated always as identity primary key, created_at timestamptz default now(),
         name text, phone text, email text, service text, date text, location text, notes text);
       alter table enquiries enable row level security;
4. **Content:** edit `config/site.ts` for credentials, real testimonials (the section appears once one exists), services copy and FAQs.
5. **Legal:** `/privacy` and `/terms` are sensible starting templates. Have them reviewed before launch.
6. Deploy: push to GitHub, import in Vercel, add the env vars, redeploy.

## Theme
Colours live in `tailwind.config.ts` and `app/globals.css`:
main background `#F8F4ED` (`bg-main`) · secondary background `#E8DCCB` (`bg-sub`) · primary accent `#C5A46D` (`accent`) · buttons `#A88756` (`bg-btn`) · typography `#29231F` (`text-ink`).
`gold` (`#7F6232`) is a darker shade of the accent used only for small accent text, because `#C5A46D` is too pale to read on cream (WCAG AA).

## Credit
Hero carousel adapted from Skiper 48 (Skiper UI). The free licence requires attribution, kept in the footer and component header.
