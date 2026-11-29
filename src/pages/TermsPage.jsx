import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import PageHeader from '../components/PageHeader';

export default function TermsPage() {
  const { t } = useTranslation();
  useSEO(t.seo.terms);

  return (
    <>
      <PageHeader
        eyebrow={t.brand.name}
        title={t.legal.terms.heading}
        subtitle={t.legal.terms.updated}
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <p className="text-base leading-relaxed text-slate-700">{t.legal.terms.intro}</p>
          {t.legal.terms.points.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6"
            >
              <h2 className="text-lg font-bold text-navy-900">{point.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
