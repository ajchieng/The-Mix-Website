import Link from "next/link";

const footerColumns: Array<{
  heading: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}> = [
  {
    heading: "Navigate",
    links: [
      { label: "Home", href: "/" },
      { label: "The Hub", href: "/events/gallery" },
      { label: "The Team", href: "/about/team" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Join The Mix", href: "/students/apply" },
      { label: "Mailing List", href: "/students/mailing-list" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Follow",
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/themixnetwork_/reels/",
        external: true,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mix-footer">
      <div className="mix-footer-inner mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mix-footer-grid">
          <div>
            <div className="mix-footer-brand">The Mix</div>
            <div className="mix-footer-brand-sub">
              Harvard × Berklee Music Industry Network
            </div>
            <p className="mix-footer-blurb">
              Building the next generation of music industry leaders across Boston&apos;s
              university community.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.heading}>
              <div className="mix-footer-heading">{column.heading}</div>
              <nav className="mix-footer-links">
                {column.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mix-footer-link"
                    >
                      {link.label}
                      <span aria-hidden="true" className="mix-footer-link-arrow">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href} className="mix-footer-link">
                      {link.label}
                    </Link>
                  ),
                )}
              </nav>
            </div>
          ))}
        </div>

        <div className="mix-footer-bottom">
          <span>© {new Date().getFullYear()} The Mix. All rights reserved.</span>
          <span>Boston, MA</span>
        </div>
      </div>
    </footer>
  );
}
