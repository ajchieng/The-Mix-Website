const APPLICATION_EMAIL = "themix@harvard.edu";

const APPLICATION_SUBJECT = "The Mix — Membership Application";

const APPLICATION_BODY = `Hi The Mix team,

I'd like to apply for membership. A bit about me:

• Name:
• School & year:
• What I do (artist / producer / business / media / other):
• Links to my work (music, portfolio, socials):
• Why I want to join The Mix:

Thanks!`;

const applicationHref = `mailto:${APPLICATION_EMAIL}?subject=${encodeURIComponent(
  APPLICATION_SUBJECT,
)}&body=${encodeURIComponent(APPLICATION_BODY)}`;

const applicationSteps = [
  {
    title: "Written Application",
    detail:
      "First, complete a written application sharing your interests, current work, and why you want to join The Mix.",
  },
  {
    title: "Second-Round Interview",
    detail:
      "Selected applicants are invited to a short second-round interview to discuss fit, goals, and how they want to contribute.",
  },
];

export default function StudentsApplyPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <p className="mix-page-label">Students</p>
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Apply to Join The Mix</h1>
            <p className="mix-copy">
              Applications open each semester for students across Harvard and Berklee,
              with members from Babson, Northeastern, and Emerson interested in music,
              production, strategy, and creative collaboration.
            </p>
          </div>
          <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a className="mix-button-primary mix-button-arrow" href={applicationHref}>
              Start your application
            </a>
            <p className="mix-copy m-0 max-w-md text-sm">
              Opens a pre-filled email to {APPLICATION_EMAIL} — tell us about yourself
              and we&rsquo;ll be in touch.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          <div className="mix-split-section reveal reveal-delay-1">
            <div>
              <h2 className="mix-section-title">Application Process</h2>
              <p className="mix-copy">
                Two steps. We read every application, and no prior industry experience
                is required.
              </p>
            </div>
            <ol className="mix-row-list">
              {applicationSteps.map((step, index) => (
                <li key={step.title} className="mix-row">
                  <h3 className="mix-row-title">
                    <span className="mix-row-index">{String(index + 1).padStart(2, "0")}</span>
                    {step.title}
                  </h3>
                  <p className="mix-copy">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
