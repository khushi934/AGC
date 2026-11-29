import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import ourTruckImg from '../assets/our-truck.jpg';

export default function OurTruckShowcase() {
  const { t, localizePath } = useTranslation();
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  return (
    <section
      aria-labelledby="our-truck-heading"
      className="bg-white py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-sm font-bold text-orange-600 uppercase tracking-wider block mb-1.5">
            {t.ourTruck.eyebrow}
          </span>
          <h2
            id="our-truck-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight"
          >
            {t.ourTruck.heading}
          </h2>
          <div className="w-16 h-1 bg-orange-600 mt-3" />
        </div>

        {/* Single Large Truck Card */}
        <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-xs">
          <div className="grid lg:grid-cols-12">
            {/* Truck Image */}
            <div className="lg:col-span-7 bg-slate-100 flex items-center justify-center">
              <img
                src={ourTruckImg}
                alt={t.ourTruck.altText}
                loading="lazy"
                decoding="async"
                className="w-full h-full min-h-[320px] max-h-[500px] object-cover"
              />
            </div>

            {/* Truck Info */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold px-3 py-1 rounded mb-4">
                  Heavy Commercial Vehicle
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                  {t.ourTruck.heading}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed mb-6">
                  {t.ourTruck.description}
                </p>

                {/* Practical points */}
                <div className="space-y-3 mb-6 text-sm sm:text-base text-slate-800 font-medium">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    <span>Commercial Goods & Cargo Road Transport</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    <span>Direct Coordination for Interstate & State Routes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    <span>Verified Details on Direct Discussion</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded text-sm text-slate-700 leading-relaxed">
                  {t.ourTruck.note}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
                <Link
                  to={localizePath('/find-a-truck')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0f2444] hover:bg-[#1a365d] text-white px-5 py-3 text-base font-bold transition-colors shadow-xs"
                >
                  <span>{t.common.contactForEnquiry}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-3 text-base font-bold transition-colors shadow-xs"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.common.whatsappEnquiry}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
