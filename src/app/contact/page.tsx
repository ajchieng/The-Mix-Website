import type { Metadata } from "next";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Contact The Mix about membership, music-industry partnerships, sponsorships, and event collaborations.",
});

export default function ContactPage() {
  return (
    <section className="mix-contact-stage px-4 sm:px-6 lg:px-8">
      <div className="mix-contact-content mx-auto w-full max-w-6xl">
        <div className="mix-contact-intro">
          <h1 className="mix-page-title">Build something with The Mix.</h1>
          <p className="mix-copy mix-page-standfirst">
            Membership, collaboration, sponsorship, event partnerships — start with a
            direct note to the team.
          </p>
          <a
            className="mix-button-primary mix-button-arrow"
            href="mailto:themix@harvard.edu"
          >
            Email The Mix
          </a>
        </div>

        <div className="mix-contact-details">
          <article className="mix-contact-item">
            <p className="mix-contact-label">Email</p>
            <a className="mix-contact-link" href="mailto:themix@harvard.edu">
              themix@harvard.edu
            </a>
          </article>

          <article className="mix-contact-item">
            <p className="mix-contact-label">Instagram</p>
            <a
              className="mix-contact-link"
              href="https://www.instagram.com/themixnetwork_/reels/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @themixnetwork_ ↗
            </a>
          </article>

          <article className="mix-contact-item">
            <p className="mix-contact-label">Based in</p>
            <p className="mix-contact-value">Cambridge + Boston, Massachusetts</p>
          </article>
        </div>

        <div className="mix-contact-paths">
          <article>
            <h2 className="mix-card-title">Want to join?</h2>
            <p className="mix-copy">Put in a membership application or read the student FAQs.</p>
            <Link href="/students/apply" className="mix-inline-link">
              Apply for membership
            </Link>
          </article>
          <article>
            <h2 className="mix-card-title">Want the next invite?</h2>
            <p className="mix-copy">The mailing list hears about new dates first.</p>
            <Link href="/students/mailing-list" className="mix-inline-link">
              Join the mailing list
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
