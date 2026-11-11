"use client";

/**
 * Google Analytics 4 with Consent Mode: nothing is stored on the device until the
 * visitor allows it. Before that, GA receives only cookieless, anonymous pings.
 * Birth details, names and chart data are never sent; only page views.
 */
import Script from "next/script";
import { useEffect, useState } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "naksha-analytics-consent";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function Analytics() {
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);

  useEffect(() => {
    const id = setTimeout(() => setChoice(readChoice()), 0);
    return () => clearTimeout(id);
  }, []);

  if (!GA_ID) return null;

  const decide = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    window.gtag?.("consent", "update", { analytics_storage: c });
    setChoice(c);
  };

  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c=null;try{c=localStorage.getItem('${KEY}')}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      {choice === null ? (
        <div role="dialog" aria-label="Analytics consent" className="no-print fixed inset-x-3 bottom-[calc(96px+env(safe-area-inset-bottom))] z-50 mx-auto max-w-md rounded-[22px] border border-line bg-card p-4 shadow-lg lg:bottom-4">
          <p className="text-body-sm text-ink">May we count visits with Google Analytics to improve Kundli Naksha?</p>
          <p className="mt-1 text-caption text-ink-2">
            Only page visits, never your birth details or charts.{" "}
            <a href="/privacy" className="underline">
              Privacy
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => decide("granted")} className="h-9 flex-1 rounded-full bg-primary text-body-sm font-semibold text-on-primary">
              Allow
            </button>
            <button onClick={() => decide("denied")} className="h-9 flex-1 rounded-full bg-fill-2 text-body-sm font-semibold text-ink">
              No thanks
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
