import { MailingListForm } from "@/components/MailingListForm";

const listPerks = [
  {
    title: "Event invites",
    detail: "First access to panels, listening rooms, and mixers each semester.",
  },
  {
    title: "Workshops & sessions",
    detail: "Creator labs and hands-on programming, announced as dates lock in.",
  },
  {
    title: "Opportunities",
    detail: "Collaborations, openings, and industry moments shared with the list first.",
  },
];

export default function StudentsMailingListPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <p className="mix-page-label">Students</p>
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Mailing List</h1>
            <p className="mix-copy">
              Hear about upcoming events, workshops, and opportunities with The Mix —
              before they&rsquo;re posted anywhere else.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          <div className="mix-mailing-layout">
            <div className="reveal">
              <ul className="mix-mailing-list">
                {listPerks.map((perk) => (
                  <li key={perk.title}>
                    <strong>{perk.title}</strong>
                    {perk.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal reveal-delay-1">
              <MailingListForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
