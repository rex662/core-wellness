import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Headline, RuleEyebrow, RuleLink } from "@/components/content/blocks";
import { BatchLookup } from "@/components/content/batch-lookup";

export const metadata: Metadata = {
  title: "Science & formulation",
  description:
    "Twenty-two actives on one strip, developed with a compounding pharmacist and a sports dietitian and tested three times by an independent Melbourne laboratory.",
};

const stages = [
  { n: "01", label: "Before blending", title: "Raw materials", body: "The laboratory tests the raw materials before they come together in the formulation." },
  { n: "02", label: "After mixing", title: "The blend", body: "The second test looks at the combined blend, before it is made into strips." },
  { n: "03", label: "In its final form", title: "Finished strip", body: "The laboratory tests the finished strip for the third and final check on each batch." },
];

export default function SciencePage() {
  return (
    <>
      <section className="bg-charcoal text-white">
        <div className="flex flex-col lg:flex-row lg:items-center">
          <div className="relative h-[420px] lg:h-[780px] lg:w-[49%] lg:shrink-0">
            <Image src="/images/science-water-drop.jpg" alt="A drop of water on rose travertine" fill priority sizes="(min-width: 1024px) 49vw, 100vw" className="object-cover" />
          </div>
          <div className="page-x flex flex-col gap-8 py-16 lg:px-[86px] lg:py-[72px]">
            <RuleEyebrow tone="light">The Science</RuleEyebrow>
            <h1 className="type-display-xl">
              Formulated
              <br />
              like a
              <br />
              <em className="font-normal text-gold italic">prescription.</em>
            </h1>
            <p className="type-body-l max-w-[474px]">
              Developed with a compounding pharmacist and a sports dietitian, then verified by an independent Melbourne
              laboratory on every batch.
            </p>
            <a href="#testing" className="link-rule self-start whitespace-pre text-gold">
              {"How we test   ↓"}
            </a>
          </div>
        </div>
      </section>

      <section className="page page-x section-y flex flex-col gap-12 lg:gap-[72px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <RuleEyebrow>The Formulation</RuleEyebrow>
            <Headline lead="Twenty-two actives." italic="One strip." stacked />
          </div>
          <p className="type-body-l lg:w-[460px]">
            We started with a practical question: could we bring a daily supplement routine together in a format small
            enough to slip into a pocket?
          </p>
        </div>
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-24">
          <div className="flex flex-col gap-[26px] lg:w-[516px] lg:shrink-0">
            <h2 className="type-h3">Two perspectives</h2>
            <p className="type-body">
              A compounding pharmacist and a sports dietitian worked together on the formulation. The brief was simple:
              bring all 22 actives together in one daily strip.
            </p>
            <div className="h-px bg-line" />
            <h2 className="type-h3">One daily sachet</h2>
            <p className="type-body">
              Each sachet contains one strip. Open it, place the strip on your tongue and let it dissolve. Seven sachets
              make up one week.
            </p>
            <RuleLink href="/the-ritual">
              <span className="whitespace-pre">{"Explore the ritual   ↗"}</span>
            </RuleLink>
          </div>
          <div className="relative h-[360px] lg:h-[555px] lg:flex-1">
            <Image src="/images/ritual-dissolving-strip.jpg" alt="A rose strip dissolving" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="testing" className="scroll-mt-24 bg-paper">
        <div className="relative h-[300px] md:h-[498px]">
          <Image src="/images/journal-small-habit.jpg" alt="Brushed steel and rose travertine" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="page page-x section-y flex flex-col gap-12 lg:gap-[76px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-6">
              <RuleEyebrow>Independent Testing</RuleEyebrow>
              <Headline lead="Tested three" italic="times over." stacked />
            </div>
            <p className="type-body-l lg:w-[422px]">
              An independent Melbourne laboratory tests every batch at three stages, from the raw materials to the strip
              that goes into your sachet.
            </p>
          </div>
          <ol className="border-t border-charcoal">
            {stages.map((s) => (
              <li key={s.n} className="flex flex-col gap-4 border-b border-line py-10 md:flex-row md:items-center md:gap-12 md:py-[50px]">
                <span className="font-serif text-[56px] leading-[60px] tracking-[-0.03em] italic md:w-[202px] md:shrink-0 md:text-[80px] md:leading-[80px]">
                  {s.n}
                </span>
                <div className="flex flex-col gap-[7px] md:w-[448px] md:shrink-0">
                  <span className="type-small">{s.label.toUpperCase()}</span>
                  <h3 className="type-mobile">{s.title}</h3>
                </div>
                <p className="type-body md:flex-1">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page md:page-x section-y">
        <div className="flex flex-col bg-charcoal text-white md:flex-row md:items-center">
          <div className="relative h-[360px] md:h-[604px] md:w-[42%] md:shrink-0">
            <Image src="/images/science-seal.jpg" alt="Embossed CORE Wellness seal on brushed steel" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col gap-7 px-5 py-14 md:px-[78px] md:py-[68px]">
            <RuleEyebrow tone="light">Batch Records</RuleEyebrow>
            <h2 className="type-h2">
              Certificate of
              <br />
              <em className="text-gold italic">Analysis</em>
            </h2>
            <p className="type-body">
              Enter the batch number on your pack to find the laboratory report for your strips.
            </p>
            <BatchLookup />
          </div>
        </div>
      </section>

      <section className="bg-rose">
        <div className="page page-x flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-[88px]">
          <div className="flex flex-col gap-4">
            <p className="type-eyebrow">The Ritual Box</p>
            <h2 className="type-h2">
              Make it a daily <em className="italic">ritual.</em>
            </h2>
          </div>
          <Link href="/shop" className="btn btn-primary md:w-[240px]">
            Shop the ritual
          </Link>
        </div>
      </section>
    </>
  );
}
