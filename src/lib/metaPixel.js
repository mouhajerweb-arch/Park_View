export function trackMetaEvent(eventName, parameters = {}) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;

  window.fbq('track', eventName, parameters);
}

export function trackMetaCustomEvent(eventName, parameters = {}) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;

  window.fbq('trackCustom', eventName, parameters);
}

export function trackContentInteraction(section, action, item) {
  trackMetaCustomEvent('ContentInteraction', {
    section,
    action,
    ...(item ? { item } : {}),
  });
}

export function trackContact(method, placement) {
  trackMetaEvent('Contact', {
    contact_method: method,
    placement,
  });
}

export function trackWhatsAppContact(placement) {
  trackContact('WhatsApp', placement);
}

export function trackWhatsAppLead(source) {
  trackMetaEvent('Lead', {
    contact_method: 'WhatsApp',
    source,
  });
}
