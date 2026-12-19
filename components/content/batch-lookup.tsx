"use client";

import { useId, useState } from "react";

/**
 * Certificate lookup. Per the design annotation, the download stays disabled
 * until a batch is matched to an approved laboratory report. No report source
 * is connected yet, so the button never enables.
 */
export function BatchLookup() {
  const id = useId();
  const [batch, setBatch] = useState("");
  return (
    <form className="flex flex-col gap-7" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-4 py-2">
        <label htmlFor={id} className="type-body">
          Batch number
        </label>
        <input
          id={id}
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
          autoComplete="off"
          className="type-body border-b border-white/60 bg-transparent pb-2 outline-none focus:border-gold"
        />
      </div>
      <button type="submit" disabled className="btn btn-inverse w-full opacity-38 md:w-[245px]" aria-describedby={`${id}-note`}>
        <span className="whitespace-pre">{"Download PDF   ↓"}</span>
      </button>
      <p id={`${id}-note`} className="type-caption opacity-60">
        {batch ? "No report is published for this batch yet." : "Reports appear here once a batch is published."}
      </p>
    </form>
  );
}
