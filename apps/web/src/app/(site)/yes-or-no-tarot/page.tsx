import { ToolPage } from "@/components/site/tool-page";
import { YesNoTarot } from "@/components/world/tarot";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Yes or No Tarot: Free One-Card Answer to Your Question", description: "Ask a yes-or-no question, pick one card from the deck and get an instant yes, no or maybe answer with the card's meaning. Free yes or no tarot reading online.", path: "/yes-or-no-tarot", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/yes-or-no-tarot"
      crumb={"Yes or No Tarot"}
      eyebrow={"One question \u00b7 one card"}
      title={"Yes or no tarot"}
      description={"Ask a yes-or-no question, pick one card from the deck and get an instant yes, no or maybe answer with the card's meaning. Free yes or no tarot reading online."}
      intro={"Type your question, take a breath and choose the card that calls to you. The card turns over with a clear yes, no or maybe, plus what it suggests about the situation."}
      tool={<YesNoTarot />}
      explain={[{ title: "How yes or no tarot works", body: <><p>{"Each of the 78 cards leans towards yes, no or maybe. Bright, forward-moving cards such as The Sun, The Star, The World and the Aces lean yes. Cards of endings, conflict or worry, such as The Tower, the Ten of Swords or the Five of Pentacles, lean no. Cards of waiting or uncertainty, such as The Hanged Man or The Moon, say maybe."}</p><p>{"A reversed card weakens the answer: an upright yes becomes a maybe, and an upright maybe becomes a no."}</p></> }, { title: "Asking a good question", body: <><p>{"Keep it simple and about you: \"Should I apply for this job?\" works better than a question about someone else's private choices. If the answer is maybe, the outcome likely depends on what you do next, so read the card's meaning for a hint."}</p></> }]}
      faqs={[{ q: "Can tarot really answer yes or no?", a: "It gives a traditional leaning for each card. Treat it as a nudge for reflection, not a final verdict on important decisions." }, { q: "What if I get maybe?", a: "Maybe means the situation is still open. Read the card's meaning: it usually points to what would tip the balance." }, { q: "Can I ask the same question again?", a: "You can, but repeated draws on the same question tend to muddy the answer. Sit with the first card, then ask a new, more specific question if needed." }, { q: "Which cards mean yes?", a: "The Fool, The Magician, The Empress, The Lovers, The Chariot, The Star, The Sun, The World and most Aces are classic yes cards." }]}
      related={["/tarot-reading", "/angel-numbers", "/zodiac-compatibility", "/horoscope", "/dream-meaning", "/chinese-zodiac"]}
    />
  );
}
