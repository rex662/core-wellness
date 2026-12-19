import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function AppMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex size-[52px] items-center justify-center rounded-[13px] bg-rose font-serif text-[32px] leading-[40px] text-charcoal ${className}`}
      aria-hidden
    >
      C
    </span>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="page page-x flex flex-col gap-8 py-12 xl:py-[72px]">
        <div className="flex flex-col gap-10 xl:flex-row xl:justify-between">
          <div className="flex flex-col gap-4 xl:w-[360px]">
            <AppMark />
            <p className="type-wordmark">{siteConfig.wordmark}</p>
            <p className="type-caption">Made &amp; tested in Melbourne</p>
          </div>
          <nav aria-label="Footer" className="grid flex-1 grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 xl:flex xl:justify-between">
            {siteConfig.footer.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <p className="type-eyebrow text-gold">{col.title}</p>
                {col.links.map((l) => (
                  <Link key={l.label} href={l.href} className="type-caption transition-opacity hover:opacity-60">
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="h-px bg-white/15" />
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="type-caption whitespace-pre-wrap">{"© CORE Wellness     ·     ABN pending     ·     AUD"}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
            {["VISA", "Mastercard", "Apple Pay", "Afterpay"].map((m) => (
              <li key={m} className="type-small bg-white px-2 py-1 normal-case text-charcoal">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
