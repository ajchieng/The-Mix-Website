import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";

import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/900.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
const siteDescription =
  "The Mix is a music networking and business organization based at Harvard and Berklee, with members from Babson, Northeastern, and Emerson.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "The Mix",
  title: "The Mix | Harvard + Berklee",
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Mix | Harvard + Berklee",
    description: siteDescription,
    url: "/",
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
        <script
          // Set the saved theme before first paint so the page never flashes
          // the wrong palette. Defaults to "mono" (the minimal look).
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("mix-theme");document.documentElement.setAttribute("data-theme",t==="glow"?"glow":"mono");}catch(e){document.documentElement.setAttribute("data-theme","mono");}})();`,
          }}
        />
        <div className="mix-site-shell">
          <NavBar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
