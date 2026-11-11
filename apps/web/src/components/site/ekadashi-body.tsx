import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GlassIcon } from "@/components/ui/primitives";
import { FESTIVAL_YEARS, yearEvents } from "@/lib/site/festivals";
import { type Lang, tr } from "@/lib/site/lang";
import { faqLd, pageMeta } from "@/lib/site/seo";
import { FestivalMonths } from "./festival-list";
import { Faq, PageIntro, RelatedTools, SitePage } from "./site-chrome";

export function ekadashiMeta(year: string, lang: Lang): Metadata {
  const languages = { en: `/ekadashi/${year}`, hi: `/hi/ekadashi/${year}` };
  return lang === "hi"
    ? pageMeta({ title: `एकादशी ${year} सूची: सभी एकादशी की तारीख और पारण समय`, description: `${year} में पड़ने वाली सभी एकादशियों की तिथि और नाम (निर्जला, देवशयनी, देवउठनी आदि), साथ में हर व्रत के पारण का समय, नई दिल्ली के अनुसार।`, path: `/hi/ekadashi/${year}`, absolute: true, languages, locale: "hi_IN" })
    : pageMeta({ title: `Ekadashi ${year} List: All Ekadashi Dates and Parana Time`, description: `All Ekadashi dates in ${year} with names (Nirjala, Devshayani, Devutthana and more) and the parana (fast-breaking) time for each, for New Delhi.`, path: `/ekadashi/${year}`, absolute: true, languages });
}

export function EkadashiBody({ year, lang }: { year: string; lang: Lang }) {
  const y = Number(year);
  if (!FESTIVAL_YEARS.includes(y)) notFound();
  const hi = lang === "hi";
  const events = yearEvents(y).filter((e) => e.kind === "ekadashi");
  const faqs = hi
    ? [
        { q: "एकादशी का पारण कब करें?", a: "एकादशी व्रत अगले दिन द्वादशी तिथि में खोला जाता है, इसे पारण कहते हैं। पारण सूर्योदय के बाद और हरि वासर (द्वादशी का पहला चौथाई भाग) बीतने पर करें, पर द्वादशी समाप्त होने से पहले। सुबह का समय सबसे उत्तम माना गया है।" },
        { q: "यहाँ एकादशी किस नियम से दी गई है?", a: "स्मार्त नियम से: व्रत उस दिन रखा जाता है जिस दिन सूर्योदय के समय एकादशी तिथि हो। वैष्णव (इस्कॉन) परंपरा में व्रत कभी-कभी एक दिन बाद होता है।" },
      ]
    : [
        { q: "What is parana time?", a: "Parana is the time to break the Ekadashi fast on the next day: after sunrise and after the first quarter of Dwadashi (Hari Vasara), and before Dwadashi ends, ideally in the morning." },
        { q: "Which Ekadashi rule do you follow?", a: "The Smarta rule: the fast is on the day Ekadashi prevails at sunrise. Vaishnava (ISKCON) dates can be a day later." },
      ];
  const base = hi ? "/hi" : "";
  return (
    <SitePage
      lang={lang}
      alternate={hi ? { href: `/ekadashi/${y}`, label: "English" } : { href: `/hi/ekadashi/${y}`, label: "हिन्दी" }}
      crumbs={[
        { name: tr(lang, `Festivals ${y}`, `त्योहार ${y}`), href: `${base}/festivals/${y}` },
        { name: tr(lang, `Ekadashi ${y}`, `एकादशी ${y}`), href: `${base}/ekadashi/${y}` },
      ]}
      jsonLd={[faqLd(faqs)]}
    >
      <PageIntro eyebrow={tr(lang, `Ekadashi ${y}`, `एकादशी ${y}`)} title={tr(lang, `Ekadashi ${y}: dates and parana times`, `एकादशी ${y}: व्रत तिथियाँ और पारण का समय`)} art={<GlassIcon name="bell" size={84} />} tone="var(--mint)">
        {tr(lang, `${events.length} Ekadashis in ${y}, with the time to break each fast the next day. Timings for New Delhi.`, `${y} में कुल ${events.length} एकादशी व्रत हैं। हर व्रत के साथ अगले दिन पारण का समय भी दिया गया है। समय नई दिल्ली के अनुसार।`)}
      </PageIntro>
      <FestivalMonths events={events} year={y} linkMajor={false} lang={lang} />
      <Faq items={faqs} lang={lang} />
      <RelatedTools hrefs={["/festivals/2026", "/panchang", "/muhurat", "/rashifal", "/gochar", "/free-kundli"]} lang={lang} />
    </SitePage>
  );
}
