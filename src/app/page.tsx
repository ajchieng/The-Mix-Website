import Link from "next/link";
import Image from "next/image";

import { HomeTypewriter } from "@/components/HomeTypewriter";
import { ScrollReveal } from "@/components/ScrollReveal";
import { pillars, upcomingMoments } from "@/lib/site";

const quickStats = [
  { label: "Active Members", value: "120+" },
  { label: "Events / Year", value: "18" },
  { label: "Guest Speakers", value: "35+" },
  { label: "Universities", value: "5" },
];

const pillarRevealVariants = ["left", "up", "right"] as const;

const pillarIcons: Record<string, React.ReactNode> = {
  "Artist Networking": (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="28" r="12" stroke="currentColor" strokeWidth="6" />
      <circle cx="28" cy="84" r="12" stroke="currentColor" strokeWidth="6" />
      <circle cx="100" cy="84" r="12" stroke="currentColor" strokeWidth="6" />
      <path d="M56 36L36 72" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M72 36L92 72" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 84H88" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  ),
  "Industry Exposure": (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 64C28 42 45 32 64 32C83 32 100 42 112 64C100 86 83 96 64 96C45 96 28 86 16 64Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <circle cx="64" cy="64" r="14" stroke="currentColor" strokeWidth="6" />
      <circle cx="64" cy="64" r="4" fill="currentColor" />
      <path d="M64 18V6" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M24 28L16 20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M104 28L112 20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  ),
  "Career Development": (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 96L48 68L66 86L104 48"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 48H104V68"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20 108H108" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  ),
};

const eventHighlightImages = [
  "/galleryimages/off%20the%20record/28-_DSC0103.jpg",
  "/galleryimages/off%20the%20record/5-_DSC0021.jpg",
  "/galleryimages/off%20the%20record/31-_DSC0113.jpg",
  "/galleryimages/off%20the%20record/9-_DSC0031.jpg",
  "/galleryimages/off%20the%20record/15-_DSC0057.jpg",
  "/galleryimages/off%20the%20record/6-_DSC0024.jpg",
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ───────────────────────────────────────────── */}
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
          <div className="mix-hero-shell mx-auto flex min-h-full w-full max-w-7xl flex-col justify-end py-5 sm:py-8 lg:py-10">
            <ScrollReveal className="mix-hero-main" variant="up">
              <p className="mix-kicker mb-7">Harvard × Berklee Music Industry Network</p>
              <h1 className="mix-hero-title mb-7">
                One network.
                <br />
                <em>Endless sound.</em>
              </h1>
              <p className="mix-hero-copy mb-10 text-base">
                The Mix helps students build momentum through practical programming, peer
                collaboration, and direct industry access — with members from Babson,
                Northeastern, and Emerson.
              </p>

              <div className="mb-20 flex flex-wrap gap-3">
                <Link href="/programs" className="mix-button-primary mix-button-arrow">
                  Explore Programs
                </Link>
                <Link href="/contact" className="mix-button-secondary">
                  Get In Touch
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mix-hero-aside" delay={140} variant="up">
              <ul className="mix-hero-stats">
                {quickStats.map((item) => (
                  <li key={item.label} className="mix-hero-stat">
                    <span className="mix-hero-stat-value">{item.value}</span>
                    <span className="mix-hero-stat-label">{item.label}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── TYPEWRITER ─────────────────────────────────────── */}
      <HomeTypewriter />

      {/* ── PILLARS ────────────────────────────────────────── */}
      <section id="hub" className="mix-pillars-stage px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <ScrollReveal variant="left" className="mix-pillars-head">
            <div>
              <h2 className="mix-section-title">What We Focus On</h2>
            </div>
          </ScrollReveal>

          <div className="mix-pillars-grid">
            {pillars.map((pillar, index) => (
              <ScrollReveal
                key={pillar.title}
                delay={index * 90}
                variant={pillarRevealVariants[index] ?? "up"}
              >
                <article className="mix-pillar">
                  <div className="mix-pillar-top">
                    <span className="mix-pillar-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mix-pillar-icon" aria-hidden="true">
                      {pillarIcons[pillar.title]}
                    </span>
                  </div>
                  <h3 className="mix-pillar-title">{pillar.title}</h3>
                  <p className="mix-copy mix-pillar-body">{pillar.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFF THE RECORD ─────────────────────────────────── */}
      <section id="events" className="mix-image-break px-4 sm:px-6 lg:px-8">
        <div className="mix-image-break-inner mx-auto w-full max-w-7xl">
          <ScrollReveal variant="left" className="mix-section-head">
            <div>
              <h2 className="mix-section-title">Off The Record</h2>
            </div>
            <Link href="/events/gallery" className="mix-section-link">
              View all events
            </Link>
          </ScrollReveal>

          <div className="mix-image-break-grid mt-12">
            {eventHighlightImages.map((src, index) => (
              <ScrollReveal key={src} delay={index * 70} variant="up">
                <figure className="mix-image-tile">
                  <Image
                    src={src}
                    alt={`OFF THE RECORD event photo ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="mix-image-media"
                  />
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING MOMENTS ───────────────────────────────── */}
      <section className="mix-home-moments-stage px-4 pt-20 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="mix-home-moments-inner mx-auto w-full max-w-7xl">
          {upcomingMoments.length > 0 ? (
            <>
              <ScrollReveal variant="left">
                <h2 className="mix-section-title">Upcoming Moments</h2>
              </ScrollReveal>

              <div className="mt-12 grid gap-4">
                {upcomingMoments.map((item, index) => (
                  <ScrollReveal key={item.title} delay={index * 120} variant="up">
                    <article className="mix-surface mix-event-card p-6 sm:p-7">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="mix-card-title">{item.title}</h3>
                          <p className="mix-copy mt-2 mb-0">{item.detail}</p>
                        </div>
                        <p className="mix-date-chip mt-1 whitespace-nowrap">{item.date}</p>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </>
          ) : (
            <ScrollReveal variant="up">
              <div className="mix-empty-band">
                <h2 className="mix-empty-title">The next one hits the list first.</h2>
                <p className="mix-copy">
                  We&rsquo;re planning the next Mix semester now. Mailing-list members hear
                  about new dates before they&rsquo;re posted anywhere else.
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
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ── JOIN CTA ───────────────────────────────────────── */}
      <section id="join" className="mix-join-stage px-4 sm:px-6 lg:px-8">
        <Image
          src="/galleryimages/one%20fan%20to%20millions/DSC_5805.jpg"
          alt=""
          fill
          sizes="100vw"
          className="mix-join-bg-image"
        />
        <div className="mix-join-inner mx-auto w-full max-w-xl text-center">
          <ScrollReveal variant="up">
            <span className="mix-join-rule" aria-hidden="true" />
            <p className="mix-kicker mix-kicker-center mix-join-kicker">Membership</p>
            <h2 className="mix-join-title">
              Ready to be part
              <br />
              of the mix?
            </h2>
            <p className="mix-copy mix-join-copy">
              Applications open each semester. We look for students serious about music —
              whether you make it, market it, or fund it.
            </p>
            <div className="mix-join-actions">
              <Link href="/students/apply" className="mix-button-primary mix-button-arrow">
                Apply for Membership
              </Link>
              <Link href="/contact" className="mix-button-secondary">
                Contact Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
