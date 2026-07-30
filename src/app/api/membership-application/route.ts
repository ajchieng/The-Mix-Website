import { NextResponse } from "next/server";

import { createSupabaseAdminClient } from "@/lib/supabase/server";

const schools = new Set(["Harvard", "Berklee", "Babson", "Northeastern", "Emerson", "Other"]);
const areas = new Set([
  "Artist",
  "Songwriter",
  "Producer",
  "Music business / strategy",
  "Media / content",
  "Other",
]);

type ApplicationPayload = {
  fullName?: string;
  email?: string;
  school?: string;
  graduationYear?: number;
  areas?: string[];
  links?: string;
  motivation?: string;
  website?: string;
};

type FieldErrors = Partial<Record<keyof ApplicationPayload, string>>;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const MAX_BODY_BYTES = 8192;
const RATE_LIMIT_WINDOW_MS = 30 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 4;

const rateLimitGlobal = globalThis as typeof globalThis & {
  __mixMembershipRateLimits?: Map<string, RateLimitEntry>;
};

const rateLimitStore =
  rateLimitGlobal.__mixMembershipRateLimits ??
  (rateLimitGlobal.__mixMembershipRateLimits = new Map<string, RateLimitEntry>());

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(clientKey: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(clientKey);

  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_ATTEMPTS;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Application is too large." }, { status: 413 });
    }

    if (isRateLimited(getClientKey(request))) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again later." },
        { status: 429 },
      );
    }

    let body: ApplicationPayload;
    try {
      body = (await request.json()) as ApplicationPayload;
    } catch {
      return NextResponse.json(
        { error: "Please send a valid JSON application." },
        { status: 400 },
      );
    }

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const school = body.school?.trim() ?? "";
    const graduationYear = body.graduationYear;
    const selectedAreas = Array.isArray(body.areas)
      ? [...new Set(body.areas.map((area) => area.trim()))]
      : [];
    const links = body.links?.trim() ?? "";
    const motivation = body.motivation?.trim() ?? "";
    const website = body.website?.trim() ?? "";

    if (website) {
      return NextResponse.json({ ok: true });
    }

    const fieldErrors: FieldErrors = {};

    if (fullName.length < 2 || fullName.length > 120) {
      fieldErrors.fullName = "Enter your full name.";
    }
    if (!email || email.length > 254 || !isValidEmail(email)) {
      fieldErrors.email = "Enter a valid email address.";
    }
    if (!schools.has(school)) {
      fieldErrors.school = "Choose your school.";
    }
    if (
      !Number.isInteger(graduationYear) ||
      (graduationYear as number) < 2025 ||
      (graduationYear as number) > 2040
    ) {
      fieldErrors.graduationYear = "Choose a valid graduation year.";
    }
    if (
      selectedAreas.length === 0 ||
      selectedAreas.length > areas.size ||
      selectedAreas.some((area) => !areas.has(area))
    ) {
      fieldErrors.areas = "Choose at least one valid area.";
    }
    if (links.length > 1000) {
      fieldErrors.links = "Keep your links under 1,000 characters.";
    }
    if (motivation.length < 50 || motivation.length > 2000) {
      fieldErrors.motivation = "Use between 50 and 2,000 characters.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: "Review the highlighted fields and submit again.", fieldErrors },
        { status: 400 },
      );
    }

    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("membership_applications").insert({
      full_name: fullName,
      email,
      school,
      graduation_year: graduationYear,
      areas: selectedAreas,
      links: links || null,
      motivation,
    });

    if (error) {
      console.error("[membership-application-error]", error);
      return NextResponse.json(
        { error: "Unable to submit right now. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[membership-application-exception]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
