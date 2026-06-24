"use client";

import Image from "next/image";
import { MouseEvent, useEffect, useRef, useState } from "react";

type GalleryImage = {
  alt: string;
  key: string;
  src: string;
};

type GallerySection = {
  eventFolder: string;
  eventLabel: string;
  images: GalleryImage[];
};

type EventsGalleryClientProps = {
  sections: GallerySection[];
};

export function EventsGalleryClient({ sections }: EventsGalleryClientProps) {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  function openImage(image: GalleryImage, event: MouseEvent<HTMLButtonElement>) {
    openerRef.current = event.currentTarget;
    setActiveImage(image);
  }

  useEffect(() => {
    if (!activeImage) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = lightboxRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const focusable = Array.from(focusableElements ?? []).filter(
        (element) => element.offsetParent !== null,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [activeImage]);

  return (
    <>
      <div className="mix-gallery-sections">
        {sections.map((section) => (
          <section key={section.eventFolder} className="mix-gallery-section reveal">
            <h2 className="mix-section-title">{section.eventLabel}</h2>
            <div className="mix-gallery-grid">
              {section.images.map((image) => (
                <figure key={image.key} className="mix-gallery-tile reveal">
                  <button
                    type="button"
                    className="mix-gallery-button"
                    onClick={(event) => openImage(image, event)}
                    aria-label={`View ${image.alt}`}
                  >
                    <div className="mix-gallery-frame">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 42vw, (min-width: 640px) 44vw, 100vw"
                        className="mix-gallery-image"
                      />
                    </div>
                  </button>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      {activeImage ? (
        <div
          ref={lightboxRef}
          className="mix-gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mix-gallery-lightbox-caption"
          onClick={() => setActiveImage(null)}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="mix-gallery-lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close image"
          >
            Close
          </button>
          <div className="mix-gallery-lightbox-shell" onClick={(event) => event.stopPropagation()}>
            <div className="mix-gallery-lightbox-media">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="92vw"
                className="mix-gallery-lightbox-image"
                priority
              />
            </div>
            <p id="mix-gallery-lightbox-caption" className="mix-gallery-lightbox-caption">
              {activeImage.alt}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
