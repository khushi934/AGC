import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Package,
  ClipboardList,
  Compass,
  Headphones,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Truck,
} from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import { BUSINESS_CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import OurTruckShowcase from '../components/OurTruckShowcase';
import EnquiryForm from '../components/EnquiryForm';
import heroTruckImg from '../assets/hero-truck.jpg';

const SERVICE_ICONS = [Package, ClipboardList, Compass, Headphones];

export default function HomePage() {
  const { t, localizePath } = useTranslation();
  useSEO(t.seo.home);

  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#0f2444] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={heroTruckImg}
            alt={t.hero.altText}
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f2444] via-[#0f2444]/90 to-[#0f2444]/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block bg-orange-600 text-white text-xs sm:text-sm font-bold px-3 py-1 rounded mb-5 tracking-wide uppercase">
              {t.hero.badge}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              {t.hero.heading}
            </h1>

            <p className="mt-6 text-slate-200 text-base sm:text-xl leading-relaxed">
              {t.hero.subtext}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to={localizePath('/find-a-truck')}
                className="inline-flex items-center gap-2 rounded-md bg-orange-600 hover:bg-orange-700 text-white px-6 py-3.5 text-base font-bold transition-colors shadow-sm"
              >
                <span>{t.common.getQuote}</span>
                <ArrowRight className="h-5 w-5" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3.5 text-base font-bold transition-colors shadow-sm"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{t.common.whatsappEnquiry}</span>
              </a>

              <Link
                to={localizePath('/contact')}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300/40 bg-slate-800/50 hover:bg-slate-800 text-white px-6 py-3.5 text-base font-bold transition-colors"
              >
                <span>{t.common.contactUs}</span>
              </Link>
            </div>

            {/* Quick highlight bar */}
            <div className="mt-12 pt-8 border-t border-slate-700/80 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm sm:text-base text-slate-200 font-medium">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-orange-400 shrink-0" />
                <span>Direct Truck Coordination</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-orange-400 shrink-0" />
                <span>All India Road Transport</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-orange-400 shrink-0" />
                <span>Quick WhatsApp Response</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section aria-labelledby="home-about-heading" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-sm font-bold text-orange-600 uppercase tracking-wider block mb-2">
                {t.aboutSection.eyebrow}
              </span>
              <h2
                id="home-about-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-snug"
              >
                {t.aboutSection.heading}
              </h2>
              <div className="w-16 h-1 bg-orange-600 mt-4" />
            </div>

            <div className="space-y-4 lg:col-span-7 text-slate-700 text-base sm:text-lg leading-relaxed">
              <p>{t.aboutSection.p1}</p>
              <p>{t.aboutSection.p2}</p>
              <div className="pt-3">
                <Link
                  to={localizePath('/about')}
                  className="inline-flex items-center gap-2 text-base font-bold text-[#0f2444] hover:text-orange-600 transition-colors"
                >
                  <span>{t.aboutSection.cta}</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section aria-labelledby="home-services-heading" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-sm font-bold text-orange-600 uppercase tracking-wider block mb-2">
                {t.servicesSection.eyebrow}
              </span>
              <h2
                id="home-services-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900"
              >
                {t.servicesSection.heading}
              </h2>
              <p className="mt-2 text-base sm:text-lg text-slate-600">{t.servicesSection.subtext}</p>
            </div>
            <Link
              to={localizePath('/services')}
              className="inline-flex items-center gap-2 text-base font-bold text-[#0f2444] hover:text-orange-600 shrink-0"
            >
              <span>{t.servicesSection.viewAll}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.servicesSection.items.map((service, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
              return (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="h-12 w-12 flex items-center justify-center rounded-md bg-slate-100 text-[#0f2444] mb-5">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Truck Categories Section — ONLY ONE LARGE TRUCK */}
      <OurTruckShowcase />

      {/* Why Choose Us */}
      <section aria-labelledby="why-choose-heading" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-sm font-bold text-orange-600 uppercase tracking-wider block mb-2">
              {t.whyChooseUs.eyebrow}
            </span>
            <h2
              id="why-choose-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900"
            >
              {t.whyChooseUs.heading}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-600">{t.whyChooseUs.subtext}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.whyChooseUs.items.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-lg p-6 shadow-xs"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-orange-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="bg-[#0f2444] text-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-sm font-bold text-orange-400 uppercase tracking-wider block mb-2">
              {t.howItWorks.eyebrow}
            </span>
            <h2
              id="how-it-works-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white"
            >
              {t.howItWorks.heading}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-300">{t.howItWorks.subtext}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.howItWorks.steps.map((step) => (
              <div
                key={step.step}
                className="bg-[#1a365d]/50 border border-slate-700 rounded-lg p-6 sm:p-8"
              >
                <span className="inline-block bg-orange-600 text-white text-xs sm:text-sm font-extrabold px-3 py-1 rounded mb-4">
                  STEP {step.step}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Enquiry Section */}
      <section aria-labelledby="home-contact-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <span className="text-sm font-bold text-orange-600 uppercase tracking-wider block mb-2">
                  {t.contactPage.eyebrow}
                </span>
                <h2
                  id="home-contact-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight"
                >
                  {t.contactPage.heading}
                </h2>
                <p className="mt-2 text-base text-slate-600 leading-relaxed">
                  {t.contactPage.subtext}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[#0f2444] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs sm:text-sm text-slate-500 font-semibold block uppercase tracking-wide">
                      {t.contactPage.phoneLabel}
                    </span>
                    <a
                      href={BUSINESS_CONFIG.phoneHref}
                      className="text-base sm:text-lg font-bold text-slate-900 hover:text-orange-600"
                    >
                      {BUSINESS_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-[#0f2444] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs sm:text-sm text-slate-500 font-semibold block uppercase tracking-wide">
                      {t.contactPage.emailLabel}
                    </span>
                    <a
                      href={BUSINESS_CONFIG.emailHref}
                      className="text-sm sm:text-base font-bold text-slate-900 hover:text-orange-600 break-all"
                    >
                      {BUSINESS_CONFIG.emailDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[#0f2444] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs sm:text-sm text-slate-500 font-semibold block uppercase tracking-wide">
                      {t.contactPage.addressLabel}
                    </span>
                    <p className="text-sm sm:text-base text-slate-600 mt-1 leading-relaxed">
                      {t.contactPage.addressPending}
                    </p>
                  </div>
                </div>

                <div className="pt-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] text-white py-3.5 text-base font-bold transition-colors shadow-xs"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{t.common.whatsappEnquiry}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Quick Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
