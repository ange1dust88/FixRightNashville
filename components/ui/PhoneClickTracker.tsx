"use client";

import { useEffect } from "react";
import { gtmEvent } from "@/lib/gtm";

// Google Ads conversion "Website phone click" (goal: Contact).
const PHONE_CLICK_SEND_TO = "AW-18126446248/g3gUCLee384dEKi9rsND";

type Gtag = (...args: unknown[]) => void;

/**
 * Counts clicks on any tel: link on the site as a conversion.
 * One document-level listener covers the header, footer, contact block
 * and service pages, so new phone links are tracked without extra code.
 */
export default function PhoneClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const link = target?.closest?.('a[href^="tel:"]');
      if (!link) return;

      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag === "function") {
        gtag("event", "conversion", { send_to: PHONE_CLICK_SEND_TO });
      }
      gtmEvent("phone_click", {
        link_url: link.getAttribute("href"),
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
