export default function ContactPage() {
  return (
    <section className="mix-contact-stage px-4 sm:px-6 lg:px-8">
      <div className="mix-contact-content mx-auto w-full max-w-6xl py-14 lg:py-20">
        <div className="mix-contact-intro reveal">
          <p className="mix-kicker mb-4">Contact</p>
          <h1 className="mix-page-title">Build with The Mix.</h1>
          <p className="mix-copy mt-5 mb-0 text-base sm:text-lg">
            Reach out for membership, collaboration, sponsorship, or event partnerships.
          </p>
        </div>

        <div className="mix-contact-details reveal reveal-delay-1">
          <article className="mix-contact-item">
            <p className="mix-contact-label">Email</p>
            <a className="mix-contact-link" href="mailto:themix@harvard.edu">
              themix@harvard.edu
            </a>
          </article>

          <article className="mix-contact-item">
            <p className="mix-contact-label">Instagram</p>
            <a
              className="mix-contact-link"
              href="https://www.instagram.com/themixnetwork_/reels/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @themixnetwork_
            </a>
          </article>

          <article className="mix-contact-item">
            <p className="mix-contact-label">Location</p>
            <p className="mix-contact-link m-0">Cambridge + Boston, Massachusetts</p>
          </article>
        </div>
      </div>
    </section>
  );
}
