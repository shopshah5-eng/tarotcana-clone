export interface ArcanaCard {
  id: string;
  numeral: string;
  name: string;
  element: string;
  archetype: string;
  upright: string;
  shadow: string;
  question: string;
  sigil:
    | "vesica"
    | "monolith"
    | "crescent"
    | "axis"
    | "lantern"
    | "wheel"
    | "pendulum"
    | "alembic"
    | "spire"
    | "octagram"
    | "eclipse"
    | "helios";
}

export const MAJOR_ARCANA: ArcanaCard[] = [
  {
    id: "fool",
    numeral: "0",
    name: "The Fool",
    element: "AIR · URANUS",
    archetype: "Unconditioned Beginning",
    upright:
      "A threshold opens before certainty arrives. Step into the unmapped margin without dragging last season's armor.",
    shadow:
      "Reckless avoidance of commitments that actually require your weight.",
    question: "Where are you waiting for permission that only you can grant?",
    sigil: "vesica",
  },
  {
    id: "magician",
    numeral: "I",
    name: "The Magician",
    element: "AIR · MERCURY",
    archetype: "Directed Will",
    upright:
      "Every instrument is already on the table. Condense scattered intention into one unmistakable act of craft.",
    shadow:
      "Clever performance masking a reluctance to ship real work.",
    question: "Which single tool on your desk deserves your full attention today?",
    sigil: "monolith",
  },
  {
    id: "priestess",
    numeral: "II",
    name: "The High Priestess",
    element: "WATER · LUNA",
    archetype: "Silent Witness",
    upright:
      "The answer is not in another external opinion. Hold silence long enough for the pattern beneath the noise to surface.",
    shadow:
      "Withholding truth behind mystery when a direct conversation is due.",
    question: "What do you already know that you have not yet spoken aloud?",
    sigil: "crescent",
  },
  {
    id: "emperor",
    numeral: "IV",
    name: "The Emperor",
    element: "FIRE · ARIES",
    archetype: "Sovereign Structure",
    upright:
      "Build the container before scaling the vision. Clear boundaries protect the work that matters most.",
    shadow:
      "Rigid control masquerading as leadership.",
    question: "Which boundary would immediately restore calm to your week?",
    sigil: "axis",
  },
  {
    id: "hermit",
    numeral: "IX",
    name: "The Hermit",
    element: "EARTH · VIRGO",
    archetype: "Inner Lantern",
    upright:
      "Step back from the chorus. Solitude is not withdrawal—it is calibration by your own quiet light.",
    shadow:
      "Isolation used to avoid being seen or challenged.",
    question: "What noise must be muted so your own compass can settle?",
    sigil: "lantern",
  },
  {
    id: "wheel",
    numeral: "X",
    name: "Wheel of Fortune",
    element: "FIRE · JUPITER",
    archetype: "Cyclic Turning",
    upright:
      "A larger cycle is rotating beneath your plans. Meet the turn with agility rather than clinging to yesterday's spoke.",
    shadow:
      "Superstitious passivity—blaming luck instead of reading the season.",
    question: "What recurring pattern is asking to be met differently this time?",
    sigil: "wheel",
  },
  {
    id: "hanged-man",
    numeral: "XII",
    name: "The Hanged Man",
    element: "WATER · NEPTUNE",
    archetype: "Suspended Inversion",
    upright:
      "Pause the forced push. Inverting your vantage point reveals an exit that brute momentum keeps missing.",
    shadow:
      "Stagnant martyrdom—staying suspended after the lesson is complete.",
    question: "What happens if you stop forcing this outcome for forty-eight hours?",
    sigil: "pendulum",
  },
  {
    id: "temperance",
    numeral: "XIV",
    name: "Temperance",
    element: "FIRE · SAGITTARIUS",
    archetype: "Alchemical Blend",
    upright:
      "Two opposing truths are ready to be poured into one vessel. Patience and proportion turn friction into craft.",
    shadow:
      "Lukewarm compromise that dilutes both sides.",
    question: "Which two extremes in your life are ready for measured synthesis?",
    sigil: "alembic",
  },
  {
    id: "tower",
    numeral: "XVI",
    name: "The Tower",
    element: "FIRE · MARS",
    archetype: "Sudden Clarity",
    upright:
      "What falls was already hollow. Let the false scaffolding collapse so light can reach the foundation.",
    shadow:
      "Bracing against an inevitable truth until it breaks louder.",
    question: "Which outdated structure are you still spending energy to prop up?",
    sigil: "spire",
  },
  {
    id: "star",
    numeral: "XVII",
    name: "The Star",
    element: "AIR · AQUARIUS",
    archetype: "Quiet Restoration",
    upright:
      "After upheaval, clear water returns. Trust the slow, unhurried renewal already underway.",
    shadow:
      "Distant idealism disconnected from daily practice.",
    question: "Where has hope quietly returned without fanfare?",
    sigil: "octagram",
  },
  {
    id: "moon",
    numeral: "XVIII",
    name: "The Moon",
    element: "WATER · PISCES",
    archetype: "Liminal Tide",
    upright:
      "Walk carefully through half-light. Dreams, projections, and intuition carry real data—just test them against daylight.",
    shadow:
      "Mistaking anxiety for intuition.",
    question: "Which shadow on the path is a real obstacle, and which is only fog?",
    sigil: "eclipse",
  },
  {
    id: "sun",
    numeral: "XIX",
    name: "The Sun",
    element: "FIRE · SOL",
    archetype: "Unfiltered Vitality",
    upright:
      "Simplicity and warmth cut through complexity. Step into visibility without over-explaining your right to be here.",
    shadow:
      "Performing brightness while ignoring real fatigue.",
    question: "What would this decision look like if it were effortless and clear?",
    sigil: "helios",
  },
];

