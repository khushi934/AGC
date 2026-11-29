import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, MapPin, Globe } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const { t, language, setLanguage, localizePath } = useTranslation();
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  return (
    <footer className="bg-[#0a192f] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-9 w-9 flex items-center justify-center rounded bg-orange-600 text-white font-black text-sm">
                AGC
              </span>
              <div>
                <span className="block text-base font-bold text-white leading-tight">
                  {t.brand.name}
                </span>
                <span className="block text-xs sm:text-sm text-slate-400 mt-0.5">
                  {t.brand.parent}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              {t.footer.description}
            </p>
            <div className="inline-flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded text-xs sm:text-sm text-slate-300 font-medium">
              <Globe className="h-4 w-4 text-orange-400" />
              <span>{t.footer.bilingualNote}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to={localizePath('/')} className="hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to={localizePath('/about')} className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to={localizePath('/truck-categories')} className="hover:text-white transition-colors">
                  {t.nav.truckCategories}
                </Link>
              </li>
              <li>
                <Link to={localizePath('/find-a-truck')} className="hover:text-white transition-colors">
                  {t.nav.findTruck}
                </Link>
              </li>
              <li>
                <Link to={localizePath('/contact')} className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              {t.servicesSection.items.map((service) => (
                <li key={service.id}>
                  <Link to={localizePath('/services')} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-slate-800 pb-2">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-orange-400 shrink-0" />
                  <span className="font-semibold text-slate-200">{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.emailHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-orange-400 shrink-0" />
                  <span>{BUSINESS_CONFIG.emailDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#25D366] hover:text-[#20ba5a] font-bold text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{t.common.whatsappEnquiry}</span>
                </a>
              </li>
              <li className="pt-2 text-xs sm:text-sm text-slate-400">
                <div className="flex gap-3">
                  <Link to={localizePath('/privacy-policy')} className="hover:text-slate-200">
                    {t.footer.privacyPolicy}
                  </Link>
                  <span>•</span>
                  <Link to={localizePath('/terms-and-conditions')} className="hover:text-slate-200">
                    {t.footer.termsConditions}
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>{t.footer.copyright.replace('{year}', String(currentYear))}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`hover:text-white transition-colors px-1 py-0.5 ${
                language === 'en' ? 'text-white font-bold underline underline-offset-4' : ''
              }`}
            >
              English
            </button>
            <span>|</span>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`hover:text-white transition-colors px-1 py-0.5 ${
                language === 'hi' ? 'text-white font-bold underline underline-offset-4' : ''
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
