import { useState } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useSEO } from '../hooks/useSEO';
import { BUSINESS_CONFIG } from '../data/config';
import { buildWhatsAppUrl, openWhatsAppEnquiry } from '../utils/whatsapp';
import PageHeader from '../components/PageHeader';

export default function ContactPage() {
  const { t, isHindi } = useTranslation();
  useSEO(t.seo.contact);

  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefillGreeting);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (whatsappOpened) setWhatsappOpened(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.subject.trim()) nextErrors.subject = t.contactPage.errors.subjectRequired;
    if (!form.message.trim()) nextErrors.message = t.contactPage.errors.messageRequired;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setWhatsappOpened(false);
      return;
    }

    const lines = isHindi
      ? [
          `*संपर्क संदेश — ${t.brand.name}*`,
          form.name.trim() ? `• नाम: ${form.name.trim()}` : null,
          `• विषय: ${form.subject.trim()}`,
          `• संदेश: ${form.message.trim()}`,
        ]
      : [
          `*Contact Message — ${t.brand.name}*`,
          form.name.trim() ? `• Name: ${form.name.trim()}` : null,
          `• Subject: ${form.subject.trim()}`,
          `• Message: ${form.message.trim()}`,
        ];

    const launched = openWhatsAppEnquiry(lines.filter(Boolean).join('\n'));
    if (launched) {
      setWhatsappOpened(true);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow={t.contactPage.eyebrow}
        title={t.contactPage.heading}
        subtitle={t.contactPage.subtext}
      />

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="space-y-6 lg:col-span-5">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {t.contactPage.directChannelsTitle}
              </h2>

              <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                {/* Phone */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#0f2444]" aria-hidden="true" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500">
                        {t.contactPage.phoneLabel}
                      </p>
                      <p className="mt-1 text-base sm:text-lg font-bold text-slate-900">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    className="shrink-0 rounded-md bg-slate-100 px-4 py-2 text-sm font-bold text-[#0f2444] hover:bg-slate-200 transition-colors"
                  >
                    {t.common.callNow}
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="flex min-w-0 items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#0f2444]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500">
                        {t.contactPage.emailLabel}
                      </p>
                      <p className="mt-1 break-all text-sm sm:text-base font-bold text-slate-900">
                        {BUSINESS_CONFIG.emailDisplay}
                      </p>
                    </div>
                  </div>
                  <a
                    href={BUSINESS_CONFIG.emailHref}
                    className="shrink-0 rounded-md bg-slate-100 px-4 py-2 text-sm font-bold text-[#0f2444] hover:bg-slate-200 transition-colors"
                  >
                    {t.common.emailUs}
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="flex items-start gap-4">
                    <MessageCircle
                      className="mt-1 h-5 w-5 shrink-0 text-[#25D366]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500">
                        {t.contactPage.whatsappLabel}
                      </p>
                      <p className="mt-1 text-base font-bold text-slate-800">
                        {t.contactPage.whatsappValue}
                      </p>
                    </div>
                  </div>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md bg-[#25D366] hover:bg-[#20ba5a] px-4 py-2 text-sm font-bold text-white transition-colors"
                  >
                    {t.common.whatsappEnquiry}
                  </a>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0f2444]" aria-hidden="true" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500">
                      {t.contactPage.addressLabel}
                    </p>
                    {BUSINESS_CONFIG.hasVerifiedAddress ? (
                      <p className="mt-1 text-base text-slate-700 leading-relaxed">
                        {isHindi ? BUSINESS_CONFIG.addressHi : BUSINESS_CONFIG.addressEn}
                      </p>
                    ) : (
                      <p className="mt-1 text-sm sm:text-base text-slate-500 leading-relaxed">
                        {t.contactPage.addressPending}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-9 shadow-xs">
                <h2 className="text-2xl font-bold text-slate-900">{t.contactPage.formTitle}</h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.contactPage.formSubtext}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      {t.enquiryForm.fields.name}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t.enquiryForm.fields.namePlaceholder}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0f2444] focus:outline-none focus:ring-2 focus:ring-[#0f2444]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      {t.contactPage.subjectLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder={t.contactPage.subjectPlaceholder}
                      className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0f2444]/20 ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0f2444]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      {t.contactPage.messageLabel} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t.contactPage.messagePlaceholder}
                      className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0f2444]/20 ${
                        errors.message
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0f2444]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] px-7 py-3.5 text-base font-bold text-white shadow-xs transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>{t.contactPage.sendBtn}</span>
                  </button>

                  {whatsappOpened && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-bold text-base">{t.enquiryForm.whatsappLaunchedTitle}</p>
                        <p className="mt-1 text-emerald-800 leading-relaxed">
                          {t.enquiryForm.whatsappLaunchedBody}
                        </p>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
