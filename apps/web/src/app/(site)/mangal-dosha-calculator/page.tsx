import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Mangal Dosha Calculator: Am I Manglik? Free Check with Cancellations", description: "Check whether you are Manglik: Mars from the Lagna, Moon and Venus with the houses counted, traditional cancellations, and what it really means for marriage.", path: "/mangal-dosha-calculator", absolute: true, languages: { en: "/mangal-dosha-calculator", hi: "/hi/mangal-dosha-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/mangal-dosha-calculator"
      crumb={"Mangal Dosha Calculator"}
      eyebrow={"Manglik check \u00b7 \u092e\u093e\u0902\u0917\u0932\u093f\u0915 \u0926\u094b\u0937"}
      title={"Mangal Dosha (Manglik) Calculator"}
      description={"Check whether you are Manglik: Mars from the Lagna, Moon and Venus with the houses counted, traditional cancellations, and what it really means for marriage."}
      intro={"See exactly where Mars sits from your Lagna, Moon and Venus, whether that counts as Mangal dosha, and which traditional cancellations apply, without fear-based language."}
      tool={<BirthTool kind="mangal" />}
      explain={[{ title: "What Mangal dosha means", body: <><p>{"Mangal (Kuja) dosha is traditionally said to occur when Mars is in the 1st, 2nd, 4th, 7th, 8th or 12th house. Around half of all charts meet that rule from at least one reference point, which is why the cancellations and the partner's chart matter so much."}</p><p>{"When both partners are Manglik, tradition treats the dosha as balanced. It is one input to matching, not a prediction about anyone's life."}</p></> }]}
      faqs={[{"q": "How common is Mangal dosha?", "a": "Very common: with three reference points and six houses, a large share of charts qualify, which is why cancellations exist."}, {"q": "Can Mangal dosha be cancelled?", "a": "Classical rules list cancellations such as Mars in its own or exaltation sign; we show those we apply."}, {"q": "Should I do expensive remedies?", "a": "Be cautious of anyone selling costly remedies based on this alone. Discuss the full charts with an astrologer you trust."}]}
      related={["/kundli-matching", "/kaal-sarp-dosh-calculator", "/free-kundli", "/sade-sati-calculator", "/ascendant-calculator", "/muhurat"]}
    />
  );
}
