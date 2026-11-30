import { NextResponse } from "next/server";
import { clientIp, jsonError, parseJson } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { waitlistSchema } from "@/lib/validation";
import { addToWaitlist } from "@/lib/waitlist";
import { notifyWaitlistSignup } from "@/lib/waitlist-notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** POST /api/waitlist – landing page sign-ups. */
export async function POST(request: Request) {
  if (!rateLimit(`waitlist:${clientIp(request)}`, 5, 60_000).ok) {
    return jsonError(429, "Too many attempts, please try again in a minute");
  }
  const parsed = await parseJson(request, waitlistSchema);
  if (!parsed.ok) return parsed.response;

  // Honeypot filled: pretend success, store nothing.
  if (parsed.data.hp_field) return NextResponse.json({ ok: true, created: true }, { status: 201 });

  // addToWaitlist only resolves once the entry is stored (Supabase or the logged fallback).
  try {
    const result = await addToWaitlist(parsed.data);
    notifyWaitlistSignup(parsed.data, result.created, { referer: request.headers.get("referer") }).catch((e) =>
      console.error("[waitlist] notify:", e instanceof Error ? e.message : e),
    );
    return NextResponse.json({ ok: true, created: result.created }, { status: result.created ? 201 : 200 });
  } catch (e) {
    console.error("[waitlist] sign-up not saved:", e instanceof Error ? e.message : e);
    return jsonError(500, "Could not save your sign-up, please try again");
  }
}
