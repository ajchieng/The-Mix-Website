import { readdir } from "node:fs/promises";
import path from "node:path";

import type { Metadata } from "next";
import sharp from "sharp";

import { EventsGalleryClient } from "@/components/EventsGalleryClient";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  path: "/events/gallery",
  title: "Event Gallery",
  description:
    "Photography from recent Mix panels, listening rooms, and student music-industry gatherings.",
});

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const GALLERY_ROOT = path.join(process.cwd(), "public", "galleryimages");

const eventDetails: Record<
  string,
  {
    label: string;
    description: string;
    imageCopy: Array<{ alt: string; caption: string }>;
  }
> = {
  "one fan to millions": {
    label: "1 FAN TO MILLIONS",
    description:
      "A close-room conversation about turning early listeners into lasting audience.",
    imageCopy: [
      {
        alt: "A guest speaker addressing students at 1 Fan to Millions",
        caption: "The conversation opens.",
      },
      {
        alt: "Students listening during the 1 Fan to Millions event",
        caption: "Notes from the room.",
      },
      {
        alt: "A speaker responding to a student question at 1 Fan to Millions",
        caption: "Audience strategy, made practical.",
      },
      {
        alt: "Two guests in conversation at 1 Fan to Millions",
        caption: "Ideas in exchange.",
      },
      {
        alt: "The audience gathered at the 1 Fan to Millions event",
        caption: "A room built for questions.",
      },
      {
        alt: "A wide view of the 1 Fan to Millions speaker session",
        caption: "Cambridge, in session.",
      },
    ],
  },
  "off the record": {
    label: "OFF THE RECORD",
    description:
      "Unscripted perspectives on music, career, and the decisions nobody teaches in class.",
    imageCopy: [
      {
        alt: "Off The Record speakers seated in front of a student audience",
        caption: "Off The Record begins.",
      },
      {
        alt: "A guest sharing a story during Off The Record",
        caption: "Experience, without the polish.",
      },
      {
        alt: "Two speakers in a candid Off The Record exchange",
        caption: "The useful part of the conversation.",
      },
      {
        alt: "Students watching the Off The Record panel",
        caption: "The room listening closely.",
      },
      {
        alt: "An Off The Record guest speaking from the stage",
        caption: "A view from inside the industry.",
      },
      {
        alt: "Audience members at the Off The Record event",
        caption: "Questions continue after the panel.",
      },
    ],
  },
};

function hasSupportedImageExtension(fileName: string) {
  return IMAGE_EXTENSIONS.has(path.extname(fileName).toLowerCase());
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

function getEventDetails(folderName: string) {
  const normalized = normalizeFolderName(folderName);
  const details = eventDetails[normalized];

  return (
    details ?? {
      label: normalized.replace(/\b\w/g, (character) => character.toUpperCase()),
      description: "Scenes from a recent Mix event.",
      imageCopy: [],
    }
  );
}

function getPublicImagePath(eventFolder: string, fileName: string) {
  return `/galleryimages/${encodeURIComponent(eventFolder)}/${encodeURIComponent(fileName)}`;
}

async function getImageData(eventFolder: string, fileName: string, index: number) {
  const localPath = path.join(GALLERY_ROOT, eventFolder, fileName);
  const [metadata, placeholderBuffer] = await Promise.all([
    sharp(localPath).metadata(),
    sharp(localPath).resize({ width: 32 }).jpeg({ quality: 45 }).toBuffer(),
  ]);
  const details = getEventDetails(eventFolder);
  const copy = details.imageCopy[index];

  return {
    alt: copy?.alt ?? `${details.label} event scene`,
    blurDataURL: `data:image/jpeg;base64,${placeholderBuffer.toString("base64")}`,
    caption: copy?.caption ?? details.description,
    height: metadata.height ?? 900,
    key: `${eventFolder}/${fileName}`,
    src: getPublicImagePath(eventFolder, fileName),
    width: metadata.width ?? 1200,
  };
}

export default async function EventsGalleryPage() {
  const directoryEntries = await readdir(GALLERY_ROOT, { withFileTypes: true });
  const eventFolders = directoryEntries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => {
      const rankDifference = getEventSortRank(a) - getEventSortRank(b);
      return (
        rankDifference ||
        normalizeFolderName(a).localeCompare(normalizeFolderName(b), undefined, {
          numeric: true,
          sensitivity: "base",
        })
      );
    });

  const eventSections = (
    await Promise.all(
      eventFolders.map(async (eventFolder) => {
        const imageFiles = (await readdir(path.join(GALLERY_ROOT, eventFolder)))
          .filter(hasSupportedImageExtension)
          .sort((a, b) =>
            a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
          );
        const details = getEventDetails(eventFolder);

        return {
          eventFolder,
          eventLabel: details.label,
          eventDescription: details.description,
          images: await Promise.all(
            imageFiles.map((fileName, index) => getImageData(eventFolder, fileName, index)),
          ),
        };
      }),
    )
  ).filter((section) => section.images.length > 0);

  return (
    <section className="mix-gallery-page px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mix-page-head">
          <div className="mix-page-head-cols">
            <h1 className="mix-page-title">Inside the room.</h1>
            <p className="mix-copy mix-page-standfirst">
              Panels, listening rooms, and the late conversations after — photographs
              from recent Mix programming.
            </p>
          </div>
        </header>

        {eventSections.length === 0 ? (
          <div className="mix-empty-band">
            <h2 className="mix-empty-title">The gallery is between sets.</h2>
            <p className="mix-copy">New event photography will appear here soon.</p>
          </div>
        ) : (
          <EventsGalleryClient sections={eventSections} />
        )}
      </div>
    </section>
  );
}
