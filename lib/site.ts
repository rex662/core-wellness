export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Core Wellness",
  description: "Clean, science-backed supplements for everyday wellness.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
  ],
};
