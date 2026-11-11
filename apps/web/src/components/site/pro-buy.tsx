"use client";

import { Check, Lock, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "@/components/ui/primitives";
import { PRO_PRICE } from "@/lib/site/pricing";

/**
 * Where "Get Kundli Pro" sends people. Set NEXT_PUBLIC_PRO_CHECKOUT_URL to a payment
 * page (for example a ₹251 Razorpay Payment Page whose success redirect is
 * /kundli-pro/welcome). Until it is set, the button explains that checkout opens soon.
 */
const CHECKOUT = process.env.NEXT_PUBLIC_PRO_CHECKOUT_URL || "";

type Lang = "en" | "hi";
const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

const GETS: Record<Lang, string[]> = {
  en: ["The full 13-section dashboard for your Kundli", "AI answers from your own chart, in Hindi or English", "Life timeline, Varshaphal and transit readings", "A printable full report"],
  hi: ["आपकी कुंडली का 13 हिस्सों वाला पूरा डैशबोर्ड", "आपकी कुंडली पर AI के जवाब, हिंदी या अंग्रेज़ी में", "जीवन भर की दशाएँ, वर्षफल और गोचर का फल", "प्रिंट करने लायक पूरी रिपोर्ट"],
};

function SoonDialog({ open, onClose, lang }: { open: boolean; onClose: () => void; lang: Lang }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="pro-soon-title"
      className="pro-dialog m-auto w-[min(440px,calc(100vw-32px))] rounded-[30px] bg-transparent p-0 text-ink backdrop:bg-black/50"
    >
      <div className="pro-frame relative overflow-hidden rounded-[30px] p-6">
        <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-52 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--rose)_35%,transparent),transparent)]" />
        <button type="button" onClick={onClose} aria-label={t(lang, "Close", "बंद करें")} className="absolute end-4 top-4 grid size-9 place-items-center rounded-full bg-fill-2 text-ink-2 hover:text-ink">
          <X className="size-4" aria-hidden />
        </button>
        <span className="pro-chip">PRO</span>
        <h2 id="pro-soon-title" className="mt-3 text-title-2">
          {t(lang, "Kundli Pro", "कुंडली प्रो")} · ₹{PRO_PRICE}
        </h2>
        <p className="mt-1.5 text-body-sm text-ink-2">{t(lang, "One Kundli, paid once. Checkout opens on launch day: we are finishing secure payments now.", "एक कुंडली, एकमुश्त शुल्क। ऑनलाइन भुगतान लॉन्च के दिन शुरू होगा, अभी हम सुरक्षित भुगतान की आख़िरी तैयारी कर रहे हैं।")}</p>
        <ul className="mt-4 grid gap-2 text-body-sm">
          {GETS[lang].map((g) => (
            <li key={g} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {g}
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-2.5">
          <a href="mailto:hello@kundlinaksha.com?subject=Notify%20me%20when%20Kundli%20Pro%20opens" className="pro-glow pressable inline-flex h-12 items-center justify-center gap-2 rounded-full text-body font-semibold">
            <Sparkles className="size-4" aria-hidden />
            {t(lang, "Email me when it opens", "शुरू होते ही मुझे ईमेल करें")}
          </a>
          <Link href={lang === "hi" ? "/hi/free-kundli" : "/free-kundli"} onClick={onClose} className="pressable inline-flex h-12 items-center justify-center rounded-full bg-fill-2 text-body font-semibold hover:bg-hover">
            {t(lang, "Make a free Kundli meanwhile", "तब तक मुफ़्त कुंडली बनाएँ")}
          </Link>
        </div>
      </div>
    </dialog>
  );
}

/** The one door into Kundli Pro: a checkout link when configured, else the "opens soon" note. */
export function ProBuyButton({ children, className, bare = false, id, lang = "en" }: { children?: ReactNode; className?: string; bare?: boolean; id?: string; lang?: Lang }) {
  const [open, setOpen] = useState(false);
  const cls = bare ? className : cx("pro-glow pressable inline-flex items-center justify-center gap-2 rounded-full font-semibold", className ?? "h-14 px-7 text-body-lg");
  const body = children ?? (
    <>
      <Sparkles className="size-5 shrink-0" strokeWidth={2.4} aria-hidden />
      {t(lang, "Get Kundli Pro", "कुंडली प्रो लें")} · ₹{PRO_PRICE}
    </>
  );
  if (CHECKOUT) {
    return (
      <a id={id} href={CHECKOUT} rel="noopener" className={cls}>
        {body}
      </a>
    );
  }
  return (
    <>
      <button id={id} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className={cls}>
        {body}
      </button>
      {open ? <SoonDialog open lang={lang} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

/** A locked field that hints the next step: your own details come with Pro. */
export function LockedField({ label, className, lang = "en" }: { label: string; className?: string; lang?: Lang }) {
  return (
    <ProBuyButton lang={lang} bare className={cx("group flex w-full items-center gap-2.5 rounded-full border border-dashed border-line-2 bg-fill px-4 text-start text-body-sm text-ink-3 transition-colors hover:border-violet/50 hover:text-ink-2", className ?? "h-12")}>
      <Lock className="size-4 shrink-0" aria-hidden />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="pro-chip shrink-0">₹{PRO_PRICE}</span>
    </ProBuyButton>
  );
}

/** Sticky price bar once the hero's button has scrolled away. */
export function ProStickyBar({ watchId, lang = "en" }: { watchId: string; lang?: Lang }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e!.isIntersecting && e!.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [watchId]);
  return (
    <div inert={!show} className={cx("pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-300", show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}>
      <div className={cx("glass-strong flex w-full max-w-xl items-center gap-3 rounded-full py-2 ps-5 pe-2", show && "pointer-events-auto")}>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-body-sm font-semibold">
            {t(lang, "Kundli Pro", "कुंडली प्रो")} · ₹{PRO_PRICE}
          </span>
          <span className="block truncate text-caption text-ink-3">{t(lang, "One Kundli · pay once · Hindi & English", "एक कुंडली · एकमुश्त शुल्क · हिंदी और अंग्रेज़ी")}</span>
        </span>
        <ProBuyButton lang={lang} className="h-11 shrink-0 px-5 text-body-sm">
          <Sparkles className="size-4" aria-hidden /> {t(lang, "Get it", "अभी लें")}
        </ProBuyButton>
      </div>
    </div>
  );
}
