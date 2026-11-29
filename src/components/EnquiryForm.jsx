import { useState } from 'react';
import { MessageCircle, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { openWhatsAppEnquiry } from '../utils/whatsapp';

const INITIAL_STATE = {
  name: '',
  mobile: '',
  pickup: '',
  delivery: '',
  goods: '',
  truckDetails: '',
  message: '',
};

export default function EnquiryForm({ compact = false }) {
  const { t, isHindi } = useTranslation();
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (whatsappOpened) {
      setWhatsappOpened(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = t.enquiryForm.errors.nameRequired;
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10) nextErrors.mobile = t.enquiryForm.errors.mobileRequired;
    if (!form.pickup.trim()) nextErrors.pickup = t.enquiryForm.errors.pickupRequired;
    if (!form.delivery.trim()) nextErrors.delivery = t.enquiryForm.errors.deliveryRequired;
    if (!form.goods.trim()) nextErrors.goods = t.enquiryForm.errors.goodsRequired;
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setWhatsappOpened(false);
      return;
    }

    const lines = isHindi
      ? [
          `*ट्रक परिवहन पूछताछ — ${t.brand.name}*`,
          `(${t.brand.parent})`,
          '',
          `• ग्राहक का नाम: ${form.name.trim()}`,
          `• मोबाइल नंबर: ${form.mobile.trim()}`,
          `• पिकअप स्थान: ${form.pickup.trim()}`,
          `• डिलीवरी स्थान: ${form.delivery.trim()}`,
          `• माल का विवरण: ${form.goods.trim()}`,
          form.truckDetails.trim()
            ? `• आवश्यक ट्रक विवरण: ${form.truckDetails.trim()}`
            : null,
          form.message.trim() ? `• अतिरिक्त संदेश: ${form.message.trim()}` : null,
        ]
      : [
          `*Truck Transport Enquiry — ${t.brand.name}*`,
          `(${t.brand.parent})`,
          '',
          `• Customer Name: ${form.name.trim()}`,
          `• Mobile Number: ${form.mobile.trim()}`,
          `• Pickup Location: ${form.pickup.trim()}`,
          `• Delivery Location: ${form.delivery.trim()}`,
          `• Goods Details: ${form.goods.trim()}`,
          form.truckDetails.trim()
            ? `• Required Truck Details: ${form.truckDetails.trim()}`
            : null,
          form.message.trim() ? `• Message: ${form.message.trim()}` : null,
        ];

    const launched = openWhatsAppEnquiry(lines.filter(Boolean).join('\n'));
    if (launched) {
      setWhatsappOpened(true);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0f2444]/20 focus:border-[#0f2444] transition-colors';

  return (
    <div className="border border-slate-200 bg-white p-6 sm:p-8 rounded-lg shadow-xs">
      {!compact && (
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
            {t.enquiryForm.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.enquiryForm.subtext}
          </p>
        </div>
      )}

      <div className="mb-6 flex items-start gap-3 rounded-md bg-amber-50/80 border border-amber-200 p-4 text-sm leading-relaxed text-amber-900">
        <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
        <p>{t.enquiryForm.disclaimer}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Customer Name */}
          <div>
            <label htmlFor="enquiry-name" className="block text-sm font-semibold text-slate-800">
              {t.enquiryForm.fields.name} <span className="text-red-500">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder={t.enquiryForm.fields.namePlaceholder}
              className={`${inputClass} ${
                errors.name ? 'border-red-400 focus:border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label htmlFor="enquiry-mobile" className="block text-sm font-semibold text-slate-800">
              {t.enquiryForm.fields.mobile} <span className="text-red-500">*</span>
            </label>
            <input
              id="enquiry-mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              value={form.mobile}
              onChange={handleChange}
              placeholder={t.enquiryForm.fields.mobilePlaceholder}
              className={`${inputClass} ${
                errors.mobile ? 'border-red-400 focus:border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.mobile && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>

          {/* Pickup Location */}
          <div>
            <label htmlFor="enquiry-pickup" className="block text-sm font-semibold text-slate-800">
              {t.enquiryForm.fields.pickup} <span className="text-red-500">*</span>
            </label>
            <input
              id="enquiry-pickup"
              name="pickup"
              type="text"
              value={form.pickup}
              onChange={handleChange}
              placeholder={t.enquiryForm.fields.pickupPlaceholder}
              className={`${inputClass} ${
                errors.pickup ? 'border-red-400 focus:border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.pickup && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errors.pickup}</span>
              </p>
            )}
          </div>

          {/* Delivery Location */}
          <div>
            <label htmlFor="enquiry-delivery" className="block text-sm font-semibold text-slate-800">
              {t.enquiryForm.fields.delivery} <span className="text-red-500">*</span>
            </label>
            <input
              id="enquiry-delivery"
              name="delivery"
              type="text"
              value={form.delivery}
              onChange={handleChange}
              placeholder={t.enquiryForm.fields.deliveryPlaceholder}
              className={`${inputClass} ${
                errors.delivery ? 'border-red-400 focus:border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.delivery && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errors.delivery}</span>
              </p>
            )}
          </div>
        </div>

        {/* Goods Details */}
        <div>
          <label htmlFor="enquiry-goods" className="block text-sm font-semibold text-slate-800">
            {t.enquiryForm.fields.goods} <span className="text-red-500">*</span>
          </label>
          <input
            id="enquiry-goods"
            name="goods"
            type="text"
            value={form.goods}
            onChange={handleChange}
            placeholder={t.enquiryForm.fields.goodsPlaceholder}
            className={`${inputClass} ${
              errors.goods ? 'border-red-400 focus:border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.goods && (
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errors.goods}</span>
            </p>
          )}
        </div>

        {/* Required Truck Details */}
        <div>
          <label htmlFor="enquiry-truck" className="block text-sm font-semibold text-slate-800">
            {t.enquiryForm.fields.truckDetails}
          </label>
          <input
            id="enquiry-truck"
            name="truckDetails"
            type="text"
            value={form.truckDetails}
            onChange={handleChange}
            placeholder={t.enquiryForm.fields.truckDetailsPlaceholder}
            className={`${inputClass} border-slate-300`}
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="enquiry-message" className="block text-sm font-semibold text-slate-800">
            {t.enquiryForm.fields.message}
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            value={form.message}
            onChange={handleChange}
            placeholder={t.enquiryForm.fields.messagePlaceholder}
            className={`${inputClass} border-slate-300`}
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20ba5a] text-white px-7 py-3 text-base font-bold transition-colors shadow-xs"
        >
          <MessageCircle className="h-5 w-5" />
          <span>{t.enquiryForm.submitBtn}</span>
        </button>

        {whatsappOpened && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-md bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
            <div>
              <p className="font-bold text-base">{t.enquiryForm.whatsappLaunchedTitle}</p>
              <p className="mt-1 text-emerald-800 leading-relaxed">{t.enquiryForm.whatsappLaunchedBody}</p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
