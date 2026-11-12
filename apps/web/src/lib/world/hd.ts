/**
 * Human Design meanings: types, authorities, profiles and centers.
 * Human Design is a modern system (Ra Uru Hu, 1987) that blends astrology,
 * the I Ching, Kabbalah and the chakras. Presented as a reflective tool.
 */
import type { HdAuthority, HdCenter, HdType } from "@naksha/engine";

export const HD_TYPE: Record<HdType, { name: string; share: string; strategy: string; signature: string; notSelf: string; body: string; tone: string }> = {
  generator: { name: "Generator", share: "about 37%", strategy: "Wait to respond", signature: "Satisfaction", notSelf: "Frustration", tone: "var(--coral)", body: "Generators have a defined Sacral center: a steady, renewable life-force energy. You are built to master work you love. Instead of forcing things, notice what lights you up when life presents it, and respond to that." },
  "manifesting-generator": { name: "Manifesting Generator", share: "about 33%", strategy: "Wait to respond, then inform", signature: "Satisfaction and peace", notSelf: "Frustration and anger", tone: "var(--sun)", body: "Manifesting Generators combine Sacral energy with a motor connected to the Throat. You are fast, multi-passionate and efficient, and you often skip steps. Respond to what excites you and let people know before you move." },
  manifestor: { name: "Manifestor", share: "about 9%", strategy: "Inform before acting", signature: "Peace", notSelf: "Anger", tone: "var(--rose)", body: "Manifestors have a motor connected to the Throat without a defined Sacral. You are an initiator: you start things and set others in motion. Informing people before you act removes resistance." },
  projector: { name: "Projector", share: "about 20%", strategy: "Wait for the invitation", signature: "Success", notSelf: "Bitterness", tone: "var(--violet)", body: "Projectors are guides. You see deeply into others and systems, and you work best in focused bursts rather than constant output. Your insight lands when it is invited and recognised." },
  reflector: { name: "Reflector", share: "about 1%", strategy: "Wait a lunar cycle", signature: "Surprise", notSelf: "Disappointment", tone: "var(--sky)", body: "Reflectors have no defined centers. You sample and reflect the energy around you, like a mirror of your community. Big decisions are best taken slowly, over about a month." },
};

export const HD_AUTHORITY: Record<HdAuthority, { name: string; body: string }> = {
  emotional: { name: "Emotional (Solar Plexus)", body: "There is no truth in the now. Ride your emotional wave and decide once you feel calm and clear, often after sleeping on it." },
  sacral: { name: "Sacral", body: "Trust your gut response in the moment: the 'uh-huh' or 'uh-uh' that comes before thought." },
  splenic: { name: "Splenic", body: "Listen to quiet, instant intuition. It speaks once, softly, in the moment." },
  ego: { name: "Ego (Heart)", body: "Ask what you truly want and what you are willing to commit to. Your willpower knows." },
  "self-projected": { name: "Self-Projected (G)", body: "Talk it out with people you trust and listen to what you say. Your identity knows the direction." },
  mental: { name: "Mental / Environmental", body: "Talk things through in the right environment with people you trust; clarity comes from hearing yourself." },
  lunar: { name: "Lunar", body: "Give big decisions a full lunar cycle (about 29 days) and notice how you feel across it." },
};

export const HD_PROFILE: Record<string, string> = {
  "1/3": "Investigator / Martyr: you research to feel secure and learn by trial and error.",
  "1/4": "Investigator / Opportunist: solid knowledge shared through your network.",
  "2/4": "Hermit / Opportunist: natural talents that others call out; your network brings opportunity.",
  "2/5": "Hermit / Heretic: a gifted recluse others project solutions onto.",
  "3/5": "Martyr / Heretic: you learn by experiment and become a practical problem-solver.",
  "3/6": "Martyr / Role Model: trial and error early, wisdom and example later in life.",
  "4/6": "Opportunist / Role Model: influence through relationships, maturing into a role model.",
  "4/1": "Opportunist / Investigator: a fixed foundation shared through close bonds.",
  "5/1": "Heretic / Investigator: a practical problem-solver backed by research.",
  "5/2": "Heretic / Hermit: called upon to solve problems, with a need for retreat.",
  "6/2": "Role Model / Hermit: three life phases ending as a wise example for others.",
  "6/3": "Role Model / Martyr: experiments early, embodies hard-won wisdom later.",
};

export const HD_CENTER_INFO: Record<HdCenter, { name: string; theme: string }> = {
  head: { name: "Head", theme: "inspiration and mental pressure" },
  ajna: { name: "Ajna", theme: "thinking and processing" },
  throat: { name: "Throat", theme: "communication and manifestation" },
  g: { name: "G (Identity)", theme: "identity, love and direction" },
  heart: { name: "Heart (Ego)", theme: "willpower and self-worth" },
  sacral: { name: "Sacral", theme: "life-force and work energy" },
  "solar-plexus": { name: "Solar Plexus", theme: "emotions and feelings" },
  spleen: { name: "Spleen", theme: "intuition, health and instinct" },
  root: { name: "Root", theme: "drive, pressure and stress" },
};
