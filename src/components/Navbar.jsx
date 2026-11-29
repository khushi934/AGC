import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Globe } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { BUSINESS_CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, language, setLanguage, localizePath } = useTranslation();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/truck-categories', label: t.nav.truckCategories },
    { to: '/find-a-truck', label: t.nav.findTruck },
    { to: '/contact', label: t.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-[#0f2444] text-slate-200 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-navy-800">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <span className="text-white font-semibold">{t.brand.parent}</span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-300">All India Logistics & Cargo Guidance</span>
          </div>
          <div className="flex items-center gap-5 text-xs sm:text-sm">
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 hover:text-orange-400 transition-colors font-medium text-slate-200"
            >
              <Phone className="h-3.5 w-3.5 text-orange-400" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1.5 font-medium">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  language === 'en'
                    ? 'text-white font-bold bg-navy-800 underline underline-offset-4'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <span className="text-slate-500">/</span>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  language === 'hi'
                    ? 'text-white font-bold bg-navy-800 underline underline-offset-4'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to={localizePath('/')}
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3.5 group shrink-0"
        >
          <div className="h-11 w-11 flex items-center justify-center rounded-lg bg-[#0f2444] text-white font-extrabold text-base tracking-tight shadow-xs">
            AGC
          </div>
          <div>
            <span className="block text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0f2444] leading-tight">
              {t.brand.name}
            </span>
            <span className="block text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
              {t.brand.parent}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items with distinct spacing between the boxes */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-3 xl:gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={localizePath(item.to)}
              end={item.end}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-semibold rounded-md border transition-all ${
                  isActive
                    ? 'text-[#0f2444] bg-slate-100 border-slate-300 shadow-2xs font-bold'
                    : 'text-slate-700 border-transparent hover:text-slate-900 hover:bg-slate-50 hover:border-slate-200'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 text-sm font-bold shadow-xs transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.whatsappBtn}</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="lg:hidden p-2.5 rounded-md border border-slate-300 text-slate-800 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer with proper box distances */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-3 shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={localizePath(item.to)}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-md text-base font-semibold border transition-all ${
                  isActive
                    ? 'bg-slate-100 text-[#0f2444] border-slate-300 font-bold'
                    : 'text-slate-800 border-slate-200 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] text-white py-3 text-base font-bold shadow-xs"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.nav.whatsappBtn}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
