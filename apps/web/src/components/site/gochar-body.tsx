import { SIGNS } from "@naksha/engine";
import type { Metadata } from "next";
import { PlanetOrb } from "@/components/charts/charts";
import { GlassIcon } from "@/components/ui/primitives";
import { planetName } from "@/lib/format";
import { type Lang, tr } from "@/lib/site/lang";
import { faqLd, pageMeta } from "@/lib/site/seo";
import { gocharYear } from "@/lib/site/today";
import { GocharTimeline } from "./gochar-view";
import { Faq, PageIntro, RelatedTools, SitePage } from "./site-chrome";
import { SkyWheel } from "./sky-wheel";

const langs = { en: "/gochar", hi: "/hi/gochar" };

export function gocharMeta(lang: Lang): Metadata {
  return lang === "hi"
    ? pageMeta({ title: "गोचर 2026–27: ग्रहों का राशि परिवर्तन, वक्री और मार्गी", description: "आने वाले 12 महीनों में कौन-सा ग्रह कब राशि बदलेगा, कब वक्री या मार्गी होगा, सटीक समय के साथ, और आपकी राशि से वह किस भाव में रहेगा।", path: "/hi/gochar", absolute: true, languages: langs, locale: "hi_IN" })
    : pageMeta({ title: "Gochar 2026–27: Planet Transit Dates, Vakri and Margi", description: "Planetary transits for the next 12 months: when each planet changes sign or turns retrograde (vakri) or direct (margi), with exact IST times and houses.", path: "/gochar", absolute: true, languages: langs });
}

export async function GocharBody({ lang }: { lang: Lang }) {
  const { sky, events, generatedAt } = await gocharYear();
  const hi = lang === "hi";
  const faqs = hi
    ? [
        { q: "गोचर क्या है?", a: "आकाश में ग्रहों की वर्तमान चाल को गोचर कहते हैं। जब कोई ग्रह राशि बदलता है या वक्री-मार्गी होता है, तो आपकी चंद्र राशि से वह जिस भाव में आता है, उसी के अनुसार उसका फल देखा जाता है।" },
        { q: "वक्री ग्रह का क्या मतलब है?", a: "पृथ्वी से देखने पर कोई ग्रह कुछ समय के लिए उल्टी दिशा में चलता दिखाई देता है, इसे वक्री होना कहते हैं। परंपरा में यह उस ग्रह से जुड़े अधूरे कामों को दोबारा देखने और पुनर्विचार का समय माना जाता है।" },
      ]
    : [
        { q: "What is gochar?", a: "Gochar means the planets' current movement. When a planet changes sign or turns retrograde or direct, tradition reads its effect from the house it falls in, counted from your Moon sign." },
        { q: "What does retrograde (vakri) mean?", a: "Seen from Earth, a planet appears to move backwards for a while. Tradition treats it as a time to revisit what that planet stands for, not as something to fear." },
      ];
  return (
    <SitePage lang={lang} alternate={hi ? { href: "/gochar", label: "English" } : { href: "/hi/gochar", label: "हिन्दी" }} crumbs={[{ name: tr(lang, "Transit calendar", "गोचर"), href: hi ? "/hi/gochar" : "/gochar" }]} jsonLd={[faqLd(faqs)]}>
      <PageIntro eyebrow={tr(lang, "Gochar · planet transits", "गोचर · ग्रह परिवर्तन")} title={tr(lang, "Planetary transit calendar", "ग्रह गोचर कैलेंडर")} art={<GlassIcon name="transit" size={84} />} tone="var(--sky)">
        {tr(lang, "Every sign change and retrograde or direct station for the next 12 months, with exact times in IST. Pick your Moon sign to see what each one means for you.", "आने वाले 12 महीनों के सभी राशि परिवर्तन और वक्री-मार्गी, सटीक समय के साथ। अपनी चंद्र राशि चुनें और जानें कि हर गोचर आपके लिए क्या लेकर आ रहा है।")}
      </PageIntro>

      <section className="instrument mt-8 grid items-center gap-8 rounded-[32px] p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <SkyWheel planets={sky} lang={lang} />
        <div>
          <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{tr(lang, "Where the planets are now", "अभी ग्रह कहाँ हैं")}</p>
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {sky.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-[16px] bg-fill px-3 py-2.5">
                <PlanetOrb id={p.id} size={30} />
                <span className="min-w-0 flex-1">
                  <span className="block text-body-sm font-semibold">{planetName(p.id, lang)}</span>
                  <span className="block text-caption text-ink-3 tnum">
                    {hi ? SIGNS[p.sign]!.hi : SIGNS[p.sign]!.sa} {Math.floor(p.longitude % 30)}°
                  </span>
                </span>
                {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <span className="rounded-full bg-sun/14 px-2 py-0.5 text-micro font-semibold text-sun">{tr(lang, "Retrograde", "वक्री")}</span> : null}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-caption text-ink-3">{tr(lang, "Sidereal zodiac, Lahiri ayanamsha. Rahu and Ketu always move backwards.", "निरयन राशिचक्र, लाहिड़ी अयनांश। राहु और केतु सदा वक्री चाल से चलते हैं।")}</p>
        </div>
      </section>

      <GocharTimeline events={events} generatedAt={generatedAt} lang={lang} />
      <Faq items={faqs} lang={lang} />
      <RelatedTools hrefs={["/rashifal", "/rashifal-2027", "/sade-sati-calculator", "/panchang", "/dasha-calculator", "/free-kundli"]} lang={lang} />
    </SitePage>
  );
}
