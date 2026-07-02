import { partnerBenefits } from "@/lib/site";

const programs = [
  {
    title: "Speaker Series",
    description:
      "Conversations with leaders in A&R, management, media, and entertainment law.",
  },
  {
    title: "Creator Labs",
    description:
      "Hands-on sessions for production, release planning, and audience growth strategy.",
  },
  {
    title: "Collaboration Circles",
    description:
      "Curated sessions that match artists, producers, and marketers for new projects.",
  },
];

export default function ProgramsPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <p className="mix-page-label">Programs</p>
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">
              Practical pathways from campus talent to industry impact.
            </h1>
            <p className="mix-copy">
              Recurring programming across the semester, built around three things:
              access, craft, and execution.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          <ul className="mix-row-list reveal">
            {programs.map((program) => (
              <li key={program.title} className="mix-row">
                <h2 className="mix-row-title">{program.title}</h2>
                <p className="mix-copy">{program.description}</p>
              </li>
            ))}
          </ul>

          <div className="mix-split-section reveal reveal-delay-1">
            <div>
              <h2 className="mix-section-title">Partner Benefits</h2>
              <p className="mix-copy">
                For labels, managers, and brands who want a direct line to Boston&rsquo;s
                student music community.
              </p>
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
