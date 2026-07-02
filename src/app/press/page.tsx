export default function PressPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <p className="mix-page-label">Press</p>
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Press &amp; Media</h1>
            <p className="mix-copy">
              For interviews, event coverage, media assets, or partnership stories,
              contact The Mix team directly.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          <ul className="mix-row-list reveal">
            <li className="mix-row">
              <h2 className="mix-row-title">Media inquiries</h2>
              <p className="mix-copy">
                Email{" "}
                <a className="mix-inline-link" href="mailto:themix@harvard.edu">
                  themix@harvard.edu
                </a>{" "}
                with your outlet, deadline, and what you&rsquo;re working on. We respond
                within a few days.
              </p>
            </li>
            <li className="mix-row">
              <h2 className="mix-row-title">What we can provide</h2>
              <p className="mix-copy">
                Interviews with our founders and members, event photography, and
                background on our programming across Harvard, Berklee, and Boston&rsquo;s
                wider student music scene.
              </p>
            </li>
          </ul>

          <div className="mt-10">
            <a className="mix-button-primary mix-button-arrow" href="mailto:themix@harvard.edu">
              Email The Mix
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
