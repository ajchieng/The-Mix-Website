"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";

const schools = ["Harvard", "Berklee", "Babson", "Northeastern", "Emerson", "Other"];
const areaOptions = [
  "Artist",
  "Songwriter",
  "Producer",
  "Music business / strategy",
  "Media / content",
  "Other",
];
const graduationYears = Array.from({ length: 16 }, (_, index) => String(2025 + index));

type FormState = {
  fullName: string;
  email: string;
  school: string;
  graduationYear: string;
  areas: string[];
  links: string;
  motivation: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialFormState: FormState = {
  fullName: "",
  email: "",
  school: "",
  graduationYear: "",
  areas: [],
  links: "",
  motivation: "",
  website: "",
};

function validateForm(formState: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const fullName = formState.fullName.trim();
  const email = formState.email.trim();
  const motivation = formState.motivation.trim();

  if (fullName.length < 2) {
    errors.fullName = "Enter your full name.";
  } else if (fullName.length > 120) {
    errors.fullName = "Keep your name under 120 characters.";
  }

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!schools.includes(formState.school)) {
    errors.school = "Choose your school.";
  }

  if (!graduationYears.includes(formState.graduationYear)) {
    errors.graduationYear = "Choose your graduation year.";
  }

  if (formState.areas.length === 0) {
    errors.areas = "Choose at least one area.";
  }

  if (formState.links.trim().length > 1000) {
    errors.links = "Keep your links under 1,000 characters.";
  }

  if (motivation.length < 50) {
    errors.motivation = "Tell us a little more — use at least 50 characters.";
  } else if (motivation.length > 2000) {
    errors.motivation = "Keep your response under 2,000 characters.";
  }

  return errors;
}

