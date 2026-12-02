import { createHash } from "node:crypto";
import { z } from "zod";
import { appendTeamInterest } from "@/lib/member-admin/sheets";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  email: z.email("Enter a valid email address.").max(254),
  profile: z.union([z.literal(""), z.url("Enter a valid web address, including https://.").max(500)]),
  interests: z.array(z.enum(["venture", "media", "community", "other"], "Choose an area from the list.")).min(1, "Choose at least one area you’re interested in.").max(4),
  about: z.string().trim().min(1, "Tell us a little about yourself.").max(2400),
  curious: z.string().trim().min(1, "Tell us what you’re curious about at the moment.").max(2400),
  contribute: z.string().trim().min(1, "Tell us what you’d love to explore, create or contribute.").max(2400),
  built: z.string().trim().max(2400),
  website: z.string().max(500).optional(),
});

const attempts = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;

function isSameBrowserOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const requestHost = forwardedHost || request.headers.get("host") || new URL(request.url).host;
    return new URL(origin).host.toLowerCase() === requestHost.toLowerCase();
  } catch {
    return false;
  }
}

function isRateLimited(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = forwarded || "unknown";
  const key = createHash("sha256").update(address).digest("hex");
  const now = Date.now();
  const recent = (attempts.get(key) || []).filter((time) => time > now - WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS) {
    attempts.set(key, recent);
    return true;
  }
  attempts.set(key, [...recent, now]);
  if (attempts.size > 5000) {
    for (const [candidate, times] of attempts) {
      if (!times.some((time) => time > now - WINDOW_MS)) attempts.delete(candidate);
    }
  }
  return false;
}

export async function POST(request: Request) {
  if (!isSameBrowserOrigin(request)) return Response.json({ error: "This request could not be verified. Refresh the page and try again." }, { status: 403 });
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_000) return Response.json({ error: "Your response is too long. Please shorten it and try again." }, { status: 413 });

  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "We couldn’t read your response. Please try again." }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message || "Check the form and try again." }, { status: 400 });

  // The hidden field filters basic bots while giving them no indication of the check.
  if (parsed.data.website) return Response.json({ received: true }, { status: 201 });
  if (isRateLimited(request)) return Response.json({ error: "Please wait a little before sending another response." }, { status: 429 });

  if (!process.env.GOOGLE_TEAM_INTERESTS_SPREADSHEET_ID?.trim()) {
    return Response.json({ error: "The interest form is not ready to receive responses yet. Please contact Pivotech on LinkedIn instead." }, { status: 503 });
  }

  const submission = {
    name: parsed.data.name,
    email: parsed.data.email,
    profile: parsed.data.profile,
    interests: [...new Set(parsed.data.interests)].join(", "),
    about: parsed.data.about,
    curious: parsed.data.curious,
    contribute: parsed.data.contribute,
    built: parsed.data.built,
  };
  try {
    await appendTeamInterest(submission);
    return Response.json({ received: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "We couldn’t save your response just now. Please try again later or contact Pivotech on LinkedIn." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
