import type { Metadata } from "next";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/students/faqs",
  title: "Student FAQs",
  description:
    "Answers about eligibility, experience, programming, and membership applications for The Mix.",
});

const faqs = [
  {
    question: "Who can apply?",
    answer:
      "Students at Harvard and Berklee can apply, and the network includes members from Babson, Northeastern, and Emerson who care about music, media, or music-business collaboration.",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "No. We value curiosity, initiative, evidence that you care about the work, and a willingness to build with other people.",
  },
  {
    question: "Is The Mix only for artists?",
    answer:
      "No. The room works because it includes artists, songwriters, producers, strategists, marketers, founders, and media-makers.",
  },
  {
    question: "How often does The Mix meet?",
    answer:
      "Programming runs throughout the semester through panels, listening rooms, creator labs, and smaller collaboration sessions.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "The team reviews every written application. Selected applicants are invited to a short second-round interview before membership decisions are made.",
  },
];

export default function StudentsFaqsPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Student questions, answered.</h1>
            <p className="mix-copy mix-page-standfirst">
              What to know before applying. If your question is not here, the team answers
              every email.
            </p>
          </div>
        </header>

        <div className="mix-page-body mix-faq-layout">
          <div className="mix-faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="mix-faq">
                <summary>
                  <span>{faq.question}</span>
                  <span className="mix-faq-mark" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mix-copy">{faq.answer}</p>
              </details>
            ))}
          </div>

          <aside className="mix-faq-cta">
            <h2 className="mix-card-title">Ready to put your name in?</h2>
            <p className="mix-copy">
              The application takes about ten minutes and no previous industry role is
              required.
            </p>
            <Link href="/students/apply" className="mix-button-primary mix-button-arrow">
              Apply for membership
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
