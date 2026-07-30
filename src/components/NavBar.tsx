"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { aboutLinks, eventsLinks, joinLinks, primaryNavigation } from "@/lib/site";

type NavigationLink = {
  label: string;
  href: string;
};

function isCurrentPath(pathname: string, href: string) {
  return pathname === href;
}

function isCurrentSection(pathname: string, links: readonly NavigationLink[]) {
  return links.some((link) => pathname === link.href);
}

export function NavBar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const menuIdPrefix = useId();

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 901px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileOpen(false);
      }
    };

    desktopMedia.addEventListener("change", onMediaChange);
    return () => desktopMedia.removeEventListener("change", onMediaChange);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMobileOpen ? "hidden" : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      if (isMobileOpen) {
        setIsMobileOpen(false);
        return;
      }

      if (openMenu) {
        setOpenMenu(null);
        window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileOpen, openMenu]);

  function toggleMenu(label: string, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setOpenMenu((current) => (current === label ? null : label));
  }

  return (
    <header ref={headerRef} className="mix-nav sticky top-0 z-50">
      <div className="mix-nav-rule" aria-hidden="true" />
      <div className="mix-nav-inner mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-8">
        <Link
          href="/"
          className="mix-nav-brand"
          aria-label="The Mix — go to the homepage"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <Image
            src="/homepageimages/mix_logo_white.svg"
            alt=""
            width={52}
            height={52}
            className="mix-nav-brand-logo"
            priority
          />
        </Link>

        <nav className="mix-nav-links" aria-label="Primary">
          {primaryNavigation.map((item) => {
            if ("href" in item) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mix-nav-link"
                  aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openMenu === item.label;
            const isActive = isCurrentSection(pathname, item.links);
            const menuId = `${menuIdPrefix}-${item.label.toLowerCase()}`;

            return (
              <div key={item.label} className={`mix-nav-dropdown ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className={`mix-nav-link mix-nav-link-trigger ${isActive ? "is-active" : ""}`}
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  onClick={(event) => toggleMenu(item.label, event.currentTarget)}
                >
                  {item.label}
                </button>
                <div id={menuId} className="mix-nav-menu" hidden={!isOpen}>
                  {item.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="mix-nav-menu-link"
                      aria-current={isCurrentPath(pathname, link.href) ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="mix-nav-actions">
          <a
            href="https://www.instagram.com/themixnetwork_/reels/"
            target="_blank"
            rel="noopener noreferrer"
            className="mix-nav-social mix-nav-social-desktop"
            aria-label="The Mix on Instagram"
          >
            <Image
              src="/homepageimages/instagram-logo.svg"
              alt=""
              width={16}
              height={16}
              className="mix-nav-social-icon"
            />
          </a>
          <Link
            href="/students/apply"
            className="mix-nav-cta"
            aria-current={pathname === "/students/apply" ? "page" : undefined}
          >
            Apply
          </Link>
          <button
            type="button"
            className={`mix-nav-mobile-toggle ${isMobileOpen ? "is-open" : ""}`}
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mix-mobile-nav"
            onClick={() => setIsMobileOpen((previous) => !previous)}
          >
            <span className="mix-nav-mobile-bar" />
            <span className="mix-nav-mobile-bar" />
            <span className="mix-nav-mobile-bar" />
          </button>
        </div>
      </div>

      <div
        id="mix-mobile-nav"
        className={`mix-nav-mobile-panel ${isMobileOpen ? "is-open" : ""}`}
        aria-hidden={!isMobileOpen}
        inert={!isMobileOpen}
      >
        <nav className="mix-nav-mobile-links" aria-label="Mobile primary">
          <div className="mix-nav-mobile-group">
            <Link
              href="/programs"
              className="mix-nav-mobile-link mix-nav-mobile-link-strong"
              aria-current={pathname === "/programs" ? "page" : undefined}
            >
              Programs
            </Link>
          </div>

          {[
            { heading: "Events", links: eventsLinks },
            { heading: "About", links: aboutLinks },
            { heading: "Join", links: joinLinks },
          ].map((group) => (
            <div key={group.heading} className="mix-nav-mobile-group">
              <p className="mix-nav-mobile-heading">{group.heading}</p>
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mix-nav-mobile-link"
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}

          <div className="mix-nav-mobile-group">
            <Link
              href="/contact"
              className="mix-nav-mobile-link mix-nav-mobile-link-strong"
              aria-current={pathname === "/contact" ? "page" : undefined}
            >
              Contact
            </Link>
            <Link
              href="/press"
              className="mix-nav-mobile-link mix-nav-mobile-link-strong"
              aria-current={pathname === "/press" ? "page" : undefined}
            >
              Press
            </Link>
            <a
              href="https://www.instagram.com/themixnetwork_/reels/"
              target="_blank"
              rel="noopener noreferrer"
              className="mix-nav-mobile-link mix-nav-mobile-link-strong"
            >
              Instagram ↗
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
