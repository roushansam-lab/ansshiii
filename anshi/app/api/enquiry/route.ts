import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (body?.website) return NextResponse.json({ ok: true, stored: false }); // honeypot: silently drop bots
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Invalid enquiry" }, { status: 400 });
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env; // server-only secrets
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({ ok: true, stored: false });
  const { website: _w, ...row } = parsed.data;
  void _w;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
    method: "POST",
    headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ ...row, email: row.email || null }),
  });
  if (!res.ok) return NextResponse.json({ ok: false, error: "Could not save enquiry" }, { status: 502 });
  return NextResponse.json({ ok: true, stored: true });
}
