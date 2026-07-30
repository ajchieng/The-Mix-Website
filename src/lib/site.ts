export const pillars = [
  {
    title: "Artist Networking",
    description:
      "Build direct relationships between student artists, producers, and business-minded collaborators.",
  },
  {
    title: "Industry Exposure",
    description:
      "Run panels, listening rooms, and guest sessions with alumni and professionals from music and media.",
  },
  {
    title: "Career Development",
    description:
      "Support members with project launches, branding strategy, and business fundamentals for sustainable careers.",
  },
];

export const eventsLinks = [
  { label: "Calendar", href: "/events/calendar" },
  { label: "Gallery", href: "/events/gallery" },
] as const;

export const aboutLinks = [
  { label: "Mission", href: "/about/mission" },
  { label: "Founders", href: "/about/founder" },
  { label: "Team", href: "/about/team" },
] as const;

export const joinLinks = [
  { label: "Apply", href: "/students/apply" },
  { label: "Mailing List", href: "/students/mailing-list" },
  { label: "Student FAQs", href: "/students/faqs" },
] as const;

export const primaryNavigation = [
  { label: "Programs", href: "/programs" },
  { label: "Events", links: eventsLinks },
  { label: "About", links: aboutLinks },
  { label: "Contact", href: "/contact" },
  { label: "Press", href: "/press" },
] as const;

export const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Programs", href: "/programs" },
      ...eventsLinks,
    ],
  },
  {
    heading: "About",
    links: [
      ...aboutLinks,
      { label: "Press & Media", href: "/press" },
    ],
  },
  {
    heading: "Join",
    links: [
      ...joinLinks,
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Follow",
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/themixnetwork_/reels/",
        external: true,
      },
    ],
  },
] as const;

export const upcomingMoments: Array<{
  title: string;
  detail: string;
  date: string;
}> = [];

export const partnerBenefits = [
  "Access to high-potential student talent across performance, production, and strategy.",
  "Co-branded campus events with targeted student and alumni participation.",
  "Early relationship-building with future founders and music-business operators.",
];
