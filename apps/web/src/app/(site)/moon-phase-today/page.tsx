import { ToolPage } from "@/components/site/tool-page";
import { MoonPhaseTool } from "@/components/world/sky";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Moon Phase Today: Tonight's Moon, Next Full Moon and Moon Calendar", description: "What is the moon phase today? See tonight's Moon with illumination and age, the next full moon and new moon dates, the Moon's sign and a monthly moon calendar.", path: "/moon-phase-today", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/moon-phase-today"
      crumb={"Moon Phase Today"}
      eyebrow={"Tonight's Moon"}
      title={"Moon phase today"}
      description={"What is the moon phase today? See tonight's Moon with illumination and age, the next full moon and new moon dates, the Moon's sign and a monthly moon calendar."}
      intro={"See tonight's Moon exactly as it looks, how much is lit and how old it is. Drag the slider to scrub through the lunar cycle, and check upcoming full and new moons."}
      tool={<MoonPhaseTool />}
      explain={[{ title: "The phases of the Moon", body: <><p>{"The Moon takes about 29.5 days to go from new to full and back. At the New Moon it sits between Earth and Sun and is invisible; it then waxes through a crescent, the First Quarter and a gibbous phase to the Full Moon, before waning back through the Last Quarter."}</p><p>{"In the Hindu calendar, the full moon is Purnima and the new moon is Amavasya, and the 30 lunar days in between are the tithis used in the Panchang."}</p></> }, { title: "Full moon names", body: <><p>{"Each month's full moon has a traditional name in the West: the Wolf Moon in January, the Pink Moon in April, the Harvest Moon in September and the Cold Moon in December. In India, many Purnimas are festivals in their own right, from Guru Purnima to Sharad Purnima and Kartik Purnima."}</p></> }]}
      faqs={[{ q: "When is the next full moon?", a: "The next full moon is shown above with its exact time in your time zone and its traditional name." }, { q: "Why does the Moon change shape?", a: "We see different amounts of its sunlit half as it orbits Earth." }, { q: "What is the Moon's sign today?", a: "We show both the Western (tropical) sign and the Vedic rashi, which is usually one sign earlier." }, { q: "Is the moon phase the same everywhere?", a: "Yes, the phase is the same worldwide; only the local date and time of the exact phase differ." }]}
      related={["/panchang", "/mercury-retrograde", "/horoscope", "/festivals/2026", "/rashifal", "/dream-meaning"]}
    />
  );
}
