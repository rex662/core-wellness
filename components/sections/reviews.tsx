"use client";

import { useState } from "react";
import { reviews } from "@/lib/content";

/** Review card carousel (SAMPLE reviews in lib/content.ts). */
export function Reviews() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const pad = (n: number) => String(n).padStart(2, "0");
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length);

  return (
    <section className="bg-paper" aria-roledescription="carousel" aria-label="Customer reviews">
      <figure className="page page-x mx-auto flex max-w-[1072px] flex-col items-center gap-6 py-[120px] text-center">
        <p className="type-label whitespace-pre" aria-label="5 out of 5 stars">
          {"★    ★    ★    ★    ★"}
        </p>
        <blockquote key={i} className="type-mobile rise-in text-[40px] leading-[46px] md:text-[44px]" aria-live="polite">
          “{r.quote}”
        </blockquote>
        <figcaption className="type-small whitespace-pre">{`${r.author.toUpperCase()}    /    VERIFIED BUYER`}</figcaption>
        <div className="flex items-center gap-5">
          <button type="button" onClick={() => go(-1)} className="flex size-11 items-center justify-center text-[20px]" aria-label="Previous review">
            ←
          </button>
          <span className="type-small whitespace-pre">{`${pad(i + 1)}    /    ${pad(reviews.length)}`}</span>
          <button type="button" onClick={() => go(1)} className="flex size-11 items-center justify-center text-[20px]" aria-label="Next review">
            →
          </button>
        </div>
      </figure>
    </section>
  );
}
