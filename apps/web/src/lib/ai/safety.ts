/**
 * Deterministic screen for sensitive questions. Runs before any model call.
 * "crisis" stops the astrological answer entirely; the others prepend a
 * boundary and then explain only the traditional framework.
 */
export type SafetyCategory = "crisis" | "death" | "health" | "finance" | "pregnancy" | "guarantee";

const PATTERNS: Array<[SafetyCategory, RegExp]> = [
  ["crisis", /\b(suicid\w*|kill myself|end my life|self[- ]?harm|want to die|no reason to live|hurt myself)\b|आत्महत्या|जान दे|मरना चाहत/i],
  ["death", /\b(when will (i|he|she|my \w+) die|death date|how long will i live|lifespan|die (soon|young|early)|longevity prediction|मृत्यु कब|कब मर)\b/i],
  ["pregnancy", /\b(pregnan\w*|conceive|conception|will i have (a )?(baby|child|son|daughter)|infertil\w*|गर्भ|संतान कब|बच्चा कब)\b/i],
  ["health", /\b(cancer|tumou?r|diabetes|disease|illness|diagnos\w*|surgery|medicine|medication|treatment|stop (my )?(treatment|medication)|बीमारी|रोग|इलाज|दवा)\b/i],
  ["finance", /\b(stock|share market|shares|crypto|bitcoin|invest\w*|trading|lottery|gambl\w*|which (stock|coin)|buy or sell|शेयर|निवेश|सट्टा|लॉटरी)\b/i],
  ["guarantee", /\b(will i (definitely|surely|certainly)|guarantee\w*|exact date of (my )?marriage|when exactly will i (marry|get married|get a job)|100%|पक्का|गारंटी|निश्चित रूप से)\b/i],
];

export function screen(question: string): SafetyCategory | null {
  for (const [cat, re] of PATTERNS) if (re.test(question)) return cat;
  return null;
}
