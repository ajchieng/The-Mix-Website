import Link from "next/link";

import { footerColumns } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mix-footer">
      <div className="mix-footer-inner mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mix-footer-grid">
          <div className="mix-footer-intro">
            <div className="mix-footer-brand">The Mix</div>
            <div className="mix-footer-brand-sub">
              Harvard × Berklee Music Industry Network
            </div>
            <p className="mix-footer-blurb">
              A working network for the next generation of artists, producers, and music
              industry leaders across Boston.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.heading}>
              <div className="mix-footer-heading">{column.heading}</div>
              <nav className="mix-footer-links" aria-label={`${column.heading} links`}>
                {column.links.map((link) =>
                  "external" in link && link.external ? (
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
          <span>Cambridge + Boston, Massachusetts</span>
        </div>
      </div>
    </footer>
  );
}
