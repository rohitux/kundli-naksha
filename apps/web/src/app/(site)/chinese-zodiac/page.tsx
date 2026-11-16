import Link from "next/link";

import { Section } from "@/components/site/site-chrome";
import { ToolPage } from "@/components/site/tool-page";
import { ANIMALS } from "@/lib/world/chinese";
import { ChineseZodiacTool } from "@/components/world/mystic";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Chinese Zodiac Calculator: Your Animal, Element and Best Matches", description: "Find your Chinese zodiac animal and element by the exact Chinese New Year date, with your personality, lucky numbers and colours, and best matches.", path: "/chinese-zodiac", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/chinese-zodiac"
      crumb={"Chinese Zodiac"}
      eyebrow={"Animal \u00b7 element \u00b7 year"}
      title={"Chinese zodiac"}
      description={"Find your Chinese zodiac animal and element by the exact Chinese New Year date, with your personality, lucky numbers and colours, and best matches."}
      intro={"Enter your birth date to find your animal and element. Born in January or February? We check the exact Lunar New Year date, so your sign is right."}
      tool={<ChineseZodiacTool />}
      after={
        /* The 12 animal pages had no crawlable link from their own index. */
        <Section title="All twelve animals">
          <div className="flex flex-wrap gap-2">
            {ANIMALS.map((a) => (
              <Link key={a.slug} href={`/chinese-zodiac/${a.slug}`} className="rounded-full bg-fill-2 px-3 py-1.5 text-caption font-semibold hover:bg-fill">
                {a.name}
              </Link>
            ))}
          </div>
        </Section>
      }
      explain={[{ title: "How the Chinese zodiac works", body: <><p>{"The Chinese zodiac is a 12-year cycle of animals (Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog and Pig) combined with five elements (Wood, Fire, Earth, Metal and Water) to form a 60-year cycle."}</p><p>{"The year begins at Chinese New Year, on the new moon between 21 January and 20 February. So someone born on 30 January 1995 is a Dog, not a Pig. Many websites get this wrong; we calculate the exact New Year for every year."}</p></> }, { title: "Compatibility", body: <><p>{"Animals four years apart form harmony trines (for example Rat, Dragon and Monkey) and are traditionally the best matches. Each animal also has a 'secret friend', while animals six years apart traditionally clash."}</p></> }]}
      faqs={[{ q: "What is my Chinese zodiac if I was born in January?", a: "If you were born before that year's Chinese New Year, your animal is the previous year's. The tool checks this automatically." }, { q: "What animal is 2027?", a: "2027 is the year of the Fire Goat, beginning on 6 February 2027." }, { q: "What is the most compatible Chinese zodiac match?", a: "Signs in the same harmony trine, such as Tiger, Horse and Dog, are traditionally the best matches." }]}
      related={["/zodiac-compatibility", "/life-path-number-calculator", "/lo-shu-grid-calculator", "/horoscope", "/angel-numbers", "/tarot-reading"]}
    />
  );
}
