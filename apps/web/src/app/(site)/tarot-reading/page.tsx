import { ToolPage } from "@/components/site/tool-page";
import { DailyCard, TarotReading } from "@/components/world/tarot";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Free Tarot Reading: Card of the Day, 3-Card, Love and Career Spreads", description: "Free online tarot reading: draw your card of the day, or shuffle and pick cards for a past-present-future, love, decision or career spread with full meanings.", path: "/tarot-reading", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/tarot-reading"
      crumb={"Tarot Reading"}
      eyebrow={"Tarot \u00b7 Card of the day"}
      title={"Free tarot reading"}
      description={"Free online tarot reading: draw your card of the day, or shuffle and pick cards for a past-present-future, love, decision or career spread with full meanings."}
      intro={"Shuffle the 78-card deck, pick your cards from the fan and watch them turn over. Every card comes with its upright or reversed meaning for your position in the spread."}
      tool={<><DailyCard /><TarotReading /></>}
      explain={[{ title: "How an online tarot reading works", body: <><p>{"A tarot deck has 78 cards: 22 Major Arcana for life's big themes and 56 Minor Arcana in four suits. Wands carry passion and action, Cups emotions and relationships, Swords thoughts and conflict, and Pentacles money, work and the material world."}</p><p>{"Here the deck is shuffled at random each time you press Shuffle. About one card in four can come up reversed, which usually softens, delays or turns the card's energy inward. You choose the cards yourself from the fan, just as you would at a table."}</p></> }, { title: "Choosing a spread", body: <><p>{"One card is perfect for a quick message or a daily focus. Past, Present, Future is the classic three-card spread for any situation. The Love spread shows you, the other person and the connection between you; the Decision spread compares two options; and the Career spread shows where you are, what blocks you and your next step."}</p><p>{"Hold one clear, open question in mind while you shuffle. \"What do I need to understand about\u2026\" works better than \"Will X happen?\", because tarot is best used for reflection rather than fixed prediction."}</p></> }, { title: "Card of the day", body: <><p>{"The card of the day is the same for everyone on a given date, so you can compare it with friends. Draw it every morning to build a streak, and note in the evening how its theme showed up in your day."}</p></> }]}
      faqs={[{ q: "Is this tarot reading really free?", a: "Yes. Every spread, the card of the day and all 78 card meanings are free, with no sign-up." }, { q: "Are online tarot readings accurate?", a: "Tarot is a tool for reflection, not a scientific method of prediction. The cards are shuffled at random; their value lies in the questions and insights they prompt." }, { q: "What does a reversed card mean?", a: "A reversed (upside-down) card usually means the card's energy is blocked, delayed, internal or being resisted. We show a separate reversed meaning for every card." }, { q: "How often should I do a reading?", a: "As often as it helps, but avoid asking the same question again and again. A daily card plus a deeper spread when something important comes up is a good rhythm." }, { q: "Which tarot deck is used?", a: "The traditional Rider\u2013Waite\u2013Smith structure and card names, with our own original card designs and meanings." }]}
      related={["/yes-or-no-tarot", "/angel-numbers", "/dream-meaning", "/horoscope", "/life-path-number-calculator", "/palm-reading"]}
    />
  );
}
