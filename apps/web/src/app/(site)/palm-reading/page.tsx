import { ToolPage } from "@/components/site/tool-page";
import { PalmReader } from "@/components/world/mystic";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Palm Reading Online: Free Guided Palmistry (Hast Rekha)", description: "Free online palm reading: identify your hand shape and your heart, head, life and fate lines step by step, or upload a palm photo for an AI-assisted reading.", path: "/palm-reading", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/palm-reading"
      crumb={"Palm Reading"}
      eyebrow={"Palmistry \u00b7 Hast rekha"}
      title={"Palm reading"}
      description={"Free online palm reading: identify your hand shape and your heart, head, life and fate lines step by step, or upload a palm photo for an AI-assisted reading."}
      intro={"Look at your dominant hand and answer five quick questions, with a diagram showing exactly where to look. You'll get the traditional reading for your hand shape and each major line."}
      tool={<PalmReader />}
      explain={[{ title: "The main lines of the palm", body: <><p>{"The heart line runs across the top of the palm and is read for emotions and relationships. The head line, below it, is read for thinking style. The life line curves around the thumb and describes vitality and lifestyle (not lifespan). The fate line, if you have one, runs up the middle of the palm and relates to career and direction."}</p><p>{"Hand shape is read through the four elements: Earth (square palm, short fingers), Air (square palm, long fingers), Fire (long palm, short fingers) and Water (long palm, long fingers)."}</p></> }, { title: "Which hand to read", body: <><p>{"Traditionally the non-dominant hand shows your natural potential and the dominant hand shows what you are making of it. Most readers start with the dominant hand."}</p></> }, { title: "A note on palmistry", body: <><p>{"Palmistry (hast rekha shastra in India, chiromancy in Europe) is a traditional art. It describes temperament and change; it does not predict illness, accidents or how long you will live, whatever some websites claim."}</p></> }]}
      faqs={[{ q: "Can you read my palm from a photo?", a: "Yes: upload a clear photo of your open palm and AI maps what it can see to the guided options. You can then adjust anything that looks wrong. The photo is not stored." }, { q: "Does a short life line mean a short life?", a: "No. In palmistry the life line describes energy and lifestyle, not lifespan. Many people with short life lines live long lives." }, { q: "What if I don't have a fate line?", a: "It's common. It is read as a self-made path rather than one fixed direction." }, { q: "Which hand should I read?", a: "Your dominant hand shows who you are becoming; your other hand shows your natural potential." }]}
      related={["/tarot-reading", "/dream-meaning", "/life-path-number-calculator", "/human-design-chart", "/rising-sign-calculator", "/angel-numbers"]}
    />
  );
}
