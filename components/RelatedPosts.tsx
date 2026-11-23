import { ArrowUpRight } from "lucide-react";
import { RELATED_POSTS } from "@/lib/content";

/** "From the blog": APILayer articles about phone validation, above the footer on every page. */
export function RelatedPosts() {
  return (
    <section className="mx-auto mt-16 w-full max-w-6xl px-6" aria-labelledby="related-posts">
      <h2 id="related-posts" className="mb-6 text-2xl font-semibold tracking-tight">
        Read more about phone validation
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {RELATED_POSTS.map((p) => (
          <a
            key={p.url}
            href={p.url}
            className="group flex flex-col rounded-xl border border-border bg-bg-elev p-5 transition hover:border-accent"
          >
            <span className="label text-[11px] font-semibold uppercase text-fg-dim">APILayer blog</span>
            <h3 className="mt-2 font-semibold leading-snug group-hover:text-accent">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{p.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
              Read the article <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
