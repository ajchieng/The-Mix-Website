import Image from "next/image";
import Link from "next/link";

const teamMembers = [
  {
    name: "Alexander Chieng",
    role: "Data Analytics and CRM",
    imageSrc: "/headshots/ACheadshot.jpg",
    bio:
      "Manages event data and attendance lists, maintaining accurate participant records and coordinating student outreach. Oversees ticketing operations for events and coordinated attendee check-in and registration logistics.",
  },
];

export default function AboutTeamPage() {
  return (
    <section className="mix-team-stage px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <p className="mix-page-label">The Team</p>
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Our Team</h1>
            <p className="mix-copy">Meet the musicians and operators shaping The Mix.</p>
          </div>
        </header>

        <div className="mix-page-body">
          <div className="mix-team-grid reveal" aria-label="Team profiles">
            {teamMembers.map((member) => (
              <article key={member.name} className="mix-team-member">
                <div className="mix-team-headshot-wrap">
                  <Image
                    src={member.imageSrc}
                    alt={`${member.name} headshot`}
                    fill
                    sizes="(min-width: 1200px) 28rem, (min-width: 768px) 46vw, 84vw"
                    className="mix-team-headshot"
                    style={{ objectPosition: "center 8%" }}
                  />
                </div>

                <div className="mix-team-copy">
                  <p className="mix-team-role">{member.role}</p>
                  <h2 className="mix-card-title">{member.name}</h2>
                  <p className="mix-copy mt-3 mb-0">{member.bio}</p>
                </div>
              </article>
            ))}

            <article className="mix-team-open-slot">
              <span className="mix-team-open-slot-mark" aria-hidden="true">
                +
              </span>
              <h2 className="mix-card-title">This roster is growing</h2>
              <p className="mix-copy">
                Full team profiles are on the way — and applications open each semester.
              </p>
              <div>
                <Link href="/students/apply" className="mix-button-secondary">
                  Apply to join
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
