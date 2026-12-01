export type ArcanaType = "Major" | "Wands" | "Cups" | "Swords" | "Pentacles";

export interface TarotCard {
  id: string;
  number: string;
  name: string;
  arcana: ArcanaType;
  element: string;
  keywords: string[];
  upright: string;
  reversed: string;
  reflectionPrompt: string;
  motif: "sun" | "moon" | "star" | "botanical" | "chalice" | "sword" | "pentacle" | "wand";
}

const MAJOR_ARCANA: TarotCard[] = [
  {
    id: "major-0",
    number: "0",
    name: "The Fool",
    arcana: "Major",
    element: "Air",
    keywords: ["Beginnings", "Trust", "Openness"],
    upright: "A quiet invitation to step forward before every detail is mapped. Curiosity outweighs certainty today.",
    reversed: "Hesitation or holding back out of fear of looking unpolished. Ask what small step feels safe enough to take.",
    reflectionPrompt: "Where in your life are you being asked to begin with beginner's eyes?",
    motif: "sun",
  },
  {
    id: "major-1",
    number: "I",
    name: "The Magician",
    arcana: "Major",
    element: "Air",
    keywords: ["Agency", "Focus", "Craft"],
    upright: "You already hold the tools required for this moment. Intention paired with deliberate action brings clarity.",
    reversed: "Scattered energy or doubting your own readiness. Gather your attention back to one tangible craft.",
    reflectionPrompt: "Which quiet capability have you been overlooking?",
    motif: "wand",
  },
  {
    id: "major-2",
    number: "II",
    name: "The High Priestess",
    arcana: "Major",
    element: "Water",
    keywords: ["Stillness", "Intuition", "Inner Knowing"],
    upright: "The answer is not in louder external advice—it lives in the quiet pause between your thoughts.",
    reversed: "Ignoring subtle inner signals in favor of urgency. Step away from noise before deciding.",
    reflectionPrompt: "What do you already know in silence that you haven't spoken aloud?",
    motif: "moon",
  },
  {
    id: "major-3",
    number: "III",
    name: "The Empress",
    arcana: "Major",
    element: "Earth",
    keywords: ["Nurturing", "Abundance", "Sensory Care"],
    upright: "Growth happens through tending, not forcing. Allow beauty, rest, and patience to feed what you are building.",
    reversed: "Creative fatigue or tending to everyone else first. Return to physical comfort and unhurried rhythms.",
    reflectionPrompt: "What part of your life is asking for gentle nourishment rather than effort?",
    motif: "botanical",
  },
  {
    id: "major-4",
    number: "IV",
    name: "The Emperor",
    arcana: "Major",
    element: "Fire",
    keywords: ["Structure", "Boundaries", "Steadiness"],
    upright: "Clear boundaries create emotional safety. Stand firmly in what you value and organize your space.",
    reversed: "Rigidity or over-controlling an outcome. Notice where structure has turned into tension.",
    reflectionPrompt: "Where would a clear, kind boundary bring immediate relief?",
    motif: "sun",
  },
  {
    id: "major-5",
    number: "V",
    name: "The Hierophant",
    arcana: "Major",
    element: "Earth",
    keywords: ["Tradition", "Mentorship", "Values"],
    upright: "Wisdom passed down through ritual, study, or trusted counsel. Honor the practices that ground you.",
    reversed: "Outgrowing an inherited rule that no longer fits your lived truth. Question gently and choose intentionally.",
    reflectionPrompt: "Which personal ritual genuinely restores your sense of meaning?",
    motif: "botanical",
  },
  {
    id: "major-6",
    number: "VI",
    name: "The Lovers",
    arcana: "Major",
    element: "Air",
    keywords: ["Alignment", "Choice", "Devotion"],
    upright: "A moment of heartfelt alignment—choosing what resonates with your deepest values rather than convenience.",
    reversed: "Inner division or avoiding an honest choice. Reconnect with what feels whole.",
    reflectionPrompt: "What choice would feel most honest to who you are becoming?",
    motif: "chalice",
  },
  {
    id: "major-7",
    number: "VII",
    name: "The Chariot",
    arcana: "Major",
    element: "Water",
    keywords: ["Momentum", "Direction", "Composure"],
    upright: "Steady forward motion comes from holding opposing feelings in balance while keeping your eyes on the horizon.",
    reversed: "Spinning your wheels or forcing speed without direction. Pause to recalibrate your compass.",
    reflectionPrompt: "What opposing desires are you learning to steer together?",
    motif: "sun",
  },
  {
    id: "major-8",
    number: "VIII",
    name: "Strength",
    arcana: "Major",
    element: "Fire",
    keywords: ["Compassion", "Quiet Courage", "Patience"],
    upright: "True strength is soft-spoken and steady. Meet vulnerability—your own or another's—with warmth.",
    reversed: "Self-doubt or emotional exhaustion. Tend to your own tenderness before asking more of yourself.",
    reflectionPrompt: "How might gentleness accomplish what force could not?",
    motif: "botanical",
  },
  {
    id: "major-9",
    number: "IX",
    name: "The Hermit",
    arcana: "Major",
    element: "Earth",
    keywords: ["Solitude", "Discernment", "Lantern"],
    upright: "Intentional solitude illuminates what crowds obscure. Carry your own small light one step at a time.",
    reversed: "Isolation that feels heavy rather than restorative. Reach toward one trusted conversation.",
    reflectionPrompt: "What becomes clear only when you spend an hour completely uninterrupted?",
    motif: "star",
  },
  {
    id: "major-10",
    number: "X",
    name: "Wheel of Fortune",
    arcana: "Major",
    element: "Fire",
    keywords: ["Cycles", "Timing", "Turning Point"],
    upright: "Seasons turn naturally. Recognize the pattern completing itself and stay centered at the hub of the wheel.",
    reversed: "Resisting a natural shift in circumstance. Release what is already closing.",
    reflectionPrompt: "What cycle in your life is quietly turning toward a new chapter?",
    motif: "sun",
  },
  {
    id: "major-11",
    number: "XI",
    name: "Justice",
    arcana: "Major",
    element: "Air",
    keywords: ["Clarity", "Fairness", "Truth"],
    upright: "Clear-eyed honesty restores equilibrium. Weigh the facts with compassion and let truth guide your next move.",
    reversed: "Self-judgment or avoiding an uncomfortable truth. Look at the situation without harshness.",
    reflectionPrompt: "Where are you ready to be completely honest with yourself?",
    motif: "sword",
  },
  {
    id: "major-12",
    number: "XII",
    name: "The Hanged Man",
    arcana: "Major",
    element: "Water",
    keywords: ["Perspective", "Pause", "Surrender"],
    upright: "A purposeful pause changes how everything looks. Stop pushing and let a fresh perspective arrive.",
    reversed: "Feeling stuck in limbo without reflection. Decide whether you are waiting wisely or stalling.",
    reflectionPrompt: "What changes if you view this situation from the opposite angle?",
    motif: "moon",
  },
  {
    id: "major-13",
    number: "XIII",
    name: "Death",
    arcana: "Major",
    element: "Water",
    keywords: ["Transition", "Release", "Renewal"],
    upright: "An honest ending clears space for what is next. Honor what has served its season and let it rest.",
    reversed: "Clinging to a chapter that has already finished. Gentle release brings breathing room.",
    reflectionPrompt: "What are you ready to thank and lay down?",
    motif: "botanical",
  },
  {
    id: "major-14",
    number: "XIV",
    name: "Temperance",
    arcana: "Major",
    element: "Fire",
    keywords: ["Harmony", "Alchemy", "Moderation"],
    upright: "Patience blends contrasting elements into something whole. Move at a measured, sustainable pace.",
    reversed: "Swinging between extremes. Return to simple, grounding daily rhythms.",
    reflectionPrompt: "Where in your week can you trade urgency for steadiness?",
    motif: "chalice",
  },
  {
    id: "major-15",
    number: "XV",
    name: "The Devil",
    arcana: "Major",
    element: "Earth",
    keywords: ["Attachment", "Shadow", "Awareness"],
    upright: "Notice the unspoken habits or fears that keep you tethered. Awareness loosens the knot immediately.",
    reversed: "Breaking free from an old pattern or obligation that never truly belonged to you.",
    reflectionPrompt: "Which habit feels comforting in the moment yet leaves you smaller?",
    motif: "moon",
  },
  {
    id: "major-16",
    number: "XVI",
    name: "The Tower",
    arcana: "Major",
    element: "Fire",
    keywords: ["Revelation", "Clearing", "Awakening"],
    upright: "A sudden realization strips away what was built on shaky ground, leaving only what is real.",
    reversed: "Delaying an inevitable change. Dismantle gently before pressure builds.",
    reflectionPrompt: "What truth have you been keeping behind polite walls?",
    motif: "star",
  },
  {
    id: "major-17",
    number: "XVII",
    name: "The Star",
    arcana: "Major",
    element: "Air",
    keywords: ["Hope", "Renewal", "Serenity"],
    upright: "After upheaval comes quiet, breathable clarity. Trust that you are guided toward calmer waters.",
    reversed: "Discouragement or forgetting how far you have come. Look up for one small sign of grace.",
    reflectionPrompt: "What gives you quiet hope even when nothing is guaranteed?",
    motif: "star",
  },
  {
    id: "major-18",
    number: "XVIII",
    name: "The Moon",
    arcana: "Major",
    element: "Water",
    keywords: ["Dreams", "Mystery", "Subconscious"],
    upright: "Not everything is meant to be solved in daylight. Walk gently through uncertainty and listen to dreams.",
    reversed: "Fog lifting; unspoken fears becoming easier to name and release.",
    reflectionPrompt: "What feeling is asking to be witnessed rather than analyzed?",
    motif: "moon",
  },
  {
    id: "major-19",
    number: "XIX",
    name: "The Sun",
    arcana: "Major",
    element: "Fire",
    keywords: ["Warmth", "Joy", "Vitality"],
    upright: "Uncomplicated warmth and visibility. Let yourself enjoy what is working without bracing for shadow.",
    reversed: "Muted joy or overlooking small daily brightness. Step outside into literal warmth.",
    reflectionPrompt: "What brings you effortless, unguarded delight?",
    motif: "sun",
  },
  {
    id: "major-20",
    number: "XX",
    name: "Judgement",
    arcana: "Major",
    element: "Fire",
    keywords: ["Awakening", "Forgiveness", "Calling"],
    upright: "An inner call to rise into a fuller version of your story, with compassion for your past self.",
    reversed: "Lingering self-criticism that keeps you from answering what is calling you forward.",
    reflectionPrompt: "What would change if you forgave yourself for not knowing sooner?",
    motif: "star",
  },
  {
    id: "major-21",
    number: "XXI",
    name: "The World",
    arcana: "Major",
    element: "Earth",
    keywords: ["Completion", "Wholeness", "Integration"],
    upright: "A meaningful chapter reaches wholeness. Pause to honor the distance you have traveled before the next spiral.",
    reversed: "Loose ends asking for closure before you can fully step into what is next.",
    reflectionPrompt: "What accomplishment or growth have you not yet paused to celebrate?",
    motif: "botanical",
  },
];

