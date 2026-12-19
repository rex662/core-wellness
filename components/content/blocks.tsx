import Image from "next/image";
import Link from "next/link";

/** Gold hairline + eyebrow label used across the editorial pages. */
export function RuleEyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`type-eyebrow flex items-center gap-4 ${tone === "light" ? "text-gold" : ""}`}>
      <span aria-hidden className="h-px w-10 bg-gold" />
      {children}
    </p>
  );
}

/** Light serif headline with an italic tail, e.g. "Three small *steps.*" */
export function Headline({
  as: Tag = "h2",
  lead,
  italic,
  size = "l",
  stacked = false,
  italicClassName = "",
}: {
  as?: "h1" | "h2";
  lead: string;
  italic: string;
  size?: "xl" | "l";
  stacked?: boolean;
  italicClassName?: string;
}) {
  return (
    <Tag className={size === "xl" ? "type-display-xl" : "type-display-l"}>
      {lead}
      {stacked ? <br /> : " "}
      <em className={`font-normal italic ${italicClassName}`}>{italic}</em>
    </Tag>
  );
}

export function RuleLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link-rule self-start">
      {children}
    </Link>
  );
}

/** Charcoal split banner closing the editorial pages. */
export function ShopBanner({
  eyebrow,
  lead,
  italic,
  body,
  image,
  alt,
  cta = "Shop the ritual",
  href = "/shop",
}: {
  eyebrow: string;
  lead: string;
  italic: string;
  body: string;
  image: string;
  alt: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="bg-charcoal text-white">
      <div className="flex flex-col-reverse md:flex-row md:items-center">
        <div className="page-x flex flex-col gap-7 py-20 md:w-1/2 md:py-[108px]">
          <RuleEyebrow tone="light">{eyebrow}</RuleEyebrow>
          <Headline lead={lead} italic={italic} stacked italicClassName="text-gold" />
          <p className="type-body max-w-[386px]">{body}</p>
          <Link href={href} className="btn btn-inverse self-stretch md:w-[246px] md:self-start">
            {cta}
          </Link>
        </div>
        <div className="relative h-[420px] md:h-[640px] md:flex-1">
          <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
