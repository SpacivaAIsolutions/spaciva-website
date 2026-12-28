"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { track } from "@/lib/track";

const KEY = "spaciva:analytics-consent";
type Choice = "yes" | "no" | "ask";

let listeners: (() => void)[] = [];
let unsaved: Choice = "ask"; // Used when storage is blocked, so the choice still holds for this visit.

function readChoice(): Choice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "yes" || saved === "no" ? saved : unsaved;
  } catch {
    return unsaved;
  }
}

function saveChoice(choice: "yes" | "no") {
  unsaved = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage blocked: `unsaved` covers the rest of this visit.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.push(notify);
  return () => {
    listeners = listeners.filter((l) => l !== notify);
  };
}

/**
 * Google Analytics, loaded only after the visitor accepts it. Renders nothing at all until
 * NEXT_PUBLIC_GA_ID is set. The banner links to /privacy, so publish that page first.
 */
export default function ConsentAnalytics({ gaId }: { gaId?: string }) {
  // null on the server and during hydration, where the visitor's choice isn't known.
  const choice = useSyncExternalStore<Choice | null>(subscribe, readChoice, () => null);

  useEffect(() => {
    // Calendly's popup posts this message to the page when a slot is actually booked.
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") {
        track("booking_confirmed");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!gaId || choice === null || choice === "no") return null;

  if (choice === "yes") {
    return (
      <>
        <Script id="ga4-config">{`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){window.dataLayer.push(arguments);};
          window.gtag('js', new Date());
          window.gtag('config', ${JSON.stringify(gaId)});
        `}</Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
      </>
    );
  }

  const buttonClass =
    "min-h-11 rounded-full border border-[#E2E8F0] px-5 text-sm font-bold text-[#0F172A] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors";

  return (
    <div
      role="region"
      aria-label="Analytics choice"
      className="fixed bottom-4 inset-x-4 z-50 mx-auto max-w-xl rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl sm:flex sm:items-center sm:gap-4"
    >
      <p className="text-sm font-medium text-[#334155]">
        Can we use analytics cookies to see which pages help people?{" "}
        <a href="/privacy" className="font-bold text-[#7C3AED] hover:underline">Privacy policy</a>
      </p>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <button type="button" onClick={() => saveChoice("no")} className={buttonClass}>Decline</button>
        <button type="button" onClick={() => saveChoice("yes")} className={buttonClass}>Accept</button>
      </div>
    </div>
  );
}
