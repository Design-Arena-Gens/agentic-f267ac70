export type NavItem = {
  label: string;
  href: string;
  description: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    description:
      "National overview, strategic priorities, and real-time announcements.",
  },
  {
    label: "Government",
    href: "/government",
    description:
      "Explore the Federal Council, Parliament, and cantonal collaboration.",
  },
  {
    label: "Services",
    href: "/services",
    description:
      "Access essential digital services for residents, businesses, and visitors.",
  },
  {
    label: "Laws & Data",
    href: "/laws-data",
    description:
      "Review legislation, transparency dashboards, and official statistics.",
  },
  {
    label: "About",
    href: "/about",
    description:
      "Understand Switzerland’s values, identity, and strategic programmes.",
  },
  {
    label: "Contact",
    href: "/contact",
    description:
      "Get in touch with federal departments, embassies, and support lines.",
  },
];
