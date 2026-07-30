import type { Metadata } from "next";
import Link from "next/link";

import { MembershipApplicationForm } from "@/components/MembershipApplicationForm";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/students/apply",
  title: "Apply",
  description:
    "Apply for membership in The Mix, the Harvard and Berklee music-industry network for student artists and operators.",
});

const applicationSteps = [
  {
    title: "Written application",
    detail:
      "Share your interests, current work, and what you want to build with the community.",
  },
  {
    title: "Second-round interview",
    detail:
      "Selected applicants join a short conversation about fit, goals, and how they want to contribute.",
  },
];

export default function StudentsApplyPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head mix-apply-head">
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Bring what you do into the room.</h1>
            <p className="mix-copy mix-page-standfirst">
              Membership is open to students across Harvard and Berklee, with members
              from Babson, Northeastern, and Emerson. Artists and operators belong here.
            </p>
          </div>
        </header>

        <div className="mix-apply-layout">
          <MembershipApplicationForm />

          <aside className="mix-application-process">
            <h2 className="mix-section-title">What happens next</h2>
            <p className="mix-copy">
              We read every application. No prior industry experience is required.
            </p>
            <ol className="mix-process-list">
              {applicationSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="mix-process-index">{index + 1}</span>
                  <div>
                    <h3 className="mix-card-title">{step.title}</h3>
                    <p className="mix-copy">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mix-application-aside-links">
              <Link href="/students/faqs" className="mix-inline-link">
                Read student FAQs
              </Link>
              <Link href="/students/mailing-list" className="mix-inline-link">
                Not ready? Join the mailing list
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