export function MembershipApplicationForm() {
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const summaryRef = useRef<HTMLDivElement | null>(null);

  function updateField(field: keyof FormState, value: string | string[]) {
    setFormState((previous) => ({ ...previous, [field]: value }));
    setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function toggleArea(area: string) {
    const nextAreas = formState.areas.includes(area)
      ? formState.areas.filter((item) => item !== area)
      : [...formState.areas, area];
    updateField("areas", nextAreas);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const errors = validateForm(formState);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setFeedback("Review the highlighted fields and submit again.");
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    setFeedback("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/membership-application", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formState,
          graduationYear: Number(formState.graduationYear),
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        setFieldErrors(payload.fieldErrors ?? {});
        throw new Error(payload.error ?? "Unable to submit right now.");
      }

      setStatus("success");
      setFormState(initialFormState);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to submit right now.");
      window.requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  if (status === "success") {
    return (
      <div className="mix-form-success" role="status">
        <p className="mix-form-success-mark" aria-hidden="true">
          ✓
        </p>
        <h2 className="mix-card-title">Application received.</h2>
        <p className="mix-copy">
          Thanks for putting yourself forward. The team reads every application and will
          email selected applicants about a short second-round interview.
        </p>
        <Link href="/events/gallery" className="mix-inline-link">
          See what The Mix has been building
        </Link>
      </div>
    );
  }

  return (
    <form className="mix-form mix-application-form" onSubmit={onSubmit} noValidate>
      <div className="mix-form-intro">
        <h2 className="mix-card-title">Membership application</h2>
        <p className="mix-copy">
          No prior industry experience is required. Tell us what you care about and how
          you want to contribute.
        </p>
        <p className="mix-form-note">Fields marked “Required” must be completed.</p>
      </div>

      {status === "error" && feedback ? (
        <div ref={summaryRef} className="mix-form-summary" role="alert" tabIndex={-1}>
          <strong>There’s a problem with your application.</strong>
          <span>{feedback}</span>
        </div>
      ) : null}

      <div className="mix-form-grid">
        <label className="mix-form-field">
          <span className="mix-form-label">
            Full name <span className="mix-form-required">Required</span>
          </span>
          <input
            className="mix-form-input"
            name="fullName"
            value={formState.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            autoComplete="name"
            maxLength={120}
            required
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "application-name-error" : undefined}
          />
          {fieldErrors.fullName ? (
            <span id="application-name-error" className="mix-form-field-error">
              {fieldErrors.fullName}
            </span>
          ) : null}
        </label>

        <label className="mix-form-field">
          <span className="mix-form-label">
            Email <span className="mix-form-required">Required</span>
          </span>
          <input
            className="mix-form-input"
            type="email"
            name="email"
            value={formState.email}
            onChange={(event) => updateField("email", event.target.value)}
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "application-email-error" : undefined}
          />
          {fieldErrors.email ? (
            <span id="application-email-error" className="mix-form-field-error">
              {fieldErrors.email}
            </span>
          ) : null}
        </label>

        <label className="mix-form-field">
          <span className="mix-form-label">
            School <span className="mix-form-required">Required</span>
          </span>
          <select
            className="mix-form-input"
            name="school"
            value={formState.school}
            onChange={(event) => updateField("school", event.target.value)}
            required
            aria-invalid={Boolean(fieldErrors.school)}
            aria-describedby={fieldErrors.school ? "application-school-error" : undefined}
          >
            <option value="">Choose a school</option>
            {schools.map((school) => (
              <option key={school} value={school}>
                {school}
              </option>
            ))}
          </select>
          {fieldErrors.school ? (
            <span id="application-school-error" className="mix-form-field-error">
              {fieldErrors.school}
            </span>
          ) : null}
        </label>

        <label className="mix-form-field">
          <span className="mix-form-label">
            Graduation year <span className="mix-form-required">Required</span>
          </span>
          <select
            className="mix-form-input"
            name="graduationYear"
            value={formState.graduationYear}
            onChange={(event) => updateField("graduationYear", event.target.value)}
            required
            aria-invalid={Boolean(fieldErrors.graduationYear)}
            aria-describedby={
              fieldErrors.graduationYear ? "application-year-error" : undefined
            }
          >
            <option value="">Choose a year</option>
            {graduationYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          {fieldErrors.graduationYear ? (
            <span id="application-year-error" className="mix-form-field-error">
              {fieldErrors.graduationYear}
            </span>
          ) : null}
        </label>
      </div>

      <fieldset
        className="mix-form-fieldset"
        aria-invalid={Boolean(fieldErrors.areas)}
        aria-describedby={fieldErrors.areas ? "application-areas-error" : undefined}
      >
        <legend className="mix-form-label">
          What do you work on? <span className="mix-form-required">Required</span>
        </legend>
        <p className="mix-form-help">Choose every area that fits.</p>
        <div className="mix-form-check-grid">
          {areaOptions.map((area) => (
            <label key={area} className="mix-form-check">
              <input
                type="checkbox"
                name="areas"
                value={area}
                checked={formState.areas.includes(area)}
                onChange={() => toggleArea(area)}
              />
              <span>{area}</span>
            </label>
          ))}
        </div>
        {fieldErrors.areas ? (
          <span id="application-areas-error" className="mix-form-field-error">
            {fieldErrors.areas}
          </span>
        ) : null}
      </fieldset>

      <label className="mix-form-field">
        <span className="mix-form-label">
          Work or social links <span className="mix-form-optional">Optional</span>
        </span>
        <textarea
          className="mix-form-input mix-form-textarea mix-form-textarea-short"
          name="links"
          value={formState.links}
          onChange={(event) => updateField("links", event.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="Music, portfolio, LinkedIn, Instagram — one per line is great."
          aria-invalid={Boolean(fieldErrors.links)}
          aria-describedby={fieldErrors.links ? "application-links-error" : undefined}
        />
        {fieldErrors.links ? (
          <span id="application-links-error" className="mix-form-field-error">
            {fieldErrors.links}
          </span>
        ) : null}
      </label>

      <label className="mix-form-field">
        <span className="mix-form-label">
          Why The Mix? <span className="mix-form-required">Required</span>
        </span>
        <span className="mix-form-help">
          What do you hope to build, learn, or contribute? 50–2,000 characters.
        </span>
        <textarea
          className="mix-form-input mix-form-textarea"
          name="motivation"
          value={formState.motivation}
          onChange={(event) => updateField("motivation", event.target.value)}
          rows={7}
          minLength={50}
          maxLength={2000}
          required
          aria-invalid={Boolean(fieldErrors.motivation)}
          aria-describedby={
            fieldErrors.motivation ? "application-motivation-error" : undefined
          }
        />
        <span className="mix-form-count">{formState.motivation.length} / 2,000</span>
        {fieldErrors.motivation ? (
          <span id="application-motivation-error" className="mix-form-field-error">
            {fieldErrors.motivation}
          </span>
        ) : null}
      </label>

      <label className="mix-honeypot" aria-hidden="true">
        <span>Website</span>
        <input
          type="text"
          name="website"
          value={formState.website}
          onChange={(event) => updateField("website", event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      <button className="mix-button-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}
