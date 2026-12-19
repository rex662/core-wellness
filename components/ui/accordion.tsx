import type { ReactNode } from "react";

/** Accordion (Closed / Open). Native <details> so it works without JS and is keyboard accessible. */
export function Accordion({
  question,
  children,
  defaultOpen = false,
  id,
}: {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
  id?: string;
}) {
  return (
    <details id={id} open={defaultOpen} className="group border-b border-line py-[18px]">
      <summary className="type-body flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
        <span className="flex-1">{question}</span>
        <span aria-hidden className="text-[20px] leading-[32px] group-open:hidden">
          +
        </span>
        <span aria-hidden className="hidden text-[20px] leading-[32px] group-open:inline">
          −
        </span>
      </summary>
      <div className="type-body pt-3 text-grey">{children}</div>
    </details>
  );
}
