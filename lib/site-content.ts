export const READER_PROFILE = {
  name: "Clara Vale",
  studio: "Clara Vale — Tarot & Reflection",
  tagline: "Editorial Tarot · Reflective Counsel",
  location: "Online Sessions Worldwide",
  email: "hello@claravale-tarot.example",
  instagramHandle: "@claravale.tarot",
  instagramUrl: "https://instagram.com",
};

export const JOURNEY_CHAPTERS = [
  {
    number: "01",
    title: "The Beginning",
    subtitle: "A quiet inheritance",
    body: "My first deck arrived in a linen-wrapped box—less a tool for prediction than an invitation to slow down and notice what I had been rushing past.",
    image: "/images/ritual-still-life.jpg",
    caption: "Early mornings with a linen journal and a single morning pull.",
  },
  {
    number: "02",
    title: "The Curiosity",
    subtitle: "Learning the language of symbol",
    body: "Years of studying Jungian archetypes, botanical folklore, and classical Rider-Waite iconography taught me that every card is a mirror, never a verdict.",
    image: "/images/deck-spread.jpg",
    caption: "Studying how light, posture, and element shift a card's meaning.",
  },
  {
    number: "03",
    title: "The Connection",
    subtitle: "Crafting a calmer ritual",
    body: "I moved away from hurried predictions toward unhurried, conversational sessions—creating a space where questions can breathe without urgency.",
    image: "/images/about-portrait.jpg",
    caption: "Preparing the table before an afternoon consultation.",
  },
  {
    number: "04",
    title: "The Purpose",
    subtitle: "Reading for clarity",
    body: "Today, I sit with clients across time zones to untangle crossroads, honor transitions, and help them hear their own intuition more clearly.",
    image: "/images/journal-hero.jpg",
    caption: "Every session concludes with written notes to revisit later.",
  },
];

export const PHILOSOPHY_PRINCIPLES = [
  {
    number: "01",
    title: "Intuition",
    description: "Listening to what is already within, beneath the noise of external expectations.",
  },
  {
    number: "02",
    title: "Reflection",
    description: "Understanding thoughts, patterns, and emotions with unhurried honesty.",
  },
  {
    number: "03",
    title: "Possibility",
    description: "Exploring different perspectives so your next step feels chosen, not forced.",
  },
];

export interface ReadingService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  suitableFor: string;
  duration: string;
  price: string;
}

export const READING_SERVICES: ReadingService[] = [
  {
    id: "quick",
    number: "01",
    title: "The Quick Reading",
    subtitle: "A moment of clarity",
    description:
      "A focused three-card spread and written voice reflection centered on one specific question or immediate crossroads.",
    suitableFor: "Ideal for a single decision, weekly check-in, or gentle perspective shift.",
    duration: "25 min (Placeholder)",
    price: "$65 (Placeholder)",
  },
  {
    id: "deep",
    number: "02",
    title: "The Deep Reading",
    subtitle: "Explore your bigger picture",
    description:
      "An extended multi-spread exploration examining underlying patterns, emotional currents, and emerging possibilities over the season ahead.",
    suitableFor: "Ideal for career transitions, relationship dynamics, or creative inflection points.",
    duration: "50 min (Placeholder)",
    price: "$120 (Placeholder)",
  },
  {
    id: "personal",
    number: "03",
    title: "The Personal Session",
    subtitle: "A conversation with intention",
    description:
      "An unhurried one-to-one live video consultation with interactive card pulls, dialogue, and a bespoke written summary afterward.",
    suitableFor: "Ideal when you want real-time conversation, nuance, and space to ask follow-up questions.",
    duration: "75 min (Placeholder)",
    price: "$175 (Placeholder)",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Choose your reading",
    description: "Select the format that matches the depth and pace of your question.",
    image: "/images/deck-spread.jpg",
  },
  {
    number: "02",
    title: "Select your preferred time",
    description: "Pick an open window that lets you arrive unhurried and uninterrupted.",
    image: "/images/ritual-still-life.jpg",
  },
  {
    number: "03",
    title: "Connect for your session",
    description: "Meet in a quiet, private space—live on video or via recorded reflection.",
    image: "/images/about-portrait.jpg",
  },
  {
    number: "04",
    title: "Receive your interpretation",
    description: "Leave with grounded clarity and written notes to revisit as your story unfolds.",
    image: "/images/journal-hero.jpg",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    category: "Rituals",
    title: "Morning Table Preparation",
    caption: "Warm ivory linen, dried sage, and a quiet fifteen minutes before opening the day.",
    image: "/images/ritual-still-life.jpg",
    aspect: "aspect-[4/3]",
  },
  {
    id: "g2",
    category: "The Deck",
    title: "Champagne Foil Major Arcana",
    caption: "Fanned study of The Sun, The Moon, and The High Priestess in morning light.",
    image: "/images/deck-spread.jpg",
    aspect: "aspect-[16/10]",
  },
  {
    id: "g3",
    category: "Portraits",
    title: "In the Studio",
    caption: "Natural window light during an afternoon reading preparation.",
    image: "/images/hero-portrait.jpg",
    aspect: "aspect-[3/4]",
  },
  {
    id: "g4",
    category: "Journals",
    title: "Reflective Notes & Tea",
    caption: "Every personal session is accompanied by handwritten spread notes.",
    image: "/images/journal-hero.jpg",
    aspect: "aspect-[16/10]",
  },
  {
    id: "g5",
    category: "Portraits",
    title: "Quiet Study",
    caption: "Recording symbolic patterns and seasonal spreads in the studio journal.",
    image: "/images/about-portrait.jpg",
    aspect: "aspect-[4/5]",
  },
  {
    id: "g6",
    category: "The Deck",
    title: "Celestial Card Back",
    caption: "Letterpress-inspired sun and crescent moon motif on warm parchment stock.",
    image: "/images/tarot-card-back.jpg",
    aspect: "aspect-[2/3]",
  },
];

