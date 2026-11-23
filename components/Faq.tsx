export interface FaqItem {
  q: string;
  a: string;
}

/** Answers stay in the HTML (closed <details>), so crawlers read them without JavaScript. */
export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  return (
    <section className="mx-auto max-w-3xl">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="divide-y divide-border rounded-xl border border-border bg-bg-elev">
        {items.map((f) => (
          <details key={f.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-fg">
              {f.q}
              <span className="text-fg-dim transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-fg-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export const faqJsonLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
