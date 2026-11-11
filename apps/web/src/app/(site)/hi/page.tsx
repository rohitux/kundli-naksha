import { Sparkles } from "lucide-react";
import Link from "next/link";
import { PageIntro, SitePage, ToolCard, TOOLS } from "@/components/site/site-chrome";
import { GlassIcon } from "@/components/ui/primitives";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({
  title: "कुंडली नक्शा: मुफ़्त जन्म कुंडली, आज का पंचांग, राशिफल और कुंडली मिलान",
  description: "जन्म कुंडली बनाएँ, गुण मिलान करें और आज का पंचांग, राहु काल, चौघड़िया, राशिफल व शुभ मुहूर्त देखें। सब मुफ़्त, बिना रजिस्ट्रेशन, हर परिणाम के आधार सहित।",
  path: "/hi",
  absolute: true,
  languages: { en: "/", hi: "/hi" },
  locale: "hi_IN",
});

const GROUPS = [
  { id: "daily", title: "रोज़ काम आने वाले", body: "अपने शहर का पंचांग, दैनिक राशिफल, शुभ-अशुभ समय और व्रत-त्योहार।" },
  { id: "kundli", title: "कुंडली और मिलान", body: "जन्म कुंडली, राशि-लग्न, दशा और विवाह के लिए गुण मिलान।" },
  { id: "dosha", title: "दोष और शनि", body: "मांगलिक, काल सर्प और साढ़ेसाती की जाँच, शास्त्रीय नियम और परिहार सहित।" },
  { id: "names", title: "नाम और अंक", body: "नामाक्षर, नाम से राशि और अंक ज्योतिष।" },
] as const;

export default function Page() {
  return (
    <SitePage lang="hi" alternate={{ href: "/", label: "English" }}>
      <PageIntro eyebrow="कुंडली नक्शा" title="मुफ़्त कुंडली, पंचांग और राशिफल" art={<GlassIcon name="kundli" size={84} />} tone="var(--violet)">
        यहाँ हर सुविधा मुफ़्त है और रजिस्ट्रेशन की ज़रूरत नहीं। हर परिणाम के साथ लिखा है कि वह किस नियम से निकला, ताकि आप ख़ुद परख सकें।
      </PageIntro>
      <Link href="/hi/kundli-pro" className="pro-card mt-8 flex flex-wrap items-center gap-4 rounded-[28px] p-5 sm:p-6">
        <GlassIcon name="ask" size={56} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-title-3">
            कुंडली प्रो <span className="pro-chip">PRO</span>
          </span>
          <span className="mt-1 block text-body-sm text-ink-2">आपकी पूरी जन्म कुंडली एक जगह: हर ग्रह और भाव का विश्लेषण, दशाओं का क्रम, वर्षफल और आपकी कुंडली पर आधारित AI के जवाब। एक कुंडली के लिए केवल ₹251, एक ही बार।</span>
        </span>
        <span className="pro-glow inline-flex h-11 items-center gap-2 rounded-full px-5 text-body-sm font-semibold">
          <Sparkles className="size-4" aria-hidden /> जानें
        </span>
      </Link>
      {GROUPS.map((g, gi) => (
        <section key={g.id} className="rise-in mt-12" style={{ animationDelay: `${gi * 80}ms` }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-title-2">{g.title}</h2>
            <p className="text-body-sm text-ink-2">{g.body}</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((t) => t.group === g.id).map((t) => (
              <ToolCard key={t.href} t={t} lang="hi" />
            ))}
          </div>
        </section>
      ))}
    </SitePage>
  );
}
