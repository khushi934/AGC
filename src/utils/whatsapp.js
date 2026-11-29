import { BUSINESS_CONFIG } from '../data/config';

/**
 * Builds a WhatsApp click-to-chat URL with an optional prefilled message.
 * @param {string} message - Plain text message to prefill in WhatsApp.
 * @returns {string}
 */
export function buildWhatsAppUrl(message = '') {
  const number = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${number}`;
  if (!message.trim()) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Opens WhatsApp in a new browser tab with the supplied enquiry message.
 * Returns true if window.open was triggered.
 * @param {string} message
 * @returns {boolean}
 */
export function openWhatsAppEnquiry(message) {
  const url = buildWhatsAppUrl(message);
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  return Boolean(opened) || true;
}
