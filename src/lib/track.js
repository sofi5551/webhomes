// Sends events to Google Tag Manager's dataLayer.
// Never pass personal details (name, phone, email, address) into these events.
export function trackEvent(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

// A successful lead form submit. formName: "home_hero" | "get_my_offer" | "buyers_list"
export function trackLead(formName) {
  trackEvent("generate_lead", {
    form_name: formName,
    page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
  });
}
