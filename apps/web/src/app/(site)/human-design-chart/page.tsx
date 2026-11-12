import { ToolPage } from "@/components/site/tool-page";
import { HumanDesignTool } from "@/components/world/human-design";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Free Human Design Chart: Type, Strategy, Authority and Profile", description: "Free Human Design chart: your type (Generator, Projector, Manifestor, Reflector), strategy, authority, profile, defined centers and bodygraph.", path: "/human-design-chart", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/human-design-chart"
      crumb={"Human Design"}
      eyebrow={"Bodygraph calculator"}
      title={"Human Design chart"}
      description={"Free Human Design chart: your type (Generator, Projector, Manifestor, Reflector), strategy, authority, profile, defined centers and bodygraph."}
      intro={"Enter your birth date, exact time and place to draw your bodygraph. You'll see your type, strategy, inner authority, profile, defined centers and channels."}
      tool={<HumanDesignTool />}
      explain={[{ title: "What Human Design is", body: <><p>{"Human Design is a modern system, introduced in 1987, that combines Western astrology, the I Ching, the Kabbalah and the chakra system. It uses two moments: your birth (the Personality, drawn in black) and about 88 days earlier, when the Sun was 88\u00b0 behind (the Design, drawn in red)."}</p><p>{"The planets at both moments activate gates on a wheel of 64 I Ching hexagrams. When both ends of a channel are activated, the channel and its two centers become defined."}</p></> }, { title: "The five types", body: <><p>{"Generators (about 37%) and Manifesting Generators (about 33%) have a defined Sacral center and are built to respond to life. Manifestors (about 9%) initiate. Projectors (about 20%) guide others and wait for recognition. Reflectors (about 1%) have no defined centers and mirror their environment."}</p></> }]}
      faqs={[{ q: "Why does Human Design need my exact birth time?", a: "The Moon moves fast and the gates are narrow, so a different hour can change your type, profile or channels." }, { q: "Is this chart accurate?", a: "It uses the same astronomy as our Kundli and the standard gate wheel, so the mechanics match other Human Design calculators." }, { q: "What does my authority mean?", a: "Your authority is the way your body makes reliable decisions, for example by waiting out emotions (Emotional) or trusting a gut response (Sacral)." }, { q: "Is Human Design scientific?", a: "No. It is a modern spiritual system that many people find useful for self-reflection." }]}
      related={["/birth-chart-calculator", "/rising-sign-calculator", "/life-path-number-calculator", "/tarot-reading", "/free-kundli", "/synastry-chart"]}
    />
  );
}