const SUIT_CONFIG: {
  suit: Exclude<ArcanaType, "Major">;
  element: string;
  motif: TarotCard["motif"];
  theme: string;
}[] = [
  { suit: "Wands", element: "Fire", motif: "wand", theme: "creative spark, courage, and momentum" },
  { suit: "Cups", element: "Water", motif: "chalice", theme: "emotion, intimacy, and intuition" },
  { suit: "Swords", element: "Air", motif: "sword", theme: "clarity, truth, and discernment" },
  { suit: "Pentacles", element: "Earth", motif: "pentacle", theme: "craft, groundedness, and abundance" },
];

const RANKS: {
  num: string;
  label: string;
  keyword: string;
  upright: string;
  reversed: string;
  prompt: string;
}[] = [
  {
    num: "Ace",
    label: "Ace",
    keyword: "Seed",
    upright: "A pure, unhurried beginning in the realm of",
    reversed: "A quiet idea waiting for clearer soil before taking root in",
    prompt: "What small seed is ready for your attention in",
  },
  {
    num: "II",
    label: "Two",
    keyword: "Balance",
    upright: "Weighing two possibilities with poised curiosity around",
    reversed: "Indecision or postponing a gentle choice regarding",
    prompt: "Where are you seeking equilibrium in",
  },
  {
    num: "III",
    label: "Three",
    keyword: "Expansion",
    upright: "Early growth and shared collaboration unfolding through",
    reversed: "Revisiting plans so your foundation stays true to",
    prompt: "Who or what is helping your efforts grow in",
  },
  {
    num: "IV",
    label: "Four",
    keyword: "Sanctuary",
    upright: "Rest, stability, and protective boundaries around",
    reversed: "Restlessness signaling it is time to refresh your relationship with",
    prompt: "What brings you a sense of quiet safety in",
  },
  {
    num: "V",
    label: "Five",
    keyword: "Friction",
    upright: "Growing pains that refine what truly matters in",
    reversed: "Moving past comparison or tension toward peace in",
    prompt: "What is friction teaching you about your priorities in",
  },
  {
    num: "VI",
    label: "Six",
    keyword: "Harmony",
    upright: "Generous reciprocity, recognition, and smoother passage in",
    reversed: "Checking that giving and receiving remain balanced in",
    prompt: "Where have you recently felt supported in",
  },
  {
    num: "VII",
    label: "Seven",
    keyword: "Discernment",
    upright: "Standing thoughtfully by your convictions amidst",
    reversed: "Letting go of unnecessary defense around",
    prompt: "What is worth protecting with patience in",
  },
  {
    num: "VIII",
    label: "Eight",
    keyword: "Devotion",
    upright: "Steady, rhythmic dedication and quiet mastery in",
    reversed: "Releasing perfectionism so you can reconnect with",
    prompt: "What daily practice is quietly shaping your",
  },
  {
    num: "IX",
    label: "Nine",
    keyword: "Resilience",
    upright: "Hard-won poise and quiet self-sufficiency within",
    reversed: "Allowing yourself to soften your guard around",
    prompt: "How has past experience strengthened your",
  },
  {
    num: "X",
    label: "Ten",
    keyword: "Culmination",
    upright: "A full cycle maturing into lasting legacy and",
    reversed: "Setting down burdens that were never yours to carry in",
    prompt: "What are you ready to bring to graceful completion in",
  },
  {
    num: "Page",
    label: "Page",
    keyword: "Curiosity",
    upright: "Fresh, attentive wonder and a willingness to learn about",
    reversed: "Hesitating to share an early draft or tender truth in",
    prompt: "What message is arriving with gentle curiosity in",
  },
  {
    num: "Knight",
    label: "Knight",
    keyword: "Pursuit",
    upright: "Committed, purposeful movement guided by",
    reversed: "Slowing down to ensure your pace matches your values in",
    prompt: "Where is your energy moving most decisively in",
  },
  {
    num: "Queen",
    label: "Queen",
    keyword: "Embodied Wisdom",
    upright: "Warm, receptive mastery and deep self-trust in",
    reversed: "Returning your care inward before tending to others' needs in",
    prompt: "How does your quietest intuition speak about",
  },
  {
    num: "King",
    label: "King",
    keyword: "Stewardship",
    upright: "Composed leadership, maturity, and clear-sighted care for",
    reversed: "Softening rigid expectations into wiser stewardship of",
    prompt: "Where are you called to steady, generous leadership in",
  },
];

