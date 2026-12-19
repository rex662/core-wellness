import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-32 text-center">
      <h1 className="text-headline font-semibold">Page not found</h1>
      <p className="mt-4 text-ink-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/shop" className="btn btn-primary mt-8">
        Go to shop
      </Link>
    </div>
  );
}
