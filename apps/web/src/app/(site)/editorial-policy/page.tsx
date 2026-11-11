import Link from "next/link";
import { SitePage } from "@/components/site/site-chrome";
import { breadcrumbLd, pageMeta, SITE_NAME, SITE_URL } from "@/lib/site/seo";

export const metadata = pageMeta({
  title: "Editorial Policy: How We Research and Write",
  description: "Who writes Kundli Naksha's astrology guides, how each article is researched and checked, how we use AI tools, and the rules we follow on predictions and remedies.",
  path: "/editorial-policy",
});

const RULES: Array<[string, string]> = [
  ["Answer first", "Each guide opens with a short, direct answer, then explains the idea in plain language, then goes deeper for readers who want the detail."],
  ["Tradition, stated as tradition", "We describe Vedic astrology (Jyotish) as a traditional system of interpretation. We do not present it as a scientifically proven way to predict events, and we say so where it matters."],
  ["Show where schools differ", "When classical texts or regional traditions disagree, for example on Mangal dosha cancellations or Rahu's aspects, we describe the main views rather than pretending there is one rule."],
  ["No fear, no selling remedies", "We never use frightening language about doshas, Sade Sati or difficult placements, and we do not sell gemstones, yantras or pujas. Where traditional remedies are mentioned, they are described as practices, not cures or guarantees."],
  ["Sources you can check", "Interpretations are checked against classical works such as Brihat Parashara Hora Shastra, Phaladeepika and Saravali, and against established modern references. Articles list their sources."],
  ["Numbers match our calculator", "Astronomical facts (ayanamsha, house system, dasha lengths, matching tables) follow the same documented methods as our free tools, described on the About page."],
  ["Health, money and law", "Astrology is never a substitute for a doctor, a financial adviser or a lawyer. Articles on these topics say so clearly and avoid specific predictions."],
  ["Kept up to date", "Every article shows when it was published and last updated. Date-based pages (festivals, transits, Panchang) are recalculated or archived when their dates pass."],
];

export default function EditorialPolicy() {
  return (
    <SitePage
      crumbs={[{ name: "Editorial policy", href: "/editorial-policy" }]}
      jsonLd={[
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Editorial policy", path: "/editorial-policy" },
        ]),
        { "@context": "https://schema.org", "@type": "AboutPage", name: "Editorial policy", url: `${SITE_URL}/editorial-policy`, about: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME } },
      ]}
    >
      <div className="max-w-3xl">
        <header className="mt-8">
          <p className="text-caption font-semibold tracking-wide text-violet uppercase">Kundli Naksha Editorial Team</p>
          <h1 className="mt-2 text-[2.2rem] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[3rem]">How we research and write</h1>
          <p className="mt-4 text-body-lg text-ink-2">
            Kundli Naksha&apos;s promise is astrology you can actually understand. Our guides are written for people who have never studied Jyotish, without losing accuracy for those who have.
          </p>
        </header>

        <section className="article-body mt-10">
          <h2 id="who-writes">Who writes our guides</h2>
          <p>
            Articles are published by the <strong>Kundli Naksha Editorial Team</strong>: the people who build the site&apos;s calculation engine and free tools. We research each topic, draft and edit the article, and check every technical statement against our sources and our own calculations.
          </p>
          <p>
            When an independent, qualified Jyotish practitioner has reviewed an article, the article names them as its reviewer. We do not invent authors, credentials, reviews or personal stories.
          </p>
          <h2 id="ai">How we use AI tools</h2>
          <p>
            We use AI tools to help with research, outlining and drafting, and our product uses AI to explain charts. Every published article is edited by our team, checked against the sources it lists and against our calculation engine, and is held back if it fails that review. AI is never used to fabricate quotes, sources or expertise.
          </p>
          <h2 id="rules">The rules every article follows</h2>
        </section>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {RULES.map(([k, v]) => (
            <div key={k} className="surface rounded-[24px] p-5">
              <dt className="text-body font-semibold">{k}</dt>
              <dd className="mt-1.5 text-body-sm text-ink-2">{v}</dd>
            </div>
          ))}
        </dl>

        <section className="article-body mt-10">
          <h2 id="corrections">Corrections</h2>
          <p>
            If you find an error, please tell us through the <Link href="/contact">contact page</Link>. We correct factual mistakes promptly and update the article&apos;s &ldquo;Updated&rdquo; date when we do.
          </p>
          <h2 id="methodology">Calculation methodology</h2>
          <p>
            Our charts use the sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsha by default, whole-sign houses from the Lagna and the 120-year Vimshottari dasha. The full method, including accuracy tests against Swiss Ephemeris, is on the <Link href="/about#methodology">About page</Link>.
          </p>
        </section>
      </div>
    </SitePage>
  );
}
