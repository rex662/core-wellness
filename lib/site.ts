export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "CORE Wellness",
  wordmark: "CORE · WELLNESS",
  description: "Twenty-two actives on a single dissolving strip. Made & tested in Melbourne.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "The Ritual", href: "/the-ritual" },
    { label: "Science", href: "/science" },
    { label: "Journal", href: "/journal" },
  ],
  /** Product handles used by the "Shop the ritual", "15-day reset" and "Duo" calls to action. */
  handles: {
    ritualBox: process.env.NEXT_PUBLIC_HANDLE_RITUAL_BOX || "the-ritual-box",
    reset: process.env.NEXT_PUBLIC_HANDLE_RESET || "the-15-day-reset",
    week: process.env.NEXT_PUBLIC_HANDLE_WEEK || "the-week",
  },
  footer: [
    {
      title: "Shop",
      links: [
        { label: "The Week", href: "/products/the-week" },
        { label: "The 15-Day Reset", href: "/products/the-15-day-reset" },
        { label: "The Ritual Box", href: "/products/the-ritual-box" },
      ],
    },
    {
      title: "Learn",
      links: [
        { label: "The Ritual", href: "/the-ritual" },
        { label: "Science", href: "/science" },
        { label: "Journal", href: "/journal" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "FAQs", href: "/faq" },
        { label: "Shipping & returns", href: "/faq#shipping" },
        { label: "Contact", href: "/faq#contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/the-ritual" },
        { label: "My account", href: "/account" },
        { label: "Privacy", href: "/privacy" },
      ],
    },
  ],
};
