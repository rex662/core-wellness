import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import {
  ingredientGroups,
  journalStories,
  ritualSteps,
  sciencePrinciples,
  trustStatements,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";
import type { Product } from "@/lib/shopify/types";

export function Hero() {
  return (
    <section className="relative flex flex-col bg-charcoal text-white md:min-h-[734px] md:justify-end">
      {/* Mobile: image on top. Tablet+: full-bleed behind the copy. */}
      <div className="relative h-[336px] md:absolute md:inset-0 md:h-auto">
        <Image
          src="/images/hero.jpg"
          alt="Rose CORE box opened to show gold sachets"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-charcoal/12" />
      </div>

      <div className="page page-x relative flex flex-col gap-[30px] pt-10 md:pt-[140px] xl:pt-[160px]">
        <div className="rise-in flex flex-col gap-[30px]">
          <p className="flex items-center gap-3 text-gold">
            <span className="h-px w-[38px] bg-gold" />
            <span className="type-eyebrow">Daily supplement strips</span>
          </p>
          <h1 className="type-display-xl">
            Your Day,
            <br />
            <em className="font-normal text-gold italic">Distilled.</em>
          </h1>
          <p className="type-body max-w-[432px] opacity-93">
            Twenty-two actives on a single dissolving strip. Seven sachets to a week. No capsules, no counting, no clutter
            on the counter.
          </p>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:gap-4">
            <Link href={`/products/${siteConfig.handles.ritualBox}`} className="btn btn-inverse btn-sm sm:w-[188px]">
              Shop the ritual
            </Link>
            <Link href="/#whats-inside" className="btn btn-ghost btn-sm sm:w-[172px]">
              What’s inside
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-[22px] pt-6 pb-6 md:pt-[60px] md:pb-[44px]">
          <div className="h-px bg-white/22" />
          <div className="type-eyebrow flex items-center justify-between text-[10px] opacity-80 md:text-[12px]">
            <div className="flex w-full items-center justify-between gap-3 whitespace-nowrap md:w-auto md:gap-[36px] md:justify-start">
              <span>7 sachets<span className="hidden md:inline"> per pack</span></span>
              <span aria-hidden className="md:hidden">·</span>
              <span>1 strip daily</span>
              <span aria-hidden className="md:hidden">·</span>
              <span>Free AU shipping</span>
            </div>
            <a href="#the-ritual" className="hidden whitespace-pre md:block">
              {"SCROLL   ↓"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="bg-rose" aria-label="Our standards">
      <ul className="page page-x type-eyebrow grid grid-cols-2 gap-y-4 py-[22px] text-[10px] md:flex md:items-center md:justify-between md:text-[12px]">
        {trustStatements.map((t, i) => (
          <li key={t} className="flex items-center gap-[clamp(1rem,8vw,7.5rem)] even:justify-end md:even:justify-start">
            {i > 0 && <span aria-hidden className="hidden text-[14px] tracking-normal md:inline">·</span>}
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  italic,
  size = "display",
  tone = "dark",
  className = "",
  children,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  size?: "display" | "h2";
  tone?: "dark" | "light" | "muted";
  className?: string;
  children?: React.ReactNode;
}) {
  const eyebrowColor = tone === "light" ? "text-gold" : tone === "muted" ? "text-grey" : "";
  return (
    <div className={`flex flex-col gap-[18px] xl:gap-5 ${className}`}>
      <p className={`type-eyebrow ${eyebrowColor}`}>{eyebrow}</p>
      <h2 className={size === "display" ? "type-display-l" : "type-h2"}>
        {title}
        {italic && (
          <>
            {" "}
            <em className={`font-normal italic ${tone === "light" ? "text-gold" : ""}`}>{italic}</em>
          </>
        )}
      </h2>
      {children}
    </div>
  );
}

export function RitualSteps() {
  return (
    <section id="the-ritual" className="page page-x section-y flex scroll-mt-24 flex-col gap-10 xl:gap-16">
      <SectionIntro eyebrow="The Ritual" title="One strip." italic="Once a day." />
      <ol className="grid gap-12 md:grid-cols-3 md:gap-6">
        {ritualSteps.map((s) => (
          <li key={s.n} className="flex flex-col gap-6">
            <div className="relative aspect-square">
              <Image src={s.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <p className="flex items-baseline gap-3 xl:gap-[22px]">
              <span className="font-serif text-[24px] leading-[30px] italic xl:text-[56px] xl:leading-[60px] xl:tracking-[-0.025em]">
                {s.n}
              </span>
              <span className="type-body-l xl:type-h3">{s.title}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Science({ image = "/images/science-marble.jpg" }: { image?: string }) {
  return (
    <section className="bg-charcoal text-white">
      <div className="page page-x flex flex-col gap-12 py-20 md:py-[120px] xl:flex-row xl:gap-[98px]">
        <div className="flex flex-col gap-7 xl:w-[486px] xl:shrink-0">
          <SectionIntro eyebrow="The Science" title="Formulated like a" italic="prescription." size="h2" tone="light" />
          <p className="type-body max-w-[402px] opacity-67">
            Developed with a compounding pharmacist and a sports dietitian, then verified by an independent Melbourne
            laboratory on every batch.
          </p>
          <div className="relative h-[262px] xl:h-[365px]">
            <Image src={image} alt="Rose box and gold sachet on marble" fill sizes="(min-width: 1280px) 486px, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-[34px]">
          <ul>
            {sciencePrinciples.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 border-t border-white/15 py-7">
                <h3 className="type-h3">{p.title}</h3>
                <p className="type-body max-w-[554px] opacity-68">{p.body}</p>
              </li>
            ))}
          </ul>
          <Link href="/science" className="link-rule self-start text-gold">
            Read the full formulation
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Collection({ products }: { products: Product[] }) {
  return (
    <section className="bg-paper">
      <div className="page page-x section-y flex flex-col gap-10 xl:gap-[52px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionIntro eyebrow="The Collection" title="Three ways to begin." size="h2" tone="muted" className="md:pb-[6px]" />
          <Link href="/shop" className="link-rule self-start md:self-auto">
            {"VIEW THE STORE   ↗"}
          </Link>
        </div>
        <ul className="grid gap-12 md:grid-cols-3 md:gap-[30px]">
          {products.slice(0, 3).map((p, i) => (
            <li key={p.id}>
              <ProductCard product={p} priority={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FifteenDays({ price }: { price?: string }) {
  return (
    <section className="relative flex h-[693px] flex-col items-center justify-end pb-0 md:h-[810px] md:pb-[100px]">
      <Image
        src="/images/15-days-to-become.jpg"
        alt="15 days to become"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <Link
        href={`/products/${siteConfig.handles.reset}`}
        className="btn btn-primary relative w-full max-w-[350px] md:w-[366px] md:max-w-none"
      >
        Start your 15-day reset{price ? ` — ${price}` : ""}
      </Link>
    </section>
  );
}

export function IngredientTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid gap-10 md:grid-cols-2 ${compact ? "md:grid-cols-1" : "xl:gap-x-[88px] xl:gap-y-[56px]"}`}>
      {ingredientGroups.map((g) => (
        <div key={g.title}>
          <div className="flex items-center justify-between pb-[18px]">
            <h3 className="type-h3 italic">{g.title}</h3>
            <span className="type-small">Per strip</span>
          </div>
          <ul className="border-t border-line">
            {g.items.map((i) => (
              <li key={i.name} className="flex items-center gap-2 border-b border-line py-[14px]">
                <span className="type-label w-[113px] shrink-0 md:w-[174px]">{i.name}</span>
                <span className="type-caption flex-1 text-grey">{i.form}</span>
                <span className="type-label whitespace-nowrap">{i.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function WhatsInside() {
  return (
    <section id="whats-inside" className="page page-x section-y flex scroll-mt-24 flex-col gap-10 xl:gap-14">
      <SectionIntro eyebrow="What’s inside" title="Twenty-two" italic="actives.">
        <p className="type-caption text-grey">
          Sample formulation only. Ingredients, forms and doses are illustrative, not product directions.
        </p>
      </SectionIntro>
      <IngredientTable />
      <Link href="/science" className="link-rule self-start">
        {"READ THE FULL FORMULATION   ↗"}
      </Link>
    </section>
  );
}

export function SubscribeBanner({ price, compareAt }: { price?: string; compareAt?: string }) {
  return (
    <section className="flex flex-col bg-rose xl:flex-row xl:items-center">
      <div className="relative h-[688px] xl:h-[780px] xl:w-1/2 xl:shrink-0">
        <Image src="/images/subscribe-travertine.jpg" alt="Quiet habits stay" fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col gap-6 px-5 py-20 md:px-10 xl:px-[96px] xl:py-9">
        <p className="type-eyebrow">Subscribe &amp; save</p>
        <h2 className="type-display-l">
          Quiet Habits <em className="font-normal italic">Stay</em>
        </h2>
        <p className="type-body-l">
          Save 10% on The Ritual Box. A fresh supply of 28 strips arrives every four weeks, with free shipping across
          Australia.
        </p>
        <p className="type-body">Skip a delivery or pause anytime.</p>
        <Link href={`/products/${siteConfig.handles.ritualBox}`} className="btn btn-primary self-start md:w-[258px]">
          Subscribe{price ? ` — ${price}` : ""}
          {compareAt && <span className="sr-only">, was {compareAt}</span>}
        </Link>
      </div>
    </section>
  );
}

export function JournalTeaser() {
  return (
    <section className="page page-x section-y flex flex-col gap-10 xl:gap-12">
      <SectionIntro eyebrow="The Journal" title="Notes on" italic="ritual." />
      <ul className="grid gap-12 md:grid-cols-3 md:gap-6">
        {journalStories.map((s) => (
          <li key={s.title}>
            <Link href={s.href} className="group flex flex-col gap-[18px]">
              <div className="relative aspect-[350/315] overflow-hidden md:aspect-[400/382]">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
                />
              </div>
              <p className="type-small whitespace-pre text-grey">{`${s.category}   /   ${s.minutes} MIN`}</p>
              <h3 className="type-h3">{s.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
