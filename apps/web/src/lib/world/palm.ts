/**
 * Guided palmistry: the reader picks what their own hand looks like and gets
 * the traditional reading for each feature. Palmistry (hast rekha shastra) is a
 * traditional art, not a science; it never predicts lifespan or illness.
 */

export interface PalmOption {
  id: string;
  label: string;
  hint: string;
  reading: string;
}

export interface PalmStep {
  id: "shape" | "heart" | "head" | "life" | "fate";
  title: string;
  question: string;
  options: PalmOption[];
}

export const PALM_STEPS: PalmStep[] = [
  {
    id: "shape", title: "Hand shape", question: "Look at your palm and fingers. Which is closest?",
    options: [
      { id: "earth", label: "Square palm, short fingers", hint: "Earth hand", reading: "An Earth hand: practical, reliable and hands-on. You trust what you can see and build things that last." },
      { id: "air", label: "Square palm, long fingers", hint: "Air hand", reading: "An Air hand: curious, communicative and intellectual. You live in ideas and conversation." },
      { id: "fire", label: "Long palm, short fingers", hint: "Fire hand", reading: "A Fire hand: energetic, passionate and spontaneous. You act on instinct and inspire others." },
      { id: "water", label: "Long palm, long fingers", hint: "Water hand", reading: "A Water hand: sensitive, creative and intuitive. You feel deeply and read people well." },
    ],
  },
  {
    id: "heart", title: "Heart line", question: "The top horizontal line, under your fingers. Where does it end?",
    options: [
      { id: "index", label: "Curves up to the index finger", hint: "Ends under Jupiter", reading: "Your heart line reaches the index finger: idealistic and content in love, with high standards for partners." },
      { id: "middle", label: "Ends under the middle finger", hint: "Ends under Saturn", reading: "Your heart line ends under the middle finger: you can be guarded or practical in love and value security." },
      { id: "between", label: "Ends between index and middle", hint: "Balanced", reading: "Your heart line ends between the index and middle fingers: warm, balanced and caring, giving and receiving love evenly." },
      { id: "straight", label: "Short and straight", hint: "Straight line", reading: "A short, straight heart line: you show love through actions more than words and value independence." },
    ],
  },
  {
    id: "head", title: "Head line", question: "The middle horizontal line. How does it run?",
    options: [
      { id: "straight", label: "Long and straight", hint: "Across the palm", reading: "A long, straight head line: logical, focused and clear-thinking, with good concentration." },
      { id: "curved", label: "Curves down towards the wrist", hint: "Sloping", reading: "A sloping head line: imaginative and creative, drawn to the arts and big ideas." },
      { id: "short", label: "Short", hint: "Ends mid-palm", reading: "A short head line: practical and decisive; you prefer action to long deliberation." },
      { id: "forked", label: "Forked at the end", hint: "Writer's fork", reading: "A forked head line, the 'writer's fork': you see several sides of a question and can be both practical and creative." },
    ],
  },
  {
    id: "life", title: "Life line", question: "The curved line around the base of your thumb. How does it look?",
    options: [
      { id: "wide", label: "Wide arc into the palm", hint: "Generous curve", reading: "A wide life line: energetic, enthusiastic and adventurous, with plenty of vitality." },
      { id: "close", label: "Hugs close to the thumb", hint: "Tight curve", reading: "A life line close to the thumb: you may prefer familiar comforts and conserve your energy carefully." },
      { id: "deep", label: "Deep and unbroken", hint: "Strong line", reading: "A deep, clear life line: steady, resilient and grounded. In palmistry the life line shows vitality and lifestyle, not lifespan." },
      { id: "broken", label: "Breaks or branches", hint: "Changes", reading: "A life line with breaks or branches: you may experience major life changes, such as moves or new directions. These mark change, not danger." },
    ],
  },
  {
    id: "fate", title: "Fate line", question: "The vertical line up the middle of the palm. Do you have one?",
    options: [
      { id: "strong", label: "Clear and strong", hint: "Deep vertical line", reading: "A strong fate line: a clear sense of direction and purpose, often with a steady career path." },
      { id: "faint", label: "Faint or broken", hint: "Partial", reading: "A faint or broken fate line: a varied path with career changes, guided by your own choices." },
      { id: "none", label: "No visible line", hint: "Absent", reading: "No clear fate line: you write your own story and are not bound to one path. Many successful people have no fate line." },
    ],
  },
];

export function palmReading(choices: Partial<Record<PalmStep["id"], string>>) {
  return PALM_STEPS.map((s) => ({ step: s, option: s.options.find((o) => o.id === choices[s.id]) ?? null }));
}
