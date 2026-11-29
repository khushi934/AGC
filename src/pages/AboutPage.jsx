import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import PageHeader from '../components/PageHeader';

export default function AboutPage() {
  const { t, localizePath } = useTranslation();
  useSEO(t.seo.about);

  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  return (
    <>
      <PageHeader
        eyebrow={t.aboutPage.eyebrow}
        title={t.aboutPage.heading}
        subtitle={t.aboutPage.intro}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {t.aboutPage.sections.map((section) => (
              <article
                key={section.title}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 sm:p-9 shadow-xs"
              >
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  {section.title}
                </h2>
                <div className="w-12 h-1 bg-orange-600 my-4" />
                <p className="text-base sm:text-lg leading-relaxed text-slate-700">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to={localizePath('/find-a-truck')}
              className="inline-flex items-center gap-2 rounded-md bg-[#0f2444] px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-navy-800"
            >
              <span>{t.common.getQuote}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] px-6 py-3.5 text-base font-bold text-white transition-colors shadow-xs"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>{t.common.whatsappEnquiry}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
