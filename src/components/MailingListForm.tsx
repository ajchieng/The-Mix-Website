"use client";

import { FormEvent, useState } from "react";

type FormState = {
  email: string;
  school: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialFormState: FormState = {
  email: "",
  school: "",
  website: "",
};

function validateForm(formState: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const email = formState.email.trim();

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (formState.school.trim().length > 120) {
    errors.school = "Keep the school or organisation under 120 characters.";
  }

  return errors;
}

export function MailingListForm() {
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const errors = validateForm(formState);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setFeedback("Check the highlighted field and try again.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/mailing-list", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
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
      setFeedback("You’re on the list. The next announcement will land in your inbox.");
      setFormState(initialFormState);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to submit right now.");
    }
  }

  function updateField(field: keyof FormState, value: string) {
    setFormState((previous) => ({ ...previous, [field]: value }));
    setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  return (
    <form className="mix-form" onSubmit={onSubmit} noValidate>
      {status === "error" && feedback ? (
        <div className="mix-form-summary" role="alert">
          <strong>There’s a problem with your submission.</strong>
          <span>{feedback}</span>
        </div>
      ) : null}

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
          placeholder="you@example.com"
          required
          maxLength={254}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "mailing-email-error" : undefined}
        />
        {fieldErrors.email ? (
          <span id="mailing-email-error" className="mix-form-field-error">
            {fieldErrors.email}
          </span>
        ) : null}
      </label>

      <label className="mix-form-field">
        <span className="mix-form-label">
          School or organisation <span className="mix-form-optional">Optional</span>
        </span>
        <input
          className="mix-form-input"
          type="text"
          name="school"
          value={formState.school}
          onChange={(event) => updateField("school", event.target.value)}
          autoComplete="organization"
          placeholder="Harvard, Berklee, Babson…"
          maxLength={120}
          aria-invalid={Boolean(fieldErrors.school)}
          aria-describedby={fieldErrors.school ? "mailing-school-error" : undefined}
        />
        {fieldErrors.school ? (
          <span id="mailing-school-error" className="mix-form-field-error">
            {fieldErrors.school}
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
        {status === "submitting" ? "Joining…" : "Join the mailing list"}
      </button>

      {status === "success" ? (
        <p className="mix-form-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
