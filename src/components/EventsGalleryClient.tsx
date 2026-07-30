"use client";

import Image from "next/image";
import { PointerEvent, useEffect, useMemo, useRef, useState } from "react";

type GalleryImage = {
  alt: string;
  blurDataURL: string;
  caption: string;
  height: number;
  key: string;
  src: string;
  width: number;
};

type GallerySection = {
  eventFolder: string;
  eventLabel: string;
  eventDescription: string;
  images: GalleryImage[];
};

type EventsGalleryClientProps = {
  sections: GallerySection[];
};

export function EventsGalleryClient({ sections }: EventsGalleryClientProps) {
  const allImages = useMemo(() => sections.flatMap((section) => section.images), [sections]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const pointerStartRef = useRef<number | null>(null);
  const isOpen = activeIndex !== null;
  const activeImage = activeIndex === null ? null : allImages[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function openImage(image: GalleryImage, opener: HTMLButtonElement) {
    openerRef.current = opener;
    setActiveIndex(allImages.findIndex((candidate) => candidate.key === image.key));
  }

  function closeImage() {
    dialogRef.current?.close();
    setActiveIndex(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }

  function showPrevious() {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + allImages.length) % allImages.length,
    );
  }

  function showNext() {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % allImages.length,
    );
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    pointerStartRef.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStartRef.current === null) {
      return;
    }

    const distance = event.clientX - pointerStartRef.current;
    pointerStartRef.current = null;

    if (Math.abs(distance) < 48) {
      return;
    }

    if (distance > 0) {
      showPrevious();
    } else {
      showNext();
    }
  }

  return (
    <>
      <div className="mix-gallery-sections">
        {sections.map((section) => (
          <section key={section.eventFolder} className="mix-gallery-section">
            <header className="mix-gallery-section-head">
              <h2>{section.eventLabel}</h2>
              <p className="mix-copy">{section.eventDescription}</p>
            </header>

            <div className="mix-gallery-grid">
              {section.images.map((image) => (
                <figure key={image.key} className="mix-gallery-tile">
                  <button
                    type="button"
                    className="mix-gallery-button"
                    onClick={(event) => openImage(image, event.currentTarget)}
                    aria-label={`Open image: ${image.alt}`}
                  >
                    <div
                      className="mix-gallery-frame"
                      style={{ aspectRatio: `${image.width} / ${image.height}` }}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1100px) 52vw, (min-width: 700px) 48vw, 100vw"
                        className="mix-gallery-image"
                        placeholder="blur"
                        blurDataURL={image.blurDataURL}
                      />
                    </div>
                  </button>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="mix-gallery-lightbox"
        aria-labelledby="mix-gallery-lightbox-caption"
        onCancel={(event) => {
          event.preventDefault();
          closeImage();
        }}
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeImage();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            showPrevious();
          }
          if (event.key === "ArrowRight") {
            showNext();
          }
        }}
      >
        {activeImage && activeIndex !== null ? (
          <div
            className="mix-gallery-lightbox-shell"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <div className="mix-gallery-lightbox-bar">
              <p aria-live="polite">
                {activeIndex + 1} / {allImages.length}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                className="mix-gallery-lightbox-close"
                onClick={closeImage}
                aria-label="Close image"
              >
                Close
              </button>
            </div>
            <div className="mix-gallery-lightbox-media">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="94vw"
                className="mix-gallery-lightbox-image"
                priority
              />
            </div>
            <div className="mix-gallery-lightbox-footer">
              <button
                type="button"
                className="mix-gallery-lightbox-control"
                onClick={showPrevious}
                aria-label="Previous image"
              >
                ← Previous
              </button>
              <p id="mix-gallery-lightbox-caption">{activeImage.caption}</p>
              <button
                type="button"
                className="mix-gallery-lightbox-control"
                onClick={showNext}
                aria-label="Next image"
              >
                Next →
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
