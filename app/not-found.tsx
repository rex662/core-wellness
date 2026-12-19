import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="flex flex-col-reverse md:flex-row">
      <div className="flex flex-col justify-center gap-9 bg-charcoal px-5 py-20 text-white md:min-h-[784px] md:w-1/2 md:px-10 xl:px-[96px] xl:py-[100px]">
        <div className="flex flex-col gap-[18px]">
          <p className="type-eyebrow whitespace-pre text-gold">{"404     /     PAGE NOT FOUND"}</p>
          <h1 className="type-display-l">
            Nothing <em className="font-normal text-gold italic">distilled here.</em>
          </h1>
        </div>
        <p className="type-body max-w-[425px]">
          We couldn’t find that page. It may have moved, or the address might be incorrect.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="btn btn-inverse sm:w-[214px]">
            Back to home
          </Link>
          <Link href={`/products/${siteConfig.handles.ritualBox}`} className="btn btn-ghost sm:w-[230px]">
            Shop the ritual
          </Link>
        </div>
      </div>
      <div className="relative h-[360px] md:h-auto md:min-h-[784px] md:w-1/2">
        <Image src="/images/journal-testing.jpg" alt="Water on stone" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
