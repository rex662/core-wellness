"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

/**
 * Nav · Solid / Transparent. On the home page it sits transparent over the hero and
 * turns solid white with a 1px rule once the hero leaves the viewport.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart, open } = useCart();
  const count = cart?.totalQuantity ?? 0;

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  const transparent = overHero && !scrolled;

  return (
    <>
      <header
        className={`top-0 z-40 w-full transition-colors duration-300 ${
          overHero ? "fixed" : "sticky"
        } ${transparent ? "text-white" : "border-b border-line bg-white text-charcoal"}`}
      >
        <div className="page page-x flex items-center justify-between py-[19px] xl:py-[30px]">
          {/* Mobile: menu */}
          <button
            type="button"
            className="-m-2 p-2 xl:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <Icon name="menu" />
          </button>

          <div className="xl:w-[300px]">
            <Link href="/" className="type-compact-mark xl:type-wordmark whitespace-nowrap" aria-label={siteConfig.name}>
              {siteConfig.wordmark}
            </Link>
          </div>

          <nav aria-label="Main" className="hidden items-center gap-[38px] xl:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="type-eyebrow transition-opacity hover:opacity-60"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-[28px] xl:w-[300px]">
            <Link href="/account" className="hidden xl:block" aria-label="Account">
              <Icon name="account" />
            </Link>
            <button
              type="button"
              onClick={open}
              className="-m-2 flex items-center gap-[6px] p-2"
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
            >
              <Icon name="bag-dark" />
              <span className="type-small flex size-[19px] items-center justify-center rounded-full bg-rose tracking-normal text-charcoal">
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} bagCount={count} onOpenBag={open} />
    </>
  );
}
