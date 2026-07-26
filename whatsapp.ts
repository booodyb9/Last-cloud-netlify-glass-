/**
 * Every WhatsApp CTA in the app must go through this helper instead of
 * hardcoding "966510233706" + encodeURIComponent(message) inline
 * (previously duplicated across Hero, Gallery, Services, WhatsAppButton,
 * ChatBubble). The number/default message now live in `site_settings`
 * (see SiteSettingsContext) and are passed in here.
 */
export function buildWhatsAppUrl(whatsappNumber: string, message?: string): string {
  const digitsOnly = whatsappNumber.replace(/[^0-9]/g, '');
  const url = `https://wa.me/${digitsOnly}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
