export interface ReadingService {
  slug: string;
  title: string;
  duration: string;
  price: string;
  priceNumber: number;
  image: string;
  shortTag: string;
  summary: string;
  description: string;
  cancellationPolicy: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EthicsItem {
  title: string;
  body: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  updated: string;
  category: "Tarot Insights" | "Card Meanings" | "Announcements";
  image: string;
  excerpt: string;
  paragraphs: string[];
  bullets?: string[];
  closingParagraphs: string[];
  signature: {
    greeting: string;
    name: string;
    role: string;
  };
}

export const SITE_INFO = {
  brandName: "Tarotcana",
  legalName: "Tarotcana LLC",
  readerName: "Lydia Laboy",
  email: "Lydia@tarotcana.com",
  phone: "(312) 900-2478",
  phoneHref: "tel:+13129002478",
  emailHref: "mailto:Lydia@tarotcana.com",
  social: {
    facebook: "https://www.facebook.com/share/1GpLJBtpYF/",
    instagram: "https://www.instagram.com/tarotcana",
    tiktok: "https://www.tiktok.com/@tarotcana?_r=1&_t=ZP-9AwmimD78E2",
    youtube: "https://youtube.com/@tarotcana?si=DaITOGKqQootQ4rL",
  },
  disclaimer:
    "Services provided by Tarotcana LLC are for spiritual growth, guidance, and entertainment purposes only.",
  copyright: "© 2026 Tarotcana LLC · Powered by Gozoek.com",
};

export const SERVICES: ReadingService[] = [
  {
    slug: "30-minute-intuitive-tarot-reading-via-zoom",
    title: "30-Minute Intuitive Tarot Reading via Zoom",
    duration: "30 min",
    price: "$88",
    priceNumber: 88,
    image: "/images/service-30min.webp",
    shortTag: "ZOOM READING",
    summary: "30 Minutes",
    description:
      "Book a 30-minute reading for some personal clarity and direction. Whether you’re thinking about love, pondering your career, or dealing with other life challenges, she focuses on your unique needs. Lydia is a Certified Trusted Tarot Advisor and Professional Tarot Reader. Get that deep insight on something specific that empowers you.",
    cancellationPolicy:
      "Rescheduling requires 24 hours’ notice, and there are no refunds. Services provided by Tarotcana LLC are for spiritual growth, guidance, and entertainment purposes only.",
  },
  {
    slug: "15-minute-intuitive-tarot-reading-via-zoom",
    title: "15-Minute Intuitive Tarot Reading via Zoom",
    duration: "15 min",
    price: "$44",
    priceNumber: 44,
    image: "/images/service-15min.webp",
    shortTag: "ZOOM READING",
    summary: "15 Minutes",
    description:
      "For those looking for fast and direct advice, I offer a 15-minute Zoom-based tarot reading. This format is perfect if you want to concentrate on one problem at a time. After speaking to me, a professional, you’ll feel much clearer and have a better idea of which path to take next.",
    cancellationPolicy:
      "Rescheduling requires 24 hours’ notice, and there are no refunds. Services provided by Tarotcana LLC are for spiritual growth, guidance, and entertainment purposes only.",
  },
  {
    slug: "intuitive-tarot-reading-via-email",
    title: "Intuitive Tarot Reading via Email",
    duration: "1 hr",
    price: "$60",
    priceNumber: 60,
    image: "/images/service-email.webp",
    shortTag: "EMAIL READING",
    summary: "By Email",
    description:
      "Receive personalized guidance with an online intuitive tarot reading delivered straight to your inbox. Share your questions or concerns, and I will provide a detailed and intuitive reading you can revisit anytime. Experience the warmth and wisdom of Tarotcana from wherever you are.",
    cancellationPolicy:
      "Rescheduling requires 24 hours’ notice, and there are no refunds. Services provided by Tarotcana LLC are for spiritual growth, guidance, and entertainment purposes only.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I have seen a few tarot readers over the years, but Lydia is different. She doesn’t exaggerate or promise false hope. She tells you what the cards show with grace and honesty. I have done three readings with her now, and every single one has been accurate. She is my go-to for spiritual guidance.",
    author: "DEVINA TAN",
    location: "New York, NY",
  },
  {
    quote:
      "I went to Lydia feeling trapped in my relationship. I wasn’t sure whether to stay or leave. While her reading didn’t solve my dilemma, it made me face things I’d ignored. She is kind and patient, plus she was spot-on. Thanks to Lydia, I feel peace now. Thanks, Lydia!",
    author: "SARAH M",
    location: "Austin, TX",
  },
  {
    quote:
      "Wow. Just wow. Lydia is the real deal. I booked a 15-minute Zoom reading on a whim and ended up booking a full hour the next week. She picked up on things about my career that I never told her. If you want an honest, no-fluff tarot reading, go to Tarotcana.",
    author: "JENNIFER",
    location: "Chicago, IL",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What’s the difference between 15 and 30 minutes?",
    answer:
      "The 15-minute reading is perfect if you want to concentrate on one problem at a time and leave with a clearer idea of which path to take next. The 30-minute reading gives you room for deeper insight on something specific, whether that’s love, career or other life challenges.",
  },
  {
    question: "How do Zoom sessions work?",
    answer:
      "Choose a time in the booking calendar and pay online to confirm. Your confirmation email includes your session details. At your scheduled time, join from a quiet space where you can talk freely.",
  },
  {
    question: "What can’t a reading cover?",
    answer:
      "Tarot offers guidance and insight. It is not a substitute for medical, legal or financial advice, and readings don’t include diagnoses. A reading isn’t about predicting your future. It’s about empowering you to shape it.",
  },
];

export const ALL_FAQS: FaqItem[] = [
  ...HOME_FAQS,
  {
    question: "How should I prepare for my reading?",
    answer:
      "Find a calm, quiet space and have a question or area of focus in mind, such as a relationship, your career or a personal challenge. Some people like to keep a notebook nearby.",
  },
  {
    question: "How does an email reading work?",
    answer:
      "When you book, share your questions or concerns in the booking form. Your detailed, intuitive reading is delivered straight to your inbox so you can revisit it anytime.",
  },
  {
    question: "Can I cancel or reschedule?",
    answer: "Rescheduling requires 24 hours’ notice, and there are no refunds.",
  },
  {
    question: "Will I get predictions?",
    answer:
      "No. Readings are guidance-focused rather than fortune-telling. They offer clarity and perspective so you can make your own choices with confidence.",
  },
];

export const ETHICS_PRINCIPLES: EthicsItem[] = [
  {
    title: "CONFIDENTIALITY",
    body: "I will maintain strict confidentiality regarding all information shared during tarot readings. Client privacy is paramount, and I will not disclose any details of readings without explicit consent.",
  },
  {
    title: "INTEGRITY",
    body: "I will conduct tarot readings with honesty, integrity, and authenticity. I commit to providing truthful and accurate interpretations of the cards, avoiding embellishment or manipulation.",
  },
  {
    title: "EMPOWERMENT",
    body: "I will empower clients to make their own decisions and take control of their lives. I will offer guidance and insight from the cards without imposing my personal beliefs or influencing their choices.",
  },
  {
    title: "NON-JUDGMENT",
    body: "I will approach each reading with an open mind and without judgment. I will treat all clients with compassion, empathy, and respect, regardless of their beliefs, background, or lifestyle.",
  },
  {
    title: "PROFESSIONALISM",
    body: "I will maintain professional conduct in all interactions with clients. This includes respecting their time, honoring appointments, and communicating clearly and courteously.",
  },
  {
    title: "BOUNDARIES",
    body: "I will maintain appropriate boundaries with clients and avoid engaging in personal relationships or conflicts of interest. I will not offer medical, legal, or financial advice beyond the scope of tarot readings.",
  },
  {
    title: "FEEDBACK AND IMPROVEMENT",
    body: "I welcome feedback from clients and will use it constructively to improve my services. I will strive to continuously enhance my skills, deepen my understanding of tarot, and provide a better experience for my clients.",
  },
  {
    title: "COMPLIANCE WITH LAWS AND REGULATIONS",
    body: "I will adhere to all relevant laws, regulations, and professional standards governing the practice of tarot readings in my jurisdiction. I will stay informed about legal requirements regarding business registration, taxation, advertising, and client rights.",
  },
];

export const PLEASE_NOTE_ITEMS: string[] = [
  "Services provided by Tarotcana LLC are for spiritual growth, guidance, and entertainment purposes only.",
  "Readings are not a substitute for medical, legal, or financial advice and do not include diagnoses.",
  "Clients must be 18 years of age or older to book a session.",
  "All sessions are conducted in a respectful, compassionate, and judgment-free environment.",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "welcome-to-tarotcana",
    title:
      "Welcome to Tarotcana: A Journey of Clarity, Connection and Self-Discovery",
    author: "Lydia Laboy",
    date: "Nov 12",
    readTime: "2 min read",
    updated: "Updated: 5 days ago",
    category: "Announcements",
    image: "/images/blog-flatlay.webp",
    excerpt:
      "Life doesn't always come with clear answers. Sometimes we find ourselves at a crossroads, questioning our decisions, relationships, careers, or even our purpose.",
    paragraphs: [
      "Life doesn't always come with clear answers. Sometimes we find ourselves at a crossroads, questioning our decisions, relationships, careers, or even our purpose. I've been there, too.",
      "That's part of the reason I created Tarotcana.",
      "As a mother of four, grandmother of six, and someone who has spent many years in corporate America, I understand how easy it is to become consumed by responsibilities and lose touch with ourselves. Throughout my own journey, tarot became a sanctuary for me. It became a source of clarity, comfort, personal growth, and spiritual connection. As a Biddy Tarot Certified Reader, I wanted to create a space where others could experience that same sense of connection.",
      "Tarot Is More Than Predicting the Future",
      "One of the biggest misconceptions about tarot is that it's simply about fortune-telling. For me, it's so much more than that. Tarot is a powerful tool for self-reflection, understanding patterns, exploring possibilities, and reconnecting with your intuition. It can help you look at situations from a different perspective, especially when your emotions make it difficult to see things clearly. I believe the cards offer guidance, but you always have the power to decide what comes next. Your future is not set in stone, and no tarot reading should take away your sense of free will.",
      "What You Can Expect from Tarotcana",
      "My approach is straightforward, compassionate, and grounded in real life. I'm not here to sugarcoat messages or simply tell you what you want to hear. I'm here to help you explore what you may need to hear while creating a safe, supportive, and judgment-free space.",
      "Through Tarotcana, I'll be sharing:",
    ],
    bullets: [
      "Intuitive tarot readings and spiritual guidance.",
      "Tarot education for beginners and enthusiasts.",
      "Insights into astrology, numerology, and spiritual symbolism.",
      "Practical tools for strengthening your intuition.",
      "Conversations about personal growth, healing, and life's transitions.",
      "Spiritual practices you can incorporate into your everyday life.",
    ],
    closingParagraphs: [
      "Whether you're completely new to tarot, curious about spirituality, or already on your own spiritual journey, there is a place for you here.",
      "A New Chapter",
      "Tarotcana is more than a business to me. It's something I've created from a genuine passion for helping others find clarity, recognize their own strength, and learn to trust themselves. My vision is to grow Tarotcana into a spiritual community where we can learn, connect, and grow together without fear, pressure, or judgment. You don't need to have all the answers. You don't need to have everything figured out. Sometimes, you simply need a little guidance to recognize what you already know deep within.",
      "Thank you for being here and for allowing me to be a small part of your journey.",
      "I look forward to growing with you.",
    ],
    signature: {
      greeting: "With love and gratitude,",
      name: "Lydia Laboy",
      role: "Founder of Tarotcana | Biddy Tarot Certified Reader",
    },
  },
];
