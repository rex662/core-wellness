import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TopicNav } from "@/components/content/topic-nav";
import { Accordion } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about the daily strip, orders and delivery, and subscriptions.",
};

// Optional: a mailto/contact URL for the support buttons. Falls back to this page's contact block.
const contactHref = process.env.NEXT_PUBLIC_CONTACT_URL || "#contact";

const sections = [
  {
    id: "the-daily-strip",
    title: "The daily strip",
    items: [
      { q: "How do I take my strip?", a: "Tear open one sachet, place the strip on your tongue and let it dissolve. Take one strip a day, following the directions on the label." },
      { q: "What’s in each strip?", a: <>Each strip contains 22 actives. See the <Link href="/science" className="underline underline-offset-4">full formulation</Link> for the ingredient list, forms and amounts.</> },
      { q: "Who developed the formulation?", a: "CORE was developed with a compounding pharmacist and a sports dietitian." },
      { q: "How is each batch tested?", a: "An independent Melbourne laboratory tests the raw materials, the blend and the finished strip." },
    ],
  },
  {
    id: "shipping",
    title: "Orders & delivery",
    items: [
      { q: "How much is shipping?", a: "Shipping is free within Australia. All prices are shown in Australian dollars." },
      { q: "Where can I find my previous orders?", a: "Log in and open Orders. Select an order number to see the details of that purchase." },
      { q: "How do I update my delivery address?", a: "Open Addresses in your account. If an order is already on its way, contact our team with the order number." },
    ],
  },
  {
    id: "subscriptions",
    title: "Subscriptions",
    items: [
      { q: "How often will my box arrive?", a: "The Ritual Box includes 28 daily strips. The standard delivery interval is four weeks." },
      { q: "Can I skip or pause a delivery?", a: "Yes. Open Subscription in your account, then choose Skip for one delivery or Pause for a longer break." },
      { q: "Can I add another product?", a: "Open Subscription and choose the pack you want under Add to your next box." },
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: sections.flatMap((s) =>
    s.items
      .filter((i) => typeof i.a === "string")
      .map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-paper">
        <div className="page page-x flex flex-col gap-10 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24">
          <div className="flex flex-col gap-6">
            <p className="type-eyebrow">Customer care</p>
            <h1 className="type-display-l">
              Frequently asked <em className="font-normal italic">questions.</em>
            </h1>
          </div>
          <div className="flex flex-col gap-4 lg:w-[286px] lg:shrink-0">
            <p className="type-body">Can’t find what you’re looking for? Ask our Melbourne team.</p>
            <a href={contactHref} className="link-rule self-start whitespace-pre">
              {"Contact us  ↗"}
            </a>
          </div>
        </div>
      </section>

      <section className="page page-x flex flex-col gap-12 py-16 lg:flex-row lg:items-start lg:gap-[76px] lg:py-28">
        <aside className="hidden flex-col gap-[26px] lg:sticky lg:top-[125px] lg:flex lg:w-[348px] lg:shrink-0">
          <p className="type-eyebrow">Browse by topic</p>
          <TopicNav topics={sections.map(({ id, title }) => ({ id, label: title }))} />
          <div className="relative h-[284px] w-[254px]">
            <Image src="/images/science-seal.jpg" alt="" fill sizes="254px" className="object-cover" />
          </div>
        </aside>
        <div className="flex flex-1 flex-col gap-16">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="flex scroll-mt-28 flex-col gap-5">
              <h2 id={`${s.id}-h`} className="type-h3">
                {s.title}
              </h2>
              <div className="border-t border-line">
                {s.items.map((item, i) => (
                  <Accordion key={item.q} question={item.q} defaultOpen={i === 0}>
                    {item.a}
                  </Accordion>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-rose">
        <div className="page page-x flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-[66px]">
          <div className="flex flex-col gap-3">
            <h2 className="type-h2">
              Still have <em className="italic">a question?</em>
            </h2>
            <p className="type-body">For questions about an order, please include your order number.</p>
          </div>
          {contactHref !== "#contact" && (
            <a href={contactHref} className="btn btn-primary md:w-[238px]">
              Contact us
            </a>
          )}
        </div>
      </section>
    </>
  );
}
