import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/about/mission",
  title: "Mission",
  description:
    "The Mix combines creative community with practical music-business education for students across Boston.",
});

const principles = [
  "Artists and operators learn faster when they work in the same room.",
  "Real projects teach what a slide deck cannot.",
  "Industry access should open doors, not create another velvet rope.",
];

export default function AboutMissionPage() {
  return (
    <section className="mix-mission-stage">
      <div className="mix-mission-panel mix-mission-panel-primary px-4 sm:px-6 lg:px-8">
        <div className="mix-mission-layout mx-auto w-full max-w-7xl">
          <article className="mix-mission-copy">
            <h1 className="mix-page-title">Make the music world less distant.</h1>
            <p className="mix-copy mix-page-standfirst">
              The Mix equips students to navigate music professionally by combining a
              serious creative community with practical business education.
            </p>
            <p className="mix-copy">
              We focus on durable momentum: stronger work, sharper execution, and
              relationships that continue long after campus.
            </p>
          </article>

          <figure className="mix-mission-image-wrap">
            <Image
              src="/galleryimages/one%20fan%20to%20millions/DSC_5854.jpg"
              alt="Students and a guest speaker in conversation at 1 Fan to Millions"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="mix-mission-image"
            />
          </figure>
        </div>
      </div>

      <div className="mix-mission-panel mix-mission-panel-secondary px-4 sm:px-6 lg:px-8">
        <div className="mix-mission-layout mix-mission-layout-reverse mx-auto w-full max-w-7xl">
          <figure className="mix-mission-image-wrap">
            <Image
              src="/galleryimages/off%20the%20record/31-_DSC0113.jpg"
              alt="Off The Record speakers sharing a candid conversation"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="mix-mission-image"
            />
          </figure>

          <article className="mix-mission-copy">
            <h2 className="mix-section-title">Practical. Collaborative. Open.</h2>
            <ul className="mix-mission-points">
              {principles.map((principle) => (
                <li key={principle}>
                  <p className="mix-copy">{principle}</p>
                </li>
              ))}
            </ul>
            <Link href="/programs" className="mix-section-link">
              Explore the programs
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
