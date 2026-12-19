"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/lib/site";

/** Menu · Mobile: full-screen charcoal sheet. */
export function MobileMenu({
  open,
  onClose,
  bagCount,
  onOpenBag,
}: {
  open: boolean;
  onClose: () => void;
  bagCount: number;
  onOpenBag: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Close when navigating.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Menu"
      className="drawer drawer-left fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-charcoal p-0 text-white xl:hidden"
    >
      <div className="flex min-h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/15 p-3">
          <button type="button" onClick={onClose} className="flex size-10 items-center justify-center" aria-label="Close menu">
            <Icon name="close-light" />
          </button>
          <Link href="/" className="type-compact-mark">
            {siteConfig.wordmark}
          </Link>
          <Link href="/shop" className="flex size-10 items-center justify-center" aria-label="Shop all">
            <Icon name="search-light" />
          </Link>
        </div>

        <nav aria-label="Mobile" className="flex flex-col gap-3 px-5 py-[54px]">
          <p className="type-eyebrow text-gold">Explore</p>
          <ul className="pt-[10px]">
            {siteConfig.nav.map((item, i) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-[11px] ${active ? "text-gold" : ""}`}
                  >
                    <span className={`font-serif text-[56px] leading-[60px] tracking-[-0.025em] ${active ? "italic" : ""}`}>
                      {item.label}
                    </span>
                    <span className="type-small text-gold">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto px-5 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-[22px] border-y border-white/15 py-[30px]">
            <Link href="/account" className="flex items-center justify-between">
              <span className="type-eyebrow">My account</span>
              <span aria-hidden>↗</span>
            </Link>
            <button
              type="button"
              className="flex items-center justify-between text-left"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
            >
              <span className="type-eyebrow">Bag ({bagCount})</span>
              <span aria-hidden>↗</span>
            </button>
            <Link href="/faq" className="flex items-center justify-between">
              <span className="type-eyebrow">FAQs</span>
              <span aria-hidden>↗</span>
            </Link>
          </div>
          <div className="type-small flex items-center justify-between py-[25px]">
            <span className="whitespace-pre">{"AUSTRALIA   /   AUD"}</span>
            <span className="text-gold">Free AU shipping</span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