export interface ReadingTier {
  id: string;
  index: string;
  title: string;
  duration: string;
  price: string;
  format: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
}

export const READING_TIERS: ReadingTier[] = [
  {
    id: "threshold",
    index: "01",
    title: "The Threshold Session",
    duration: "45 MIN",
    price: "$140",
    format: "LIVE VIDEO · RECORDED",
    summary:
      "A focused 5-card architectural spread for a single decision, creative pivot, or relational crossroads.",
    deliverables: [
      "Custom spread calibrated to your question",
      "45-minute live dialogue + audio/video archive",
      "PDF card map with key timestamps",
    ],
  },
  {
    id: "sovereign",
    index: "02",
    title: "The Deep Synthesis",
    duration: "75 MIN",
    price: "$220",
    format: "LIVE VIDEO · PRIVATE DOSSIER",
    summary:
      "A 10-card Celtic & Shadow synthesis examining root patterns, blind spots, and a 90-day strategic horizon.",
    deliverables: [
      "75-minute unhurried consultation",
      "Written 1,200-word post-session dossier",
      "7-day follow-up voice note check-in",
    ],
    featured: true,
  },
  {
    id: "solar-wheel",
    index: "03",
    title: "Twelve-House Year Wheel",
    duration: "90 MIN",
    price: "$340",
    format: "ANNUAL · BY APPLICATION",
    summary:
      "Twelve cards mapped across the coming twelve months—ideal for birthdays, founders, and seasonal transitions.",
    deliverables: [
      "Month-by-month Arcana cadence",
      "High-resolution archival spread print",
      "Quarterly alignment prompts",
    ],
  },
  {
    id: "dossier",
    index: "04",
    title: "Asynchronous Letter",
    duration: "48H TURNAROUND",
    price: "$95",
    format: "WRITTEN + VOICE",
    summary:
      "Prefer reflection without a live call? Receive a photographed 3-card spread with a 15-minute voice synthesis.",
    deliverables: [
      "High-res photograph of your physical draw",
      "15-minute private audio recording",
      "Delivered within 48 hours",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "Is tarot approached here as fortune-telling or pattern counsel?",
    a: "Pattern counsel. We treat the 78 cards as a rigorous symbolic mirror—surfacing unspoken assumptions, emotional blind spots, and viable next moves rather than fatalistic predictions.",
  },
  {
    q: "How should I prepare my question before a live session?",
    a: "Open-ended questions yield the sharpest readings. Instead of 'Will this happen?', frame it as 'What is shaping this situation, and what posture serves me best?'",
  },
  {
    q: "Do I receive a recording and card record afterward?",
    a: "Yes. Every live consultation includes an encrypted video recording and a clean digital record of every card drawn, including reversals and elemental balance.",
  },
  {
    q: "What deck and methodology are used?",
    a: "Sessions are read primarily with restored Marseille and Smith-Waite lineages, integrating Jungian archetypes and elemental dignity.",
  },
];
