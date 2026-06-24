"use client";

import { useEffect, useState } from "react";

const defaultPhrases = [
  "industry access you can't chat gpt",
  "a room where doors actually open",
  "real relationships. real industry.",
];

type HomeTypewriterProps = {
  ariaLabel?: string;
  eyebrow?: string;
  phrases?: string[];
};

export function HomeTypewriter({
  ariaLabel = "What we offer",
  eyebrow = "What we actually offer",
  phrases = defaultPhrases,
}: HomeTypewriterProps) {
  const [visibleText, setVisibleText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotionQuery.matches) {
      setVisibleText(phrases[0]);
      return;
    }

    const phrase = phrases[phraseIndex];
    let timeoutId = 0;

    if (!isDeleting && visibleText === phrase) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2600);
      return () => window.clearTimeout(timeoutId);
    }

    if (isDeleting && visibleText === "") {
      setIsDeleting(false);
      setPhraseIndex((index) => (index + 1) % phrases.length);
      return;
    }

    timeoutId = window.setTimeout(
      () =>
        setVisibleText(
          isDeleting
            ? phrase.slice(0, visibleText.length - 1)
            : phrase.slice(0, visibleText.length + 1),
        ),
      isDeleting ? 30 : 62,
    );

    return () => window.clearTimeout(timeoutId);
  }, [visibleText, isDeleting, phraseIndex, phrases]);

  return (
    <section className="mix-typewriter" aria-label={ariaLabel}>
      <div className="mix-typewriter-grid" aria-hidden="true" />
      <div className="mix-typewriter-bloom" aria-hidden="true" />
      <div className="mix-typewriter-inner mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="mix-typewriter-eyebrow">{eyebrow}</span>
        <p className="mix-typewriter-line">
          <span className="mix-sr-only">{phrases.join(". ")}</span>
          <span aria-hidden="true">{visibleText}</span>
          <span aria-hidden="true" className="mix-typewriter-cursor" />
        </p>
      </div>
    </section>
  );
}
