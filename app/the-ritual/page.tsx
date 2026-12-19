import type { Metadata } from "next";
import Image from "next/image";
import { Headline, RuleEyebrow, RuleLink, ShopBanner } from "@/components/content/blocks";

export const metadata: Metadata = {
  title: "The Ritual",
  description: "One strip, once a day. Seven sachets to a week, each holding a single dissolving strip with 22 actives.",
};

const steps = [
  { n: "01", title: "Tear the sachet", body: "Take one sachet from your pack and tear it open. Each sachet holds a single strip." },
  { n: "02", title: "Place on your tongue", body: "Lift out the strip and lay it flat on your tongue." },
  { n: "03", title: "Let it dissolve", body: "Give the strip a moment to dissolve. That’s your ritual for the day." },
];

export default function TheRitualPage() {
  return (
    <>
      <section className="page page-x flex flex-col gap-8 pt-14 pb-14 md:pt-[88px] md:pb-[88px]">
        <RuleEyebrow>The Ritual</RuleEyebrow>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Headline as="h1" size="xl" lead="One strip." italic="Once a day." stacked />
          <div className="flex flex-col gap-7 pb-[7px] lg:w-[398px]">
            <p className="type-body-l">
              Seven sachets to a week. Each one holds a single dissolving strip with 22 actives. No capsules to count or
              pill organisers to fill.
            </p>
            <a href="#how-to-take-it" className="link-rule self-start whitespace-pre">
              {"How to take it   ↓"}
            </a>
          </div>
        </div>
      </section>

      <figure>
        <div className="relative h-[360px] md:h-[626px]">
          <Image src="/images/journal-small-habit.jpg" alt="Rose travertine and brushed steel" fill priority sizes="100vw" className="object-cover" />
        </div>
        <figcaption className="page page-x type-small flex justify-between py-[18px] text-grey">
          <span className="whitespace-pre">{"01   /   ROSE TRAVERTINE"}</span>
          <span>MELBOURNE, AU</span>
        </figcaption>
      </figure>

      <section className="page page-x section-y flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-24">
        <div className="flex flex-col gap-7 lg:w-[514px] lg:shrink-0">
          <RuleEyebrow>The Idea</RuleEyebrow>
          <Headline lead="A place in your" italic="morning." stacked />
          <p className="type-body-l">
            Your morning already has a rhythm. The kettle goes on, the blinds come up, the first cup lands on the bench.
          </p>
          <p className="type-body">
            We wanted a supplement that could fit into one of those moments. A compounding pharmacist and a sports
            dietitian helped us bring 22 actives together on a single strip.
          </p>
          <p className="type-body">
            Keep a sachet where you’ll see it. Open one each day and let the strip dissolve on your tongue.
          </p>
          <RuleLink href="/science">
            <span className="whitespace-pre">{"Explore the science   ↗"}</span>
          </RuleLink>
        </div>
        <div className="relative h-[420px] lg:h-[638px] lg:flex-1">
          <Image
            src="/images/ritual-statement.jpg"
            alt="“Wellness isn’t a rush — it’s a ritual you keep” on a marble tray"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section id="how-to-take-it" className="scroll-mt-24 bg-paper">
        <div className="page page-x section-y flex flex-col gap-14">
          <div className="flex flex-col gap-[22px]">
            <RuleEyebrow>How to take it</RuleEyebrow>
            <Headline lead="Three small" italic="steps." />
          </div>
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-24">
            <div className="relative aspect-square lg:w-[540px] lg:shrink-0">
              <Image src="/images/ritual-dissolving-strip.jpg" alt="A rose strip dissolving" fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
            </div>
            <ol className="flex-1 border-t border-line">
              {steps.map((s) => (
                <li key={s.n} className="flex items-start gap-6 border-b border-line py-[34px] md:gap-9">
                  <span className="font-serif text-[40px] leading-[44px] italic md:text-[56px] md:leading-[60px] md:tracking-[-0.025em]">
                    {s.n}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="type-h3">{s.title}</h3>
                    <p className="type-body">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="page page-x section-y flex flex-col gap-[52px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="flex flex-col gap-6 lg:w-[642px] lg:shrink-0">
            <RuleEyebrow>Seven sachets</RuleEyebrow>
            <Headline lead="A week" italic="at a time." />
          </div>
          <p className="type-body-l lg:flex-1">
            Start on any day. Keep the pack beside something you reach for each morning, and take one sachet with you
            when you’re away.
          </p>
        </div>
        <div className="relative h-[300px] md:h-[536px]">
          <Image src="/images/ritual-sachet-tray.jpg" alt="Seven-compartment steel tray" fill sizes="100vw" className="object-cover" />
        </div>
        <ol className="grid grid-cols-4 gap-x-5 gap-y-8 md:grid-cols-7">
          {Array.from({ length: 7 }, (_, i) => (
            <li key={i} className="flex flex-col gap-[14px] border-t border-charcoal pt-[14px]">
              <span className="type-small text-grey">DAY</span>
              <span className="font-serif text-[40px] leading-[44px] italic md:text-[56px] md:leading-[60px]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <ShopBanner
        eyebrow="The Ritual Box"
        lead="Make it"
        italic="your own."
        body="Four weeks of daily strips, delivered to your door. Shipping is free across Australia."
        image="/images/shop-ritual-box.jpg"
        alt="The Ritual Box on travertine"
      />
    </>
  );
}
