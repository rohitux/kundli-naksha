import { ArrowDown, Check, Languages, Lock, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { FreeVsProTable, ProDashboard, ProFeatureGrid } from "./pro";
import { ProBuyButton, ProStickyBar } from "./pro-buy";
import { ProDemo } from "./pro-demo";
import { Faq, SitePage } from "./site-chrome";
import { GlassIcon } from "@/components/ui/primitives";
import { buildProDemo } from "@/lib/site/pro-demo";
import { PRO_PRICE } from "@/lib/site/pricing";
import type { Lang } from "@/lib/site/lang";
import { breadcrumbLd, faqLd, pageMeta, SITE_URL } from "@/lib/site/seo";

const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

export function kundliProMeta(lang: Lang) {
  const languages = { en: "/kundli-pro", hi: "/hi/kundli-pro" };
  return lang === "hi"
    ? pageMeta({ title: "कुंडली प्रो: ₹251 में पूरी कुंडली का विश्लेषण और AI से जवाब", description: "आपकी पूरी वैदिक कुंडली एक जगह: वर्ग कुंडलियाँ, दशाएँ, योग, वर्षफल और हिंदी या अंग्रेज़ी में AI से जवाब। एक कुंडली के लिए ₹251, एक ही बार।", path: "/hi/kundli-pro", absolute: true, languages, locale: "hi_IN" })
    : pageMeta({ title: "Kundli Pro: Complete Kundli Dashboard with AI Answers for ₹251", description: "Your whole Vedic Kundli in one dashboard, with AI answers in Hindi or English: charts, dashas, yogas, Varshaphal and more. ₹251 for one Kundli, paid once.", path: "/kundli-pro", absolute: true, languages });
}

const FAQS_EN = [
  { q: "What do I get for ₹251?", a: "The complete Kundli Pro dashboard for one Kundli: all 13 sections including 16 divisional charts, Vimshottari and Yogini dashas, Ashtakavarga, yogas and doshas with their rules, Jaimini, Varshaphal, live transits, the full match report, a printable report, and AI answers from that chart in Hindi or English." },
  { q: "Is it a subscription?", a: "No. ₹251 is a one-time payment for one Kundli. There is no monthly fee and nothing renews." },
  { q: "Can I make Kundlis for my family?", a: "Yes. Each Kundli Pro is ₹251, so you can add your spouse, children or parents one by one. The free tools on this site stay free for everyone." },
  { q: "Is the demo my own chart?", a: "No. The demo uses a sample Kundli (Aarav, born 15 August 1990 in New Delhi) so you can see every section. After you get Kundli Pro you enter your own birth details and see your own chart." },
  { q: "I don't know my exact birth time. Is Pro still useful?", a: "Yes. Without a time, houses are counted from the Moon, and Pro marks every result that depends on the birth time, so you know what to rely on." },
  { q: "Is the AI an astrologer?", a: "The AI reads your calculated chart facts and explains them the way classical texts do, with the reason behind each point. It is a guide to traditional interpretation, not a prediction or a substitute for professional advice." },
  { q: "What happens to my birth details?", a: "Charts are calculated on your device. When you ask the AI something, it receives calculated placements only, never your name, birth date, time or place." },
  { q: "Does Kundli Pro sell gemstones or remedies?", a: "No. Kundli Naksha explains your chart. It does not sell gemstones, pujas or remedies, and it never uses fear to sell anything." },
];

const FAQS_HI = [
  { q: "₹251 में मुझे क्या मिलता है?", a: "एक कुंडली का पूरा प्रो डैशबोर्ड, जिसके सभी 13 हिस्से खुले रहते हैं: 16 वर्ग कुंडलियाँ, विंशोत्तरी और योगिनी दशा, अष्टकवर्ग, नियमों सहित योग और दोष, जैमिनी, वर्षफल, अभी का गोचर, पूरी मिलान रिपोर्ट, प्रिंट करने लायक रिपोर्ट, और उसी कुंडली पर आधारित AI के जवाब, हिंदी या अंग्रेज़ी में।" },
  { q: "क्या हर महीने पैसे देने होंगे?", a: "नहीं। ₹251 एक कुंडली के लिए एक ही बार का शुल्क है। न मासिक शुल्क, न अपने-आप रिन्यू होने वाला कोई प्लान।" },
  { q: "क्या परिवार वालों की कुंडली भी बना सकते हैं?", a: "हाँ। हर कुंडली प्रो ₹251 का है, तो आप जीवनसाथी, बच्चों या माता-पिता की कुंडली एक-एक करके जोड़ सकते हैं। इस साइट के मुफ़्त टूल सबके लिए हमेशा मुफ़्त रहेंगे।" },
  { q: "क्या डेमो में मेरी कुंडली दिखती है?", a: "नहीं। डेमो में एक नमूना कुंडली है (आरव, जन्म 15 अगस्त 1990, नई दिल्ली), ताकि आप हर हिस्सा पहले से देख सकें। कुंडली प्रो लेने के बाद आप अपना जन्म विवरण डालकर अपनी कुंडली देखेंगे।" },
  { q: "जन्म का सही समय नहीं पता, तो क्या प्रो काम का है?", a: "हाँ। समय न होने पर भाव चंद्रमा से गिने जाते हैं, और प्रो हर उस परिणाम पर साफ़ निशान लगाता है जो जन्म समय पर निर्भर है, ताकि आप जानें कि किस बात पर कितना भरोसा करें।" },
  { q: "क्या AI ज्योतिषी की जगह ले सकता है?", a: "AI आपकी कुंडली की गणना से निकले तथ्यों को पढ़कर उन्हें शास्त्रीय ढंग से समझाता है, हर बात के कारण के साथ। यह पारंपरिक फलादेश समझने में मदद करता है; यह न भविष्यवाणी है, न किसी विशेषज्ञ की सलाह का विकल्प।" },
  { q: "मेरे जन्म विवरण का क्या होता है?", a: "कुंडली आपके अपने फ़ोन या कंप्यूटर पर बनती है। AI से सवाल पूछने पर उसे केवल ग्रहों की गणना की गई स्थितियाँ भेजी जाती हैं; आपका नाम, जन्म तिथि, समय या स्थान कभी नहीं।" },
  { q: "क्या कुंडली प्रो रत्न या उपाय बेचता है?", a: "नहीं। कुंडली नक्शा आपकी कुंडली समझाता है, बस। हम रत्न, पूजा-पाठ या उपाय नहीं बेचते, और डर दिखाकर कुछ भी बेचने का तो सवाल ही नहीं।" },
];

const STATS: Array<[string, string, string]> = [
  ["13", "dashboard sections", "डैशबोर्ड के हिस्से"],
  ["16", "divisional charts, D1 to D60", "वर्ग कुंडलियाँ, D1 से D60"],
  ["120", "years of dasha timeline", "वर्षों तक की दशाएँ"],
  ["0.21′", "largest difference from Swiss Ephemeris", "स्विस एफ़ेमेरिस से सबसे बड़ा अंतर"],
];

const CALIBRATION: Array<[string, string, string]> = [
  ["Sun", "सूर्य", "0.03′"],
  ["Moon", "चंद्र", "0.16′"],
  ["Mars", "मंगल", "0.12′"],
  ["Jupiter", "गुरु", "0.16′"],
  ["Saturn", "शनि", "0.21′"],
  ["Lagna", "लग्न", "0.001′"],
];

const INCLUDED: Array<[string, string]> = [
  ["Full 13-section dashboard", "13 हिस्सों वाला पूरा डैशबोर्ड"],
  ["AI answers from your chart, Hindi or English", "आपकी कुंडली पर AI के जवाब, हिंदी या अंग्रेज़ी में"],
  ["Life timeline: every dasha and antardasha", "जीवन भर की हर महादशा और अंतर्दशा"],
  ["Varshaphal (yearly chart) and live transits", "वर्षफल और अभी का गोचर"],
  ["16 divisional charts and Ashtakavarga", "16 वर्ग कुंडलियाँ और अष्टकवर्ग"],
  ["Yogas, doshas and Jaimini with the rules shown", "योग, दोष और जैमिनी, नियमों सहित"],
  ["Complete match report", "पूरी मिलान रिपोर्ट"],
  ["Printable full report", "प्रिंट करने लायक पूरी रिपोर्ट"],
];

function Heading({ eyebrow, title, children, id }: { eyebrow: string; title: string; children?: ReactNode; id?: string }) {
  return (
    <div id={id} className="scroll-mt-24 text-center">
      <p className="text-caption font-semibold tracking-wide text-violet uppercase">{eyebrow}</p>
      <h2 className="mx-auto mt-2 max-w-[22ch] text-[1.9rem] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[2.6rem]">{title}</h2>
      {children ? <p className="mx-auto mt-3 max-w-[56ch] text-body-lg text-ink-2">{children}</p> : null}
    </div>
  );
}

export function KundliProBody({ lang }: { lang: Lang }) {
  const hi = lang === "hi";
  const demo = buildProDemo(lang);
  const FAQS = hi ? FAQS_HI : FAQS_EN;
  const self = hi ? "/hi/kundli-pro" : "/kundli-pro";
  const brand = t(lang, "Kundli Pro", "कुंडली प्रो");
  return (
    <SitePage
      lang={lang}
      alternate={hi ? { href: "/kundli-pro", label: "English" } : { href: "/hi/kundli-pro", label: "हिन्दी" }}
      appPromo={false}
      crumbs={[{ name: brand, href: self }]}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: brand,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Web",
          url: `${SITE_URL}${self}`,
          offers: { "@type": "Offer", price: String(PRO_PRICE), priceCurrency: "INR", description: t(lang, "One Kundli, one-time payment", "एक कुंडली, एक बार भुगतान") },
          publisher: { "@type": "Organization", name: "Kundli Naksha" },
        },
        faqLd(FAQS),
        breadcrumbLd([{ name: t(lang, "Home", "होम"), path: hi ? "/hi" : "/" }, { name: brand, path: self }]),
      ]}
    >
      {/* Hero */}
      <section className="relative mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="rise-in">
          <p className="pro-frame inline-flex h-9 items-center gap-2 rounded-full ps-1.5 pe-3.5 text-caption font-semibold">
            <span className="pro-chip">PRO</span>₹{PRO_PRICE} · {t(lang, "one Kundli · pay once", "एक कुंडली · एकमुश्त शुल्क")}
          </p>
          <h1 className="mt-5 max-w-[15ch] text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[3.8rem]">
            {t(lang, "Your complete Kundli,", "अपनी पूरी कुंडली समझिए,")}{" "}
            <span className="pro-shimmer bg-[linear-gradient(90deg,var(--sun),var(--rose),var(--violet),var(--sun))] bg-clip-text text-transparent">{hi ? `सिर्फ़ ₹${PRO_PRICE} में।` : `decoded for ₹${PRO_PRICE}.`}</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-body-lg text-ink-2">{t(lang, "Every chart, every dasha, your year ahead, and AI that answers your questions from your own placements. In Hindi or English, with the reason behind every line.", "सभी वर्ग कुंडलियाँ, जीवन भर की दशाएँ, आने वाले वर्ष का फल, और ऐसा AI जो आपकी अपनी ग्रह-स्थितियों को देखकर आपके सवालों के जवाब देता है। हिंदी या अंग्रेज़ी में, हर बात के कारण के साथ।")}</p>
          <ul className="mt-6 grid gap-2 text-body-sm sm:grid-cols-2">
            {(hi ? ["13 हिस्सों वाला डैशबोर्ड", "आपकी कुंडली पर AI के जवाब", "120 वर्षों की दशाएँ", "वर्षफल और गोचर"] : ["13-section dashboard", "AI answers from your chart", "Life timeline to 120 years", "Varshaphal and transits"]).map((x) => (
              <li key={x} className="flex items-center gap-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ProBuyButton id="pro-hero-cta" lang={lang} />
            <Link href="#demo" className="pressable inline-flex h-14 items-center justify-center gap-2 rounded-full bg-fill-2 px-6 text-body font-semibold hover:bg-hover">
              {t(lang, "Try the live demo", "डेमो चलाकर देखें")}
              <ArrowDown className="size-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-3 text-caption text-ink-3">{t(lang, "One-time payment · No subscription · Charts calculated on your device", "एकमुश्त शुल्क · कोई मासिक प्लान नहीं · कुंडली आपके डिवाइस पर ही बनती है")}</p>
        </div>
        <div className="rise-in relative [animation-delay:120ms]">
          <ProDashboard lang={lang} />
          <div className="float-b glass absolute -start-6 -bottom-6 hidden items-center gap-2.5 rounded-[18px] p-2.5 pe-4 xl:flex">
            <GlassIcon name="ask" size={32} />
            <span className="leading-tight">
              <span className="block text-micro font-semibold text-ink-3">{t(lang, "Ask in Hindi or English", "हिंदी या अंग्रेज़ी में पूछें")}</span>
              <span className="block text-body-sm font-semibold">मेरी शादी कब होगी?</span>
            </span>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label={t(lang, "Why people trust Kundli Pro", "लोग कुंडली प्रो पर भरोसा क्यों करते हैं")} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            [Target, t(lang, "Calculated, not guessed", "गणना पर आधारित, अंदाज़े पर नहीं"), t(lang, "Within 0.21′ of Swiss Ephemeris across 80 test charts", "80 परीक्षण कुंडलियों में स्विस एफ़ेमेरिस से 0.21′ के भीतर")],
            [Lock, t(lang, "Private by design", "आपकी जानकारी सुरक्षित"), t(lang, "Charts calculated on your device; AI never sees your name or birth data", "कुंडली आपके डिवाइस पर बनती है; AI को आपका नाम या जन्म विवरण कभी नहीं दिखता")],
            [Languages, t(lang, "Hindi and English", "हिंदी और अंग्रेज़ी"), t(lang, "Read and ask in the language you think in", "जिस भाषा में सोचते हैं, उसी में पढ़िए और पूछिए")],
            [ShieldCheck, t(lang, "No fear, no upsells", "न डर, न ज़बरदस्ती की बिक्री"), t(lang, "No gemstones, pujas or remedies sold. Ever.", "रत्न, पूजा-पाठ या उपाय, हम कुछ भी नहीं बेचते।")],
          ] as const
        ).map(([Icon, title, b]) => (
          <div key={title} className="surface flex items-start gap-3 rounded-[22px] p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-violet/12 text-violet">
              <Icon className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-body-sm font-semibold">{title}</span>
              <span className="block text-caption text-ink-2">{b}</span>
            </span>
          </div>
        ))}
      </section>

      {/* Numbers */}
      <section aria-label={t(lang, "Kundli Pro in numbers", "आँकड़ों में कुंडली प्रो")} className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map(([n, en, h]) => (
          <div key={en} className="pro-card rounded-[22px] p-5 text-center">
            <p className="text-[2.2rem] leading-none font-semibold tracking-tight tnum">{n}</p>
            <p className="mt-1.5 text-caption text-ink-2">{hi ? h : en}</p>
          </div>
        ))}
      </section>

      {/* Live demo */}
      <section className="mt-20">
        <Heading id="demo" eyebrow={t(lang, "Live demo", "लाइव डेमो")} title={t(lang, "Click through Kundli Pro with a sample Kundli", "एक नमूना कुंडली पर कुंडली प्रो आज़माइए")}>
          {t(lang, "This is Aarav's sample chart, so you can explore every section before you buy. With Kundli Pro, all of it is about you.", "यह आरव की नमूना कुंडली है, ताकि ख़रीदने से पहले आप हर हिस्सा ख़ुद देख सकें। कुंडली प्रो में यही सब आपकी अपनी कुंडली से बनेगा।")}
        </Heading>
        <div className="mt-8">
          <ProDemo d={demo} />
        </div>
      </section>

      {/* Features */}
      <section className="mt-20">
        <Heading id="features" eyebrow={t(lang, "What you get", "क्या-क्या मिलेगा")} title={hi ? `₹${PRO_PRICE} में पूरा कुंडली प्रो` : `Everything in Kundli Pro, for ₹${PRO_PRICE}`} />
        <div className="mt-8">
          <ProFeatureGrid lang={lang} />
        </div>
      </section>

      {/* How it works */}
      <section className="mt-20">
        <Heading eyebrow={t(lang, "How it works", "कैसे शुरू करें")} title={t(lang, "Ready in under a minute", "एक मिनट से कम में तैयार")} />
        <ol className="mt-8 grid gap-3 md:grid-cols-3">
          {(
            [
              [t(lang, "Get Kundli Pro", "कुंडली प्रो लें"), hi ? `एक कुंडली के लिए एक बार ₹${PRO_PRICE} का भुगतान करें। कोई मासिक प्लान नहीं।` : `Pay ₹${PRO_PRICE} once for one Kundli. No subscription.`],
              [t(lang, "Add your birth details", "अपना जन्म विवरण डालें"), t(lang, "Date, time and place of birth. The chart is calculated on your device.", "जन्म की तारीख़, समय और स्थान भरें। कुंडली आपके डिवाइस पर ही बनती है।")],
              [t(lang, "Explore and ask", "पढ़ें और पूछें"), t(lang, "Open every section, follow your timeline and ask the AI anything about your chart.", "हर हिस्सा खोलकर पढ़ें, अपनी दशाएँ देखें और अपनी कुंडली के बारे में AI से जो चाहें पूछें।")],
            ] as const
          ).map(([title, b], i) => (
            <li key={title} className="surface relative overflow-hidden rounded-[26px] p-6">
              <span className="absolute -end-2 -top-6 text-[6rem] leading-none font-semibold text-violet/10 tnum" aria-hidden>
                {i + 1}
              </span>
              <span className="grid size-10 place-items-center rounded-full bg-primary text-body font-semibold text-on-primary tnum">{i + 1}</span>
              <h3 className="mt-4 text-title-3">{title}</h3>
              <p className="mt-1.5 text-body-sm text-ink-2">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Compare */}
      <section className="mt-20">
        <Heading id="compare" eyebrow={t(lang, "Free and Pro", "मुफ़्त और प्रो")} title={t(lang, "Free tools stay complete. Pro reads your whole chart.", "मुफ़्त टूल पूरे के पूरे मुफ़्त। प्रो में आपकी पूरी कुंडली का विश्लेषण।")}>
          {t(lang, "Keep using every free tool. Kundli Pro adds the full dashboard and readings made from your own Kundli.", "सभी मुफ़्त टूल पहले की तरह इस्तेमाल करते रहिए। कुंडली प्रो इनके ऊपर पूरा डैशबोर्ड और आपकी अपनी कुंडली पर आधारित फलादेश जोड़ता है।")}
        </Heading>
        <div className="mx-auto mt-8 max-w-4xl">
          <FreeVsProTable lang={lang} />
        </div>
      </section>

      {/* Accuracy */}
      <section className="mt-20 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-caption font-semibold tracking-wide text-violet uppercase">{t(lang, "Accuracy", "सटीकता")}</p>
          <h2 className="mt-2 max-w-[18ch] text-[1.9rem] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[2.6rem]">{t(lang, "Calculated, never guessed.", "हर अंक गणना से, अंदाज़े से नहीं।")}</h2>
          <p className="mt-3 max-w-[48ch] text-body-lg text-ink-2">{t(lang, "Lahiri ayanamsha, tested against Swiss Ephemeris. Largest difference across 80 charts from 1900 to 2050, in arc-minutes:", "लाहिड़ी अयनांश पर आधारित गणना, स्विस एफ़ेमेरिस से मिलाकर जाँची गई। 1900 से 2050 के बीच की 80 कुंडलियों में सबसे बड़ा अंतर (कला में):")}</p>
          <p className="mt-3 text-caption text-ink-3">{t(lang, "One arc-minute is 1/60 of a degree; a nakshatra pada spans 200.", "एक कला एक अंश का 1/60 हिस्सा है; एक नक्षत्र चरण 200 कला का होता है।")}</p>
        </div>
        <dl className="grid grid-cols-3 gap-2.5">
          {CALIBRATION.map(([k, kh, v]) => (
            <div key={k} className="surface rounded-[20px] px-4 py-4">
              <dt className="text-caption font-semibold text-ink-3">{hi ? kh : k}</dt>
              <dd className="text-title-2 tnum">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Price */}
      <section className="mt-20">
        <Heading id="pricing" eyebrow={t(lang, "Price", "क़ीमत")} title={t(lang, "One Kundli. One price. Yours to explore.", "एक कुंडली, एक क़ीमत, कोई छिपा शुल्क नहीं।")} />
        <div className="pro-frame relative mx-auto mt-8 max-w-xl overflow-hidden rounded-[34px] p-7 sm:p-9">
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-20 size-64 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--rose)_35%,transparent),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute -start-20 -bottom-24 size-64 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--violet)_35%,transparent),transparent)]" />
          <p className="relative flex items-center gap-2 text-title-3">
            {brand} <span className="pro-chip">PRO</span>
          </p>
          <p className="relative mt-3 flex items-end gap-2">
            <span className="text-[3.6rem] leading-none font-semibold tracking-tight tnum">₹{PRO_PRICE}</span>
            <span className="pb-2 text-body-sm text-ink-2">{t(lang, "one Kundli · pay once", "एक कुंडली · एकमुश्त शुल्क")}</span>
          </p>
          <ul className="relative mt-6 grid gap-2.5 text-body-sm sm:grid-cols-2">
            {INCLUDED.map(([en, h]) => (
              <li key={en} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {hi ? h : en}
              </li>
            ))}
          </ul>
          <ProBuyButton lang={lang} className="relative mt-8 h-14 w-full text-body-lg" />
          <p className="relative mt-3 text-center text-caption text-ink-3">{hi ? `परिवार के हर सदस्य की कुंडली ₹${PRO_PRICE} में। मुफ़्त टूल हमेशा मुफ़्त।` : `Kundlis for family members are ₹${PRO_PRICE} each. Free tools stay free.`}</p>
        </div>
      </section>

      <Faq items={FAQS} lang={lang} />

      {/* Final call */}
      <section className="relative isolate mt-16 flex flex-col items-center overflow-hidden rounded-[40px] px-6 py-16 text-center text-ink" data-theme="dark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/sky-dark.jpg" alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/orb.png" alt="" aria-hidden width={128} height={128} className="float-a size-32 drop-shadow-[0_20px_50px_rgb(155_140_255/0.5)]" />
        <h2 className="mt-6 max-w-[20ch] text-[2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3rem]">{t(lang, "Meet your whole chart today.", "अपनी कुंडली को आज ही पूरी तरह जानिए।")}</h2>
        <p className="mt-3 max-w-[44ch] text-body-lg text-ink-2">{t(lang, "Everything in the demo, made from your own birth details.", "डेमो में जो कुछ देखा, वह सब आपकी अपनी कुंडली से।")}</p>
        <ProBuyButton lang={lang} className="mt-8 h-14 px-8 text-body-lg" />
        <p className="mt-3 text-caption text-ink-3">₹{PRO_PRICE} · {t(lang, "one Kundli · pay once", "एक कुंडली · एकमुश्त शुल्क")}</p>
      </section>

      <ProStickyBar watchId="pro-hero-cta" lang={lang} />
    </SitePage>
  );
}
