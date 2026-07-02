import { readdir } from "node:fs/promises";
import path from "node:path";

import { EventsGalleryClient } from "@/components/EventsGalleryClient";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const GALLERY_ROOT = path.join(process.cwd(), "public", "galleryimages");

function hasSupportedImageExtension(fileName: string) {
  const extension = path.extname(fileName).toLowerCase();
  return IMAGE_EXTENSIONS.has(extension);
}

function normalizeFolderName(folderName: string) {
  return folderName.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}

function getEventSortRank(folderName: string) {
  const normalized = normalizeFolderName(folderName);

  if (normalized === "1 fan to millions" || normalized === "one fan to millions") {
    return 0;
  }

  if (normalized === "off the record") {
    return 1;
  }

  return 2;
}

function getEventLabel(folderName: string) {
  const normalized = normalizeFolderName(folderName);

  if (normalized === "1 fan to millions" || normalized === "one fan to millions") {
    return "1 FAN TO MILLIONS";
  }

  if (normalized === "off the record") {
    return "OFF THE RECORD";
  }

  return normalized.replace(/\b\w/g, (character) => character.toUpperCase());
}

function getPublicImagePath(eventFolder: string, fileName: string) {
  return `/galleryimages/${encodeURIComponent(eventFolder)}/${encodeURIComponent(fileName)}`;
}

export default async function EventsGalleryPage() {
  const directoryEntries = await readdir(GALLERY_ROOT, { withFileTypes: true });
  const eventFolders = directoryEntries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => {
      const rankDifference = getEventSortRank(a) - getEventSortRank(b);
      if (rankDifference !== 0) {
        return rankDifference;
      }

      return normalizeFolderName(a).localeCompare(normalizeFolderName(b), undefined, {
        numeric: true,
        sensitivity: "base",
      });
    });

  const eventSections = (await Promise.all(
    eventFolders.map(async (eventFolder) => {
      const imageFiles = (await readdir(path.join(GALLERY_ROOT, eventFolder)))
        .filter(hasSupportedImageExtension)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

      return {
        eventFolder,
        eventLabel: getEventLabel(eventFolder),
        images: imageFiles.map((fileName, index) => ({
          alt: `${getEventLabel(eventFolder)} event photo ${index + 1}`,
          key: `${eventFolder}/${fileName}`,
          src: getPublicImagePath(eventFolder, fileName),
        })),
      };
    }),
  )).filter((section) => section.images.length > 0);

  return (
    <>
      <section className="mix-gallery-page px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mx-auto w-full max-w-6xl">
          <header className="mix-page-head">
            <p className="mix-page-label">Events</p>
            <div className="mix-page-head-cols">
              <h1 className="mix-page-title">Gallery</h1>
              <p className="mix-copy">
                Panels, listening rooms, and late conversations — scenes from recent Mix
                programming.
              </p>
            </div>
          </header>

          {eventSections.length === 0 ? (
            <div className="mix-surface reveal p-5 sm:p-6">
              <p className="mix-copy m-0">
                No images found yet in `public/galleryimages` event folders.
              </p>
            </div>
          ) : (
            <EventsGalleryClient sections={eventSections} />
          )}
        </div>
      </section>
    </>
  );
}
