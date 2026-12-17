import { dict } from "@/lib/i18n";

export default function Faq({ items, lang = "tr", title, accent }) {
  const t = dict(lang).faq;
  title = title ?? t.title;
  accent = accent ?? t.accent;
  const faqs = items;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section id="sss" className="section">
      <div className="wrap faq-wrap">
        <div className="section-head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title">{title} <span className="text-gold">{accent}</span></h2>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={i} className="faq-item" open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
