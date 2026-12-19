"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Story = { title: string; topic: "Rituals" | "Science" | "Design"; image: string; href: string };

const topics = ["All", "Rituals", "Science", "Design"] as const;

export function JournalIndex({ stories, feature }: { stories: Story[]; feature?: React.ReactNode }) {
  const [topic, setTopic] = useState<(typeof topics)[number]>("All");
  const shown = topic === "All" ? stories : stories.filter((s) => s.topic === topic);
  return (
    <>
      <nav aria-label="Journal topics" className="page page-x flex justify-center gap-8 md:gap-[54px]">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
            className={`type-eyebrow flex flex-col gap-[6px] ${topic === t ? "" : "text-grey hover:text-charcoal"}`}
          >
            {t}
            <span aria-hidden className={`h-px w-full ${topic === t ? "bg-gold" : "bg-transparent"}`} />
          </button>
        ))}
      </nav>
      {topic === "All" && <div className="mt-10 md:mt-[65px]">{feature}</div>}
      <section aria-labelledby="latest" className="page page-x section-y flex flex-col gap-14">
        <div className="flex items-baseline justify-between">
          <h2 id="latest" className="type-h2">
            Latest <em className="italic">stories</em>
          </h2>
          <p className="type-small">{String(shown.length).padStart(2, "0")} ARTICLES</p>
        </div>
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3 xl:gap-y-[76px]">
          {shown.map((s) => (
            <li key={s.title}>
              <Link href={s.href} className="group flex flex-col gap-5 border-b border-line pb-5">
                <div className="relative h-[300px] overflow-hidden xl:h-[390px]">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="type-eyebrow">{s.topic}</span>
                  <span aria-hidden className="type-body-l">
                    ↗
                  </span>
                </div>
                <h3 className="type-h3 xl:min-h-20">{s.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
