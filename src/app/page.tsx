import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";
import { pillars, upcomingMoments } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: "The Mix | Harvard + Berklee",
  description:
    "The Mix connects student artists, producers, and music-industry operators across Harvard, Berklee, and Boston.",
});

const eventHighlightImages = [
  {
    src: "/galleryimages/off%20the%20record/28-_DSC0103.jpg",
    alt: "A speaker addresses students at Off The Record",
  },
  {
    src: "/galleryimages/off%20the%20record/5-_DSC0021.jpg",
    alt: "Students listen during an Off The Record conversation",
  },
  {
    src: "/galleryimages/off%20the%20record/31-_DSC0113.jpg",
    alt: "Guests in conversation on stage at Off The Record",
  },
  {
    src: "/galleryimages/off%20the%20record/9-_DSC0031.jpg",
    alt: "The audience at an Off The Record event",
  },
  {
    src: "/galleryimages/off%20the%20record/15-_DSC0057.jpg",
    alt: "A candid moment between Off The Record speakers",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mix-hero-stage">
        <Image
          src="/homepageimages/offtherecordi1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="mix-hero-bg-image"
        />
        <div className="mix-hero-overlay px-4 sm:px-6 lg:px-8">
          <div className="mix-hero-shell mx-auto w-full max-w-7xl">
            <div className="mix-hero-main">
              <p className="mix-kicker">Harvard × Berklee Music Industry Network</p>
              <h1 className="mix-hero-title">
                One network.
                <br />
                <span>Every side of sound.</span>
              </h1>
              <p className="mix-hero-copy">
                A working community for students who make music and the people who move
                it — built across Harvard, Berklee, and Boston.
              </p>
              <div className="mix-hero-actions">
                <Link href="/programs" className="mix-button-primary mix-button-arrow">
                  Explore programs
                </Link>
                <Link href="/students/apply" className="mix-button-secondary">
                  Apply to join
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside className="mix-proof-band px-4 sm:px-6 lg:px-8" aria-label="The Mix community">
        <p className="mx-auto w-full max-w-7xl">
          Artists, producers, songwriters, and operators from{" "}
          <strong>five Boston universities</strong> — in the same room.
        </p>
      </aside>

      <section className="mix-image-break px-4 sm:px-6 lg:px-8">
        <div className="mix-image-break-inner mx-auto w-full max-w-7xl">
          <header className="mix-section-head">
            <div>
              <p className="mix-event-label">Recent event · Off The Record</p>
              <h2 className="mix-section-title">The room is the program.</h2>
            </div>
            <Link href="/events/gallery" className="mix-section-link">
              Open the gallery
            </Link>
          </header>

          <div className="mix-image-break-grid">
            {eventHighlightImages.map((image, index) => (
              <figure key={image.src} className={`mix-image-tile mix-image-tile-${index + 1}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                  className="mix-image-media"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mix-pillars-stage px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <header className="mix-pillars-head">
            <h2 className="mix-section-title">Built for forward motion.</h2>
            <p className="mix-copy">
              The Mix closes the distance between creative ambition and the relationships,
              context, and execution that make it real.
            </p>
          </header>

          <div className="mix-pillars-list">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="mix-pillar">
                <h3 className="mix-pillar-title">{pillar.title}</h3>
                <p className="mix-copy mix-pillar-body">{pillar.description}</p>
              </article>
            ))}
          </div>

          <Link href="/programs" className="mix-section-link">
            See how the programs work
          </Link>
        </div>
      </section>

      <section className="mix-home-moments-stage px-4 sm:px-6 lg:px-8">
        <div className="mix-home-moments-inner mx-auto w-full max-w-7xl">
          {upcomingMoments.length > 0 ? (
            <>
              <h2 className="mix-section-title">Up next</h2>
              <div className="mix-upcoming-list">
                {upcomingMoments.map((item) => (
                  <article key={item.title} className="mix-upcoming-row">
                    <p className="mix-date-chip">{item.date}</p>
                    <h3 className="mix-card-title">{item.title}</h3>
                    <p className="mix-copy">{item.detail}</p>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="mix-empty-band">
              <div>
                <p className="mix-event-label">Next semester</p>
                <h2 className="mix-empty-title">The next date hits the list first.</h2>
              </div>
              <p className="mix-copy">
                New events are announced to mailing-list members before they’re posted
                anywhere else.
              </p>
              <div className="mix-empty-actions">
                <Link
                  href="/students/mailing-list"
                  className="mix-button-primary mix-button-arrow"
                >
                  Join the mailing list
                </Link>
                <Link href="/events/calendar" className="mix-button-secondary">
                  View calendar
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="mix-join-stage px-4 sm:px-6 lg:px-8">
        <Image
          src="/galleryimages/one%20fan%20to%20millions/DSC_5805.jpg"
          alt=""
          fill
          sizes="100vw"
          className="mix-join-bg-image"
        />
        <div className="mix-join-inner mx-auto w-full max-w-7xl">
          <p className="mix-event-label">Membership</p>
          <h2 className="mix-join-title">Find your people in music.</h2>
          <p className="mix-copy mix-join-copy">
            We look for students serious about the work — whether you make it, market it,
            produce it, or build the business around it.
          </p>
          <div className="mix-join-actions">
            <Link href="/students/apply" className="mix-button-primary mix-button-arrow">
              Apply for membership
            </Link>
            <Link href="/students/faqs" className="mix-button-secondary">
              Read student FAQs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
