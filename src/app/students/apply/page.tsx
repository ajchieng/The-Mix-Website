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

export default function StudentsApplyPage() {
  return (
    <>
      <section className="px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mix-apply-intro reveal p-6 sm:p-8 lg:p-10">
            <p className="mix-kicker mb-3">Students</p>
            <h1 className="mix-page-title">Apply to Join The Mix</h1>
            <p className="mix-copy mt-5 mb-0 text-base sm:text-lg">
              Applications open each semester for students across Harvard and Berklee,
              with members from Babson, Northeastern, and Emerson interested in music,
              production, strategy, and creative collaboration.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a className="mix-button-primary mix-button-arrow" href={applicationHref}>
                Start your application
              </a>
              <p className="mix-copy m-0 text-sm">
                Opens a pre-filled email to {APPLICATION_EMAIL} — tell us about yourself
                and we&rsquo;ll be in touch.
              </p>
            </div>
          </div>

          <article className="mix-apply-process reveal mt-8 p-6 sm:p-8">
            <h2 className="mix-section-title">Application Process</h2>
            <ol className="mix-apply-steps mt-6">
              <li className="mix-apply-step">
                <span className="mix-apply-step-index">01</span>
                <div>
                  <h3 className="mix-card-title mix-apply-step-title">Written Application</h3>
                  <p className="mix-copy mt-2 mb-0">
                    First, complete a written application sharing your interests, current work, and why you want to join The Mix.
                  </p>
                </div>
              </li>
              <li className="mix-apply-step">
                <span className="mix-apply-step-index">02</span>
                <div>
                  <h3 className="mix-card-title mix-apply-step-title">Second-Round Interview</h3>
                  <p className="mix-copy mt-2 mb-0">
                    Selected applicants are invited to a short second-round interview to discuss fit, goals, and how they want to contribute.
                  </p>
                </div>
              </li>
            </ol>
          </article>
        </div>
      </section>
    </>
  );
}
