import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="container-page max-w-2xl py-20 sm:py-32">
      <h1 className="text-headline font-semibold">Our approach</h1>
      <p className="mt-6 text-lg text-ink-muted">
        Placeholder copy. Replace with your brand story once the Figma design and content are ready.
      </p>
    </div>
  );
}
