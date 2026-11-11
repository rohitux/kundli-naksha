import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Free Kundli Online: Janam Kundli by Date of Birth", description: "Free Janam Kundli by date, time and place of birth: your birth chart, planet positions, Rashi, Lagna, nakshatra and current dasha, calculated in your browser.", path: "/free-kundli", absolute: true, languages: { en: "/free-kundli", hi: "/hi/free-kundli" } });

export default function Page() {
  return (
    <ToolPage
      path="/free-kundli"
      crumb={"Free Kundli"}
      eyebrow={"Janam Kundli \u00b7 \u091c\u0928\u094d\u092e \u0915\u0941\u0902\u0921\u0932\u0940"}
      title={"Free Kundli: your Janam Kundli, explained"}
      description={"Free Janam Kundli by date, time and place of birth: your birth chart, planet positions, Rashi, Lagna, nakshatra and current dasha, calculated in your browser."}
      intro={"Enter your birth details to see your birth chart, planet positions, Moon sign, Lagna, nakshatra and current dasha instantly. Free, no sign-up, and your details stay on your device."}
      tool={<BirthTool kind="kundli" />}
      explain={[{ title: "What a Kundli shows", body: <><p>{"A Kundli (birth chart) is a map of where the Sun, Moon, planets, Rahu and Ketu stood in the sky at the moment and place you were born, set against the 12 signs and 12 houses."}</p><p>{"Your Moon sign (Rashi) and birth nakshatra describe your mind and emotional nature; the Lagna (Ascendant) sets the houses that govern areas of life such as career, marriage and wealth; the Vimshottari dashas give the timing of life's chapters."}</p></> },{ title: "How we calculate it", body: <><p>{"Planet positions come from a modern ephemeris and are checked against Swiss Ephemeris, the reference used by professional software (worst case about 0.2 arc-minutes). We use the sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsha, the Government of India standard, and historical Indian time zones such as war time (UTC+6:30, 1942\u201345)."}</p></> }]}
      faqs={[{"q": "Is the Kundli really free?", "a": "Yes. Your birth chart, planet positions, Rashi, Lagna, nakshatra and dashas are free with no sign-up, as are matching, Panchang and every calculator. Kundli Pro (\u20b9251 for one Kundli, paid once) adds the full dashboard, AI answers and a printable report."}, {"q": "What do I need to make a Kundli?", "a": "Date, time and place of birth. If you don't know the time, we still calculate the Moon sign, nakshatra and dashas and count houses from the Moon."}, {"q": "Is this the same as a Hindi Kundli?", "a": "Yes. The calculations are the same. Kundli Pro shows every explanation in Hindi as well, and the Panchang, Rashifal and festival pages have Hindi versions."}, {"q": "How accurate is it?", "a": "Planet positions match Swiss Ephemeris to within a fraction of an arc-minute across 80 test charts from 1900 to 2050."}]}
      related={["/kundli-matching", "/moon-sign-calculator", "/ascendant-calculator", "/dasha-calculator", "/mangal-dosha-calculator", "/numerology-calculator"]}
      proExtras={[{"title": "AI answers from your chart", "body": "Ask about career, marriage, money or health in English or Hindi. Every answer shows the placements behind it."}, {"title": "Your year ahead (Varshaphal)", "body": "This year's solar-return chart with the year lord, Muntha and the dasha periods running through it."}, {"title": "The full 13-section dashboard", "body": "16 divisional charts, Ashtakavarga strength, yogas and doshas, Jaimini and live transits for your chart."}, {"title": "A printable full report", "body": "Your complete Kundli as a PDF with charts, dashas, yogas and explanations, to keep or share with family."}]}
    />
  );
}
