import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Moon Sign Calculator: Find Your Rashi by Date of Birth", description: "Find your Vedic Moon sign (Rashi), birth nakshatra, pada and lucky name syllable from your date, time and place of birth. Free and accurate (Lahiri ayanamsha).", path: "/moon-sign-calculator", absolute: true, languages: { en: "/moon-sign-calculator", hi: "/hi/moon-sign-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/moon-sign-calculator"
      crumb={"Moon Sign Calculator"}
      eyebrow={"Rashi calculator \u00b7 \u0930\u093e\u0936\u093f"}
      title={"Moon Sign (Rashi) Calculator"}
      description={"Find your Vedic Moon sign (Rashi), birth nakshatra, pada and lucky name syllable from your date, time and place of birth. Free and accurate (Lahiri ayanamsha)."}
      intro={"In Vedic astrology your Rashi is the sign the Moon occupied when you were born. It is the sign used for daily rashifal, Sade Sati and Kundli matching."}
      tool={<BirthTool kind="moon-sign" />}
      explain={[{ title: "Moon sign vs Sun sign", body: <><p>{"Western horoscopes use the Sun sign, which depends only on your birth date. Vedic astrology gives more weight to the Moon sign, which changes every two and a half days, so the exact date and place matter."}</p><p>{"Vedic signs are also sidereal: they are about 24\u00b0 behind the Western (tropical) signs today, so your Vedic sign is often the one before your Western sign."}</p></> }]}
      faqs={[{"q": "Why is my Rashi different from my zodiac sign?", "a": "Your 'zodiac sign' in magazines is usually the Western Sun sign. Your Rashi is the Vedic Moon sign, calculated in the sidereal zodiac."}, {"q": "Do I need my birth time?", "a": "Usually not, but the Moon moves about 13\u00b0 a day, so on days when it changes sign the time decides which Rashi it is."}, {"q": "Which Rashi should I read for rashifal?", "a": "Your Moon sign (Rashi)."}]}
      related={["/nakshatra-calculator", "/rashifal", "/rashi-by-name", "/sade-sati-calculator", "/free-kundli", "/ascendant-calculator"]}
    />
  );
}
