import { ToolPage } from "@/components/site/tool-page";
import { DreamSearch } from "@/components/world/mystic";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Dream Meanings Dictionary: Snakes, Falling, Teeth and More", description: "Free dream dictionary: what dreaming of snakes, falling, teeth, water, death or being chased means, with psychological and traditional Indian readings.", path: "/dream-meaning", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/dream-meaning"
      crumb={"Dream Meanings"}
      eyebrow={"Dream dictionary \u00b7 Swapna"}
      title={"Dream meanings"}
      description={"Free dream dictionary: what dreaming of snakes, falling, teeth, water, death or being chased means, with psychological and traditional Indian readings."}
      intro={"Search 35+ common dream symbols. Each one has the modern psychological reading, typical scenarios and, where it exists, the traditional Indian interpretation from swapna shastra."}
      tool={<DreamSearch />}
      explain={[{ title: "How to read your dreams", body: <><p>{"Most dream researchers agree that dreams reflect what is on our minds: worries, hopes, memories and unfinished emotional business. Symbols are personal. A dog means something different to someone who loves dogs and someone who was bitten as a child, so start with how the dream made you feel."}</p><p>{"Write the dream down as soon as you wake, note the strongest feeling, then look up the main symbols here. Ask what in your waking life matches that feeling."}</p></> }, { title: "Traditional Indian dream interpretation", body: <><p>{"Indian tradition, including swapna shastra and the Puranas, has its own dream meanings: seeing a temple, a cow, an elephant or a deity is considered very auspicious, and dreaming of death is famously read as a sign of long life. We mention these readings respectfully, as tradition, alongside the modern view."}</p></> }]}
      faqs={[{ q: "What does it mean to dream of a snake?", a: "Often transformation, hidden fears or a situation you feel wary of. In Indian tradition snakes are also linked with protection and Nag devatas." }, { q: "Why do I dream of falling?", a: "Falling dreams usually mirror a loss of control or security, or simply stress and tiredness." }, { q: "Are dreams predictions?", a: "Modern research sees dreams as processing, not prediction. Traditional systems do read some dreams as omens; we present both views." }, { q: "Why do I keep having the same dream?", a: "Recurring dreams often point to an unresolved worry. They tend to fade once the underlying issue is addressed." }]}
      related={["/tarot-reading", "/angel-numbers", "/palm-reading", "/moon-phase-today", "/horoscope", "/yes-or-no-tarot"]}
    />
  );
}