export const SESSION_EXPECTATIONS = [
  {
    title: "A calm, non-fatalistic dialogue",
    detail:
      "Tarot is approached as a reflective mirror—never fear-based fortune-telling or rigid predictions.",
  },
  {
    title: "Clear distinction of scope",
    detail:
      "Sessions offer spiritual and reflective perspective, never medical, legal, or financial advice.",
  },
  {
    title: "Thoughtful written keepsake",
    detail:
      "You receive a concise summary of the cards drawn and key themes so nothing feels rushed.",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    label: "Daily Pull",
    title: "Why The High Priestess asks for a pause before action",
    image: "/images/tarot-card-back.jpg",
    type: "image" as const,
  },
  {
    id: "ig-2",
    label: "Behind the Ritual",
    title: "Setting the morning table in warm ivory & dried sage",
    image: "/images/ritual-still-life.jpg",
    type: "video" as const,
  },
  {
    id: "ig-3",
    label: "Deck Study",
    title: "Comparing upright & reversed symbolism across the Major Arcana",
    image: "/images/deck-spread.jpg",
    type: "image" as const,
  },
  {
    id: "ig-4",
    label: "Studio Notes",
    title: "Three journal prompts for the turn of the season",
    image: "/images/journal-hero.jpg",
    type: "video" as const,
  },
];

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  content: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "understanding-the-major-arcana",
    title: "Understanding the Major Arcana as a Quiet Mirror",
    category: "Symbolism",
    date: "November 2026",
    readTime: "5 min read",
    excerpt:
      "Why the twenty-two Major Arcana cards map universal human seasons—from beginner's trust to quiet integration.",
    image: "/images/deck-spread.jpg",
    content: [
      "When we sit with the Major Arcana, we are not looking at twenty-two isolated predictions. We are looking at a sequence of human thresholds—moments when life asks us to pause, shed an old certainty, or step into unfamiliar light.",
      "From The Fool's unguarded first step to The World's sense of wholeness, each archetype names an emotional weather pattern we all pass through. Recognizing which archetype is visiting your week brings immediate relief: you are not lost; you are simply in a recognizable chapter.",
      "In personal sessions, I invite clients to notice what in the artwork catches their eye first—a posture, a horizon, a botanical detail—before we ever name the traditional meaning.",
    ],
  },
  {
    slug: "what-is-a-three-card-tarot-spread",
    title: "What Is a Three-Card Tarot Spread?",
    category: "Practice",
    date: "October 2026",
    readTime: "4 min read",
    excerpt:
      "How Past, Present, and Future positions create a narrative arc rather than a static snapshot.",
    image: "/images/ritual-still-life.jpg",
    content: [
      "A three-card spread is deceptively simple. By placing three cards side by side—Past, Present, and Future—you move from a single isolated symbol to a living sentence.",
      "The Past card honors what shaped your current posture. The Present card names what is asking for your attention right now. And the Future card does not lock in a fixed fate; it shows the natural direction your current energy is leaning toward.",
      "When read together, the spaces between the cards often matter just as much as the cards themselves.",
    ],
  },
  {
    slug: "the-symbolism-of-the-high-priestess",
    title: "The Symbolism of The High Priestess",
    category: "Archetypes",
    date: "October 2026",
    readTime: "6 min read",
    excerpt:
      "Seated between stillness and mystery, she reminds us that clarity rarely arrives through force.",
    image: "/images/tarot-card-back.jpg",
    content: [
      "Few cards embody quiet authority like The High Priestess. She neither rushes forward nor demands an audience; she sits at the threshold of what is known and what is still unfolding.",
      "In a culture that rewards instant answers, her appearance in a reading is often a gentle permission slip to wait, observe, and trust the subtle knowing you already carry.",
    ],
  },
  {
    slug: "how-to-prepare-for-a-tarot-session",
    title: "How to Prepare for a Tarot Reading",
    category: "Ritual",
    date: "September 2026",
    readTime: "4 min read",
    excerpt:
      "Open-ended questions, a quiet cup of tea, and arriving without needing to perform.",
    image: "/images/journal-hero.jpg",
    content: [
      "You do not need a dramatic crisis or a perfectly worded question to sit for a reading. Often, the most helpful readings begin with a simple curiosity: 'What am I not seeing clearly right now?'",
      "Before we begin, find a quiet corner where you won't be interrupted, bring a notebook if you like, and allow yourself to arrive exactly as you are.",
    ],
  },
];