const MINOR_ARCANA: TarotCard[] = SUIT_CONFIG.flatMap(({ suit, element, motif, theme }) =>
  RANKS.map((rank, index) => ({
    id: `${suit.toLowerCase()}-${index + 1}`,
    number: rank.num,
    name: `${rank.label} of ${suit}`,
    arcana: suit,
    element,
    keywords: [rank.keyword, suit, element],
    upright: `${rank.upright} ${theme}.`,
    reversed: `${rank.reversed} ${theme}.`,
    reflectionPrompt: `${rank.prompt} ${theme}?`,
    motif,
  }))
);

export const FULL_TAROT_DECK: TarotCard[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];

export const SIGNATURE_DECK_IDS = [
  "major-0",
  "major-1",
  "major-2",
  "major-3",
  "major-6",
  "major-17",
  "major-18",
  "major-19",
  "major-21",
];

export const SIGNATURE_DECK_CARDS: TarotCard[] = SIGNATURE_DECK_IDS.map(
  (id) => FULL_TAROT_DECK.find((c) => c.id === id)!
);

export interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
  position: "Past" | "Present" | "Future";
}

export function synthesizeThreeCardReading(drawn: DrawnCard[]): string {
  if (drawn.length !== 3) return "";
  const [past, present, future] = drawn;
  const majorCount = drawn.filter((d) => d.card.arcana === "Major").length;
  const elements = Array.from(new Set(drawn.map((d) => d.card.element)));

  const arcanaNote =
    majorCount >= 2
      ? "With multiple Major Arcana appearing together, this spread points to a meaningful turning point rather than passing daily noise."
      : "The presence of Minor Arcana grounds this reflection in everyday choices, pacing, and tangible care.";

  const elementNote =
    elements.length === 1
      ? `Every card shares the element of ${elements[0]}, amplifying a single cohesive theme across your timeline.`
      : `Your spread weaves ${elements.join(" and ")} together—bridging what shaped you (${past.card.name}) with what asks for presence now (${present.card.name}), and opening toward ${future.card.name}.`;

  return `${arcanaNote} ${elementNote}`;
}
