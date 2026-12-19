import Link from "next/link";
import { CartButton } from "@/components/cart/cart-button";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-canvas/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page flex h-14 items-center justify-between">
        <Link href="/" className="text-[17px] font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-1 sm:gap-4">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-ink/80 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <CartButton />
        </nav>
      </div>
    </header>
  );
}
