import { Link } from 'react-router-dom';
import {
  Package,
  ClipboardList,
  Compass,
  Headphones,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import PageHeader from '../components/PageHeader';
import servicesImg from '../assets/logistics-services.jpg';

const SERVICE_ICONS = [Package, ClipboardList, Compass, Headphones];

export default function ServicesPage() {
  const { t, localizePath } = useTranslation();
  useSEO(t.seo.services);

  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  return (
    <>
      <PageHeader
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.heading}
        subtitle={t.servicesPage.subtext}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 overflow-hidden rounded-lg border border-slate-200 shadow-sm">
            <img
              src={servicesImg}
              alt={t.servicesPage.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-video max-h-[460px] w-full object-cover object-center"
            />
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {t.servicesSection.items.map((service, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
              return (
                <article
                  key={service.id}
                  className="rounded-lg border border-slate-200 bg-white p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-[#0f2444] mb-5">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">{service.title}</h2>
                    <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CTA Banner */}
          <div className="mt-16 rounded-lg bg-[#0f2444] p-8 sm:p-12 text-white">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold">{t.servicesPage.ctaTitle}</h2>
                <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                  {t.servicesPage.ctaBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <Link
                  to={localizePath('/find-a-truck')}
                  className="inline-flex items-center gap-2 rounded-md bg-orange-600 hover:bg-orange-700 px-6 py-3.5 text-base font-bold text-white transition-colors shadow-sm"
                >
                  <span>{t.servicesPage.ctaBtn}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] px-6 py-3.5 text-base font-bold text-white transition-colors shadow-sm"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>{t.common.whatsappEnquiry}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
