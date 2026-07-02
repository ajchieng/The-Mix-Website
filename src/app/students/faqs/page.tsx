const faqs = [
  {
    question: "Who can apply?",
    answer:
      "Students at Harvard and Berklee, plus members from Babson, Northeastern, and Emerson interested in music, media, or music-business collaboration.",
  },
  {
    question: "Do I need prior experience?",
    answer: "No. We value curiosity, initiative, and willingness to build with others.",
  },
  {
    question: "How often does The Mix meet?",
    answer:
      "Programming runs throughout the semester with regular events, workshops, and sessions.",
  },
];

export default function StudentsFaqsPage() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mix-page-head">
          <p className="mix-page-label">Students</p>
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">FAQs</h1>
            <p className="mix-copy">
              The questions students ask most before applying. Anything else, reach out —
              we answer every email.
            </p>
          </div>
        </header>

        <div className="mix-page-body">
          <ul className="mix-row-list reveal">
            {faqs.map((faq) => (
              <li key={faq.question} className="mix-row">
                <h2 className="mix-row-title">{faq.question}</h2>
                <p className="mix-copy">{faq.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
