// One place for every marketing event. Does nothing until analytics has loaded, which only
// happens after a visitor accepts it (see components/ConsentAnalytics.tsx).
export type LeadEvent =
  | "booking_opened" // visitor clicked a booking button
  | "booking_confirmed" // Calendly confirmed the slot (key event)
  | "lead_form_submitted" // /api/contact answered ok (key event)
  | "lead_form_failed"
  | "calculator_used"; // first change to the invoice calculator; never the numbers

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    Calendly?: { initPopupWidget: (options: { url: string }) => void };
  }
}

// Never pass names, emails or message text here: Google Analytics terms forbid personal data.
export function track(event: LeadEvent, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, { page_path: window.location.pathname, ...params });
}
