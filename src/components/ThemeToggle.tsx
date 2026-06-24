"use client";

import { useEffect, useState } from "react";

type Theme = "mono" | "glow";

const STORAGE_KEY = "mix-theme";

export function ThemeToggle() {
  // Server and first client render both assume "mono" (the default) so markup
  // matches; the real value is synced from <html data-theme> after mount. The
  // pre-paint inline script in the root layout sets that attribute, so the page
  // itself never flashes the wrong theme.
  const [theme, setTheme] = useState<Theme>("mono");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "glow" ? "glow" : "mono");
  }, []);

  const toggle = () => {
    setTheme((previous) => {
      const next: Theme = previous === "glow" ? "mono" : "glow";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* localStorage can be unavailable (private mode); theme still applies for the session */
      }
      return next;
    });
  };

  const isGlow = theme === "glow";
  const label = isGlow ? "Switch to minimal theme" : "Switch to purple theme";

  return (
    <button
      type="button"
      className="mix-theme-toggle"
      onClick={toggle}
      aria-label={label}
      aria-pressed={isGlow}
      title={label}
      data-glow={isGlow ? "true" : undefined}
    >
      <span className="mix-theme-toggle-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="8.4" />
          <path d="M12 3.6a8.4 8.4 0 0 1 0 16.8z" fill="currentColor" stroke="none" />
        </svg>
      </span>
    </button>
  );
}
