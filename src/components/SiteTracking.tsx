"use client";

import { useEffect } from "react";
import Script from "next/script";

const measurement = "G-6G1FKS8TK2";
const container = "GTM-KHGF9B2Z";
type AnalyticsWindow = Window & {dataLayer?: unknown[]};

export function trackSiteEvent(event: "generate_lead" | "demo_click" | "phone_click" | "whatsapp_click") {
  const w = window as AnalyticsWindow;
  // Use the gtag queue even before the deferred script is ready. Never pass form values.
  function enqueue(...args: unknown[]) {
    void args;
    // eslint-disable-next-line prefer-rest-params
    (w.dataLayer ??= []).push(arguments);
  }
  enqueue("event", event, {send_to:measurement});
}

export function SiteTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = e.target instanceof Element && e.target.closest("a");
      if (!link) return;
      if (link.protocol === "tel:") trackSiteEvent("phone_click");
      if (link.hostname === "wa.me" || link.hostname === "api.whatsapp.com") trackSiteEvent("whatsapp_click");
    }
    document.addEventListener("click",onClick,true);
    return () => document.removeEventListener("click",onClick,true);
  }, []);
  return <>
    <Script id="inext-queue" strategy="afterInteractive">{`
      window.dataLayer=window.dataLayer||[];
      window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
      gtag('js',new Date());
      gtag('config','${measurement}');
      window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    `}</Script>
    <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtm.js?id=${container}`} />
    <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${measurement}`} />
  </>;
}
