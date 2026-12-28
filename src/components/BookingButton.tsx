"use client";

import type { MouseEvent, ReactNode } from "react";
import { track } from "@/lib/track";

const CALENDLY_URL = "https://calendly.com/spacivasolution/30min";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

// Carries the campaign that brought the visitor through to the Calendly booking.
function bookingUrl() {
  const url = new URL(CALENDLY_URL);
  const here = new URLSearchParams(window.location.search);
  for (const key of UTM_KEYS) {
    const value = here.get(key);
    if (value) url.searchParams.set(key, value);
  }
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", "website");
  return url.toString();
}

/**
 * Opens the Calendly popup when its script has loaded. It is a real link underneath, so if
 * the script is blocked, still loading, or JavaScript is off, Calendly opens in a new tab
 * instead of the click doing nothing. The page using it must load Calendly's widget script.
 */
export default function BookingButton({ children, className }: { children: ReactNode; className?: string }) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    track("booking_opened");
    const url = bookingUrl();
    const wantsNewTab = e.metaKey || e.ctrlKey || e.shiftKey;
    if (window.Calendly && !wantsNewTab) {
      e.preventDefault();
      window.Calendly.initPopupWidget({ url });
    } else {
      e.currentTarget.href = url;
    }
  };

  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener" onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
