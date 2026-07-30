import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";
import { partnerBenefits } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/programs",
  title: "Programs",
  description:
    "Explore The Mix speaker series, creator labs, and collaboration sessions for Boston’s student music community.",
});

const programs = [
  {
    title: "Speaker Series",
    description:
      "Direct conversations with people doing the work across A&R, management, media, entertainment law, and investment.",
    format: "Panels · Q&A · Small-room conversations",
  },
  {
    title: "Creator Labs",
    description:
      "Working sessions for production, release planning, storytelling, and audience strategy — designed around real projects.",
    format: "Workshops · Critiques · Project sprints",
  },
  {
    title: "Collaboration Circles",
    description:
      "Curated rooms that put artists, producers, songwriters, and business-minded collaborators in conversation.",
    format: "Introductions · Listening rooms · Matchmaking",
  },
];

export default function ProgramsPage() {
  return (
    <section className="mix-programs-page">
      <div className="px-4 sm:px-6 lg:px-8">
        <header className="mix-page-head mx-auto w-full max-w-6xl">
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">
              Practical pathways from campus talent to industry impact.
            </h1>
            <p className="mix-copy mix-page-standfirst">
              Recurring programming across the semester, built around access, craft, and
              the confidence to execute.
            </p>
          </div>
        </header>
      </div>

      <figure className="mix-programs-hero">
        <Image
          src="/galleryimages/one%20fan%20to%20millions/DSC_5936.jpg"
          alt="A Mix guest speaking with students at 1 Fan to Millions"
          fill
          priority
          sizes="100vw"
          className="mix-programs-hero-image"
        />
      </figure>

      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mix-page-body mx-auto w-full max-w-6xl">
          <div className="mix-program-list">
            {programs.map((program) => (
              <article key={program.title} className="mix-program-row">
                <h2 className="mix-row-title">{program.title}</h2>
                <p className="mix-copy">{program.description}</p>
                <p className="mix-program-format">{program.format}</p>
              </article>
            ))}
          </div>

          <div className="mix-split-section">
            <div>
              <h2 className="mix-section-title">For industry partners</h2>
              <p className="mix-copy">
                Labels, managers, founders, and brands get a direct line to Boston’s
                student music community.
              </p>
              <Link href="/contact" className="mix-button-primary mix-button-arrow">
                Start a conversation
              </Link>
            </div>
            <ul className="mix-row-list">
              {partnerBenefits.map((benefit) => (
                <li key={benefit} className="mix-row mix-row-plain">
                  <p className="mix-copy">{benefit}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
