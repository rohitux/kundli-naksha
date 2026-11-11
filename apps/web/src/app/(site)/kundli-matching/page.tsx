import { ToolPage } from "@/components/site/tool-page";
import { MatchTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Kundli Matching by Date of Birth: Free 36 Guna Milan", description: "Free Kundli Milan for marriage: all 36 gunas with every koota explained, Nadi and Bhakoot doshas with exceptions, Mangal dosha for both and South Indian Porutham.", path: "/kundli-matching", absolute: true, languages: { en: "/kundli-matching", hi: "/hi/kundli-matching" } });

export default function Page() {
  return (
    <ToolPage
      path="/kundli-matching"
      crumb={"Kundli Matching"}
      eyebrow={"Kundli Milan \u00b7 \u0917\u0941\u0923 \u092e\u093f\u0932\u093e\u0928"}
      title={"Kundli Matching: 36-guna Milan and Porutham"}
      description={"Free Kundli Milan for marriage: all 36 gunas with every koota explained, Nadi and Bhakoot doshas with exceptions, Mangal dosha for both and South Indian Porutham."}
      intro={"Enter both people's birth details to see the 36-guna score with each of the eight kootas explained, Nadi and Bhakoot doshas with their traditional exceptions, Mangal dosha for both, and the ten South Indian poruthams."}
      tool={<MatchTool />}
      explain={[{ title: "How Guna Milan works", body: <><p>{"Ashtakoota compares the two Moon signs and nakshatras across eight factors: Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7) and Nadi (8), for a total of 36 points. Traditionally 18 or more is considered acceptable."}</p></> },{ title: "Why we show more than the score", body: <><p>{"A single number hides what matters. We show each koota, which exceptions soften a Nadi or Bhakoot dosha, how Mangal dosha looks in both charts, and the South Indian Porutham (where Rajju and Vedha are essential), so families can discuss the details with clarity."}</p></> }]}
      faqs={[{"q": "How many gunas are needed for marriage?", "a": "Traditionally 18 of 36 is the minimum many families accept, but the individual kootas, doshas and the full charts matter more than the total."}, {"q": "What is Nadi dosha?", "a": "When both people share the same Nadi (Adi, Madhya or Antya), Nadi koota scores 0. Classical texts list exceptions, such as the same nakshatra in different padas, which we show separately."}, {"q": "Can I match Kundli by name only?", "a": "Name-based matching uses the first syllable to guess a nakshatra and is far less reliable. Use birth details whenever you can."}, {"q": "What is Porutham?", "a": "The South Indian system of ten agreements between the two stars; Rajju and Vedha are treated as essential."}]}
      related={["/mangal-dosha-calculator", "/free-kundli", "/moon-sign-calculator", "/muhurat", "/nakshatra-calculator", "/rashi-by-name"]}
      proExtras={[{"title": "The complete match report", "body": "Both full charts read together: 7th houses, Venus and Navamsha, every koota and dosha explained, with AI answers to your family's questions."}, {"title": "Timing for both of you", "body": "Each person's running dasha side by side, and the periods both timelines support for marriage."}]}
    />
  );
}
