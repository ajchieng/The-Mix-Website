import type { Metadata } from "next";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";
import { upcomingMoments } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/events/calendar",
  title: "Events Calendar",
  description:
    "See upcoming Mix panels, listening rooms, workshops, and student music-industry events.",
});

export default function EventsCalendarPage() {
  const hasUpcomingMoments = upcomingMoments.length > 0;

  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">What’s happening next.</h1>
            <p className="mix-copy mix-page-standfirst">
              Panels, listening rooms, mixers, and workshops — programming runs
              throughout the semester.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          {hasUpcomingMoments ? (
            <ul className="mix-row-list">
              {upcomingMoments.map((item) => (
                <li key={item.title} className="mix-row">
                  <div>
                    <p className="mix-date-chip mb-3">{item.date}</p>
                    <h2 className="mix-row-title">{item.title}</h2>
                  </div>
                  <p className="mix-copy">{item.detail}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mix-empty-band">
              <div>
                <p className="mix-event-label">Between semesters</p>
                <h2 className="mix-empty-title">Nothing on the calendar — yet.</h2>
              </div>
              <p className="mix-copy">
                We&rsquo;re planning the next Mix semester now. New dates are announced to
                the mailing list first, then posted here.
              </p>
              <div className="mix-empty-actions">
                <Link href="/students/mailing-list" className="mix-button-primary mix-button-arrow">
                  Join the mailing list
                </Link>
                <Link href="/events/gallery" className="mix-button-secondary">
                  See past events
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
