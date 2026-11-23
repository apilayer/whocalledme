import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-fg-muted">That page doesn&apos;t exist. Try looking up the number from the homepage instead.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dim">
        Look up a number
      </Link>
    </div>
  );
}
