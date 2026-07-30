import type { Metadata } from "next";

const socialImage = {
  url: "/homepageimages/offtherecordi1.jpg",
  width: 2400,
  height: 1600,
  alt: "Students and music-industry guests gathered at a Mix event",
};

type PageMetadataOptions = {
  path: `/${string}` | "/";
  title: string;
  description: string;
};

export function buildPageMetadata({
  path,
  title,
  description,
}: PageMetadataOptions): Metadata {
  const socialTitle = path === "/" ? "The Mix | Harvard + Berklee" : `${title} | The Mix`;

  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: "The Mix",
      images: [socialImage],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}
