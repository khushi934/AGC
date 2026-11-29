/**
 * Central business configuration for All India Transport Truck Guide
 * and AGC Logistic and General Order Supplier.
 *
 * Replace the placeholder contact details below with verified business
 * information before deploying to production.
 */
export const BUSINESS_CONFIG = {
  brandNameEn: 'All India Transport Truck Guide',
  brandNameHi: 'ऑल इंडिया ट्रांसपोर्ट ट्रक गाइड',
  parentCompanyEn: 'AGC Logistic and General Order Supplier',
  parentCompanyHi: 'एजीसी लॉजिस्टिक एंड जनरल ऑर्डर सप्लायर',

  // Public site origin used for canonical URLs and Open Graph tags
  siteUrl: 'https://allindiatransporttruckguide.com',

  // Configurable WhatsApp number in international format WITHOUT '+' or spaces
  // Example for India (+91 98765 43210): '919876543210'
  whatsappNumber: '919892806121',
  isWhatsAppPlaceholder: false,

  // Placeholder phone number (update with verified business phone)
  phoneDisplay: '+919892806121 ',
  phoneHref: 'tel:+919892806121',
  isPhonePlaceholder: true,

  // Placeholder email address (update with verified business email)
  emailDisplay: 'satiramchaudhary5@gmail.com',
  emailHref: 'mailto:satiramchaudhary5@gmail.com',
  isEmailPlaceholder: true,

  // Address placeholder (set hasVerifiedAddress: true once confirmed)
  hasVerifiedAddress: false,
  addressEn: '[Business Address Placeholder — To be updated with verified office address]',
  addressHi: '[व्यवसाय का पता प्लेसहोल्डर — सत्यापित कार्यालय पते के साथ अपडेट किया जाएगा]',

  // Google Maps embed URL (only rendered when hasVerifiedMap is true)
  hasVerifiedMap: false,
  googleMapsEmbedUrl: '',
};
