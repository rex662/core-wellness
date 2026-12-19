"use client";

import { useEffect, useState } from "react";

/** Sticky "Browse by topic" list that highlights the section in view. */
export function TopicNav({ topics }: { topics: { id: string; label: string }[] }) {
  const [active, setActive] = useState(topics[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    topics.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [topics]);
  return (
    <ul className="flex flex-col gap-[26px]">
      {topics.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            aria-current={active === t.id ? "true" : undefined}
            className={`type-body flex w-[254px] max-w-full justify-between ${active === t.id ? "" : "text-grey hover:text-charcoal"}`}
          >
            {t.label}
            <span aria-hidden className="text-charcoal">
              ↓
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
