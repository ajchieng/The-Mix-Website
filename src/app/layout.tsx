import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";

import "@fontsource-variable/league-gothic";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "./globals.css";

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
const siteDescription =
  "The Mix is a music networking and business organization based at Harvard and Berklee, with members from Babson, Northeastern, and Emerson.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "The Mix",
  title: {
    default: "The Mix | Harvard + Berklee",
    template: "%s | The Mix",
  },
  description: siteDescription,
  openGraph: {
    title: "The Mix | Harvard + Berklee",
    description: siteDescription,
    siteName: "The Mix",
    images: [
      {
        url: "/homepageimages/offtherecordi1.jpg",
        width: 2400,
        height: 1600,
        alt: "The Mix student music industry event",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "The Mix | Harvard + Berklee",
    description: siteDescription,
    images: ["/homepageimages/offtherecordi1.jpg"],
  },
  icons: {
    icon: "/homepageimages/mix_logo_white.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject
          data-* attributes onto <body> before hydration, which React would
          otherwise flag as a mismatch. */}
      <body className="antialiased" suppressHydrationWarning>
        <a className="mix-skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="mix-site-shell">
          <NavBar />
          <main id="main-content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
