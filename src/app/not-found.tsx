import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="mix-system-page px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <p className="mix-system-code">404</p>
        <h1 className="mix-page-title">This track is not on the record.</h1>
        <p className="mix-copy">
          The page may have moved, or the link may be out of date. Head home or pick up
          with the current programs.
        </p>
        <div className="mix-system-actions">
          <Link href="/" className="mix-button-primary mix-button-arrow">
            Back to The Mix
          </Link>
          <Link href="/programs" className="mix-button-secondary">
            Explore programs
          </Link>
        </div>
      </div>
    </section>
  );
}
