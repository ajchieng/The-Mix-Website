import type { Metadata } from "next";
import Image from "next/image";

import { MailingListForm } from "@/components/MailingListForm";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/students/mailing-list",
  title: "Mailing List",
  description:
    "Get early notice of The Mix events, workshops, collaborations, and student music-industry opportunities.",
});

export default function StudentsMailingListPage() {
  return (
    <section className="mix-mailing-page px-4 sm:px-6 lg:px-8">
      <div className="mix-mailing-layout mx-auto w-full max-w-7xl">
        <figure className="mix-mailing-photo">
          <Image
            src="/galleryimages/off%20the%20record/6-_DSC0024.jpg"
            alt="Students in the audience at Off The Record"
            fill
            priority
            sizes="(min-width: 900px) 52vw, 100vw"
            className="mix-mailing-photo-image"
          />
        </figure>

        <div className="mix-mailing-copy">
          <p className="mix-event-label">First to know</p>
          <h1 className="mix-page-title">Get the next date before it drops.</h1>
          <p className="mix-copy mix-page-standfirst">
            Event invitations, working sessions, and opportunities from The Mix. Useful
            updates only — no essay and no application required.
          </p>
          <MailingListForm />
        </div>
      </div>
    </section>
  );
}
