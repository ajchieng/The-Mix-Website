import type { Metadata } from "next";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/press",
  title: "Press & Media",
  description:
    "Contact The Mix for founder interviews, event photography, media assets, and stories about Boston’s student music community.",
});

export default function PressPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Press &amp; media.</h1>
            <p className="mix-copy mix-page-standfirst">
              For interviews, event coverage, media assets, or partnership stories,
              contact The Mix team directly.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          <div className="mix-press-grid">
            <article className="mix-press-lead">
              <h2 className="mix-section-title">Media inquiries</h2>
              <p className="mix-copy">
                Email your outlet, deadline, and what you’re working on. The team usually
                responds within a few days.
              </p>
              <a
                className="mix-button-primary mix-button-arrow"
                href="mailto:themix@harvard.edu"
              >
                Email The Mix
              </a>
            </article>
            <article className="mix-press-support">
              <h2 className="mix-card-title">Available on request</h2>
              <p className="mix-copy">
                Interviews with founders and members, event photography, and background
                on programming across Harvard, Berklee, and Boston’s student music scene.
              </p>
              <div className="mix-press-links">
                <Link href="/about/founder" className="mix-inline-link">
                  Meet the founders
                </Link>
                <Link href="/events/gallery" className="mix-inline-link">
                  Browse event photography
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
