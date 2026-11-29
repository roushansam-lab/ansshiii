import fs from "fs";
import path from "path";

/** Any file in public/images named like a placeholder (hero-1.jpg, p3.webp, portrait.png ...) automatically replaces it. */
const dir = path.join(process.cwd(), "public", "images");
const map = {};
if (fs.existsSync(dir)) {
  for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(jpe?g|png|webp|avif)$/i);
    if (m) map[m[1]] = `/images/${f}`;
  }
}
/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_IMAGE_MAP: JSON.stringify(map) },
  images: { dangerouslyAllowSVG: true, contentDispositionType: "attachment", contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;", formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
};
export default nextConfig;
