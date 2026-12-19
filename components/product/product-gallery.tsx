"use client";

import Image from "next/image";
import { useState } from "react";
import type { Image as ShopifyImage } from "@/lib/shopify/types";

/** Sticky gallery: hero image with up to five thumbnails; the selected one gets a 1.5px charcoal rule. */
export function ProductGallery({ images, title }: { images: ShopifyImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="flex flex-col gap-4 md:sticky md:top-[125px] md:self-start xl:w-[628px] xl:shrink-0">
      <div className="relative aspect-[628/670] bg-paper">
        {current && (
          <Image
            key={current.url}
            src={current.url}
            alt={current.altText ?? title}
            fill
            priority
            sizes="(min-width: 1280px) 628px, (min-width: 768px) 50vw, 100vw"
            className="rise-in object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-2 md:gap-4">
          {images.slice(0, 5).map((img, i) => (
            <li key={img.url}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={`relative block aspect-[110/105] w-full bg-paper ${
                  i === index ? "outline-[1.5px] -outline-offset-[1.5px] outline-charcoal outline-solid" : "opacity-90 hover:opacity-100"
                }`}
              >
                <Image src={img.url} alt="" fill sizes="120px" className="-z-0 object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
