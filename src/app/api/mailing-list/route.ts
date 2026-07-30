import { NextResponse } from "next/server";

import { createSupabaseAdminClient } from "@/lib/supabase/server";

type MailingListPayload = {
  email?: string;
  school?: string;
  website?: string;
};

type FieldErrors = {
  email?: string;
  school?: string;
};

const MAX_BODY_BYTES = 4096;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const MAX_SCHOOL_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitGlobal = globalThis as typeof globalThis & {
  __mixMailingListRateLimits?: Map<string, RateLimitEntry>;
};

const rateLimitStore =
  rateLimitGlobal.__mixMailingListRateLimits ??
  (rateLimitGlobal.__mixMailingListRateLimits = new Map<string, RateLimitEntry>());

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Submission is too large." }, { status: 413 });
    }

    if (isRateLimited(getClientKey(request))) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again later." },
        { status: 429 },
      );
    }

    let body: MailingListPayload;

    try {
      body = (await request.json()) as MailingListPayload;
    } catch {
      return NextResponse.json(
        { error: "Please send a valid JSON submission." },
        { status: 400 },
      );
    }

    const email = body.email?.trim().toLowerCase() ?? "";
    const school = body.school?.trim() ?? "";
    const website = body.website?.trim() ?? "";

    if (website) {
      return NextResponse.json({ ok: true });
    }

    const fieldErrors: FieldErrors = {};
    if (!email) {
      fieldErrors.email = "Enter your email address.";
    } else if (email.length > MAX_EMAIL_LENGTH || !isValidEmail(email)) {
      fieldErrors.email = "Enter a valid email address.";
    }

    if (school.length > MAX_SCHOOL_LENGTH) {
      fieldErrors.school = "Keep the school or organisation under 120 characters.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: "Check the highlighted fields and try again.", fieldErrors },
        { status: 400 },
      );
    }

    const supabase = createSupabaseAdminClient();
    const { error } = await supabase
      .from("mailing_list_submissions")
      .upsert(
        {
          email,
          school: school || null,
          message: null,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "email",
        },
      );

    if (error) {
      console.error("[mailing-list-submission-error]", error);
      return NextResponse.json(
        { error: "Unable to join right now. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[mailing-list-submission-exception]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
