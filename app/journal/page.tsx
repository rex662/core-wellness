import type { Metadata } from "next";
import Image from "next/image";
import { RuleEyebrow, RuleLink } from "@/components/content/blocks";
import { JournalIndex, type Story } from "@/components/content/journal-index";
import { Newsletter } from "@/components/sections/newsletter";

export const metadata: Metadata = {
  title: "Journal",
  description: "Stories on rituals, science and design from CORE Wellness.",
};

// Individual articles aren't designed yet, so each card points at the page that covers its topic.
const stories: Story[] = [
  { title: "What happens at each stage of testing?", topic: "Science", image: "/images/science-water-drop.jpg", href: "/science#testing" },
  { title: "A place in your morning", topic: "Rituals", image: "/images/ritual-statement.jpg", href: "/the-ritual" },
  { title: "Why seven sachets?", topic: "Design", image: "/images/ritual-sachet-tray.jpg", href: "/the-ritual#how-to-take-it" },
  { title: "Inside a dissolving strip", topic: "Science", image: "/images/ritual-dissolving-strip.jpg", href: "/science" },
  { title: "On stone and brushed steel", topic: "Design", image: "/images/journal-small-habit.jpg", href: "/the-ritual" },
  { title: "The first fifteen days", topic: "Rituals", image: "/images/15-days-to-become.jpg", href: "/shop" },
];

export default function JournalPage() {
  return (
    <>
      <header className="page page-x flex flex-col gap-6 pt-12 pb-6 md:pt-[65px]">
        <div className="type-small flex justify-between">
          <span>CORE WELLNESS</span>
          <span>VOL. 01</span>
        </div>
        <div className="h-px bg-charcoal" />
        <h1 className="type-display-xl text-center">
          The <em className="font-normal italic">Journal</em>
        </h1>
        <div className="h-px bg-charcoal" />
      </header>

      <JournalIndex stories={stories} feature={<FeaturedStory />} />

      <Newsletter tone="rose" body="New stories, product notes and early access to the collection." />
    </>
  );
}

function FeaturedStory() {
  return (
    <section className="page md:page-x">
      <div className="flex flex-col bg-paper lg:flex-row lg:items-center">
        <div className="relative h-[360px] lg:h-[616px] lg:w-[57%] lg:shrink-0">
          <Image src="/images/journal-embossed-c.jpg" alt="Rose tablet embossed with a C" fill priority sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-[30px] px-5 py-12 lg:px-16 lg:py-14">
          <RuleEyebrow>
            <span className="whitespace-pre">{"Featured   /   Design"}</span>
          </RuleEyebrow>
          <h2 className="type-display-l">
            The shape
            <br />
            of a <em className="font-normal italic">habit.</em>
          </h2>
          <p className="type-body-l">
            What should a daily supplement look like? We started with the space it takes up on the kitchen bench.
          </p>
          <RuleLink href="/the-ritual">
            <span className="whitespace-pre">{"Read the story   ↗"}</span>
          </RuleLink>
        </div>
      </div>
    </section>
  );
}
