"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[page-error]", error);
  }, [error]);

  return (
    <section className="mix-system-page px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <p className="mix-system-code">Error</p>
        <h1 className="mix-page-title">The signal dropped.</h1>
        <p className="mix-copy">
          Something unexpected interrupted this page. Try it again, or return to the
          homepage.
        </p>
        <div className="mix-system-actions">
          <button type="button" className="mix-button-primary" onClick={reset}>
            Try again
          </button>
          <Link href="/" className="mix-button-secondary">
            Back to The Mix
          </Link>
        </div>
      </div>
    </section>
  );
}
