export interface StoryCardItem {
  id: string;
  stepNumber: number;
  kicker: string;
  title: string;
  body: string;
  takeaway: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ChatReplyOption {
  id: string;
  label: string;
  toneTag: string;
  userMessage: string;
  friendReply: string;
  friendReplyTime: string;
  outcomeType: 'optimal' | 'cautious' | 'redirect';
  outcomeHeading: string;
  culturalNote: string;
}

export interface ExpressionItem {
  id: string;
  indexLabel: string;
  phrase: string;
  vibe: string;
  whenToUse: string;
  exampleLine: string;
  whyItWorks: string;
}

export const STORY_CARDS: StoryCardItem[] = [
  {
    id: 'warm-hello',
    stepNumber: 1,
    kicker: 'Card 1 of 3 · The Campus Greeting',
    title: 'Wait—did I just get invited to dinner?',
    body: 'You bump into a new Korean classmate between lectures. They smile, wave, and say, "Hey! Let\'s grab a meal sometime!" Naturally, you pull out your phone ready to pick a Tuesday. Hold on! In Korea, this phrase is actually one of the friendliest ways to say "Nice seeing you!"',
    takeaway: 'Think of it like hearing "How\'s it going?" or "See you around!" back home—it\'s a warm social hug, not a calendar invite yet.',
    imageUrl: '/src/assets/images/story_card_warm_greeting_1796021941315.jpg',
    imageAlt: 'Two smiling university students waving warmly on a sunny autumn campus pathway',
  },
  {
    id: 'food-is-care',
    stepNumber: 2,
    kicker: 'Card 2 of 3 · Why Food?',
    title: 'In Korea, asking about food means "I care"',
    body: 'Sharing a warm meal has always stood for comfort, friendship, and looking out for one another in Korean culture. Even in busy college life, saying "Let\'s eat sometime" carries genuine affection—it means your friend likes having you around and wishes you well.',
    takeaway: 'They aren\'t being flaky at all! Even without setting a date, the warmth behind the words is completely real.',
    imageUrl: '/src/assets/images/story_card_shared_meal_1796021942321.jpg',
    imageAlt: 'A cozy wooden dining table with two steaming bowls of soup, rice, and side dishes',
  },
  {
    id: 'real-plan-clues',
    stepNumber: 3,
    kicker: 'Card 3 of 3 · Reading the Cue',
    title: 'How to tell a greeting from a real plan',
    body: 'So when should you actually grab your coat? Watch for specific details! If a friend adds a day, time, or craving—like "Want to get noodles after Thursday\'s class?"—that\'s a real invite. When it stays open-ended ("sometime!"), just smile and bounce the warm energy right back.',
    takeaway: 'No day or place mentioned = friendly greeting. Specific time or menu = get ready to eat!',
    imageUrl: '/src/assets/images/story_card_casual_cue_1796021942630.jpg',
    imageAlt: 'Two college friends giving a cheerful wave and thumbs up while walking past a campus coffee cart',
  },
];

export const FRIEND_PROFILE = {
  name: 'Jisoo Kim',
  role: 'Classmate · Intro to Design',
  avatarUrl: '/src/assets/images/friend_avatar_jisoo_1796021942992.jpg',
  avatarAlt: 'Illustration of Jisoo, a smiling Korean university student in a cream knit sweater',
};

export const OPENING_MESSAGES = [
  {
    id: 'msg-1',
    text: 'Hey! It was so nice bumping into you after lecture today!',
    time: '12:14 PM',
  },
  {
    id: 'msg-2',
    text: "Let's grab a meal sometime!",
    time: '12:14 PM',
  },
];

export const CHAT_REPLY_OPTIONS: ChatReplyOption[] = [
  {
    id: 'too-literal',
    label: 'A',
    toneTag: 'Calendar Mode',
    userMessage: 'Sure! How about Tuesday at 6:30 PM at the campus bistro? I can send a calendar invite!',
    friendReply: 'Oh! Haha Tuesday evening is a bit tough with my lab, maybe later this month! Let\'s see how next week looks :)',
    friendReplyTime: '12:16 PM',
    outcomeType: 'cautious',
    outcomeHeading: 'A little too sudden',
    culturalNote:
      'Jumping straight to an exact time and calendar invite can catch your friend off guard when they meant it as a breezy hello. Now they might feel bad turning down Tuesday!',
  },
  {
    id: 'just-right',
    label: 'B',
    toneTag: 'Warm & Breezy',
    userMessage: 'Yes, definitely! Great seeing you too—let\'s catch up soon!',
    friendReply: 'Yay! Have an awesome rest of your week, see you in Thursday\'s lecture!',
    friendReplyTime: '12:15 PM',
    outcomeType: 'optimal',
    outcomeHeading: 'Spot-on match',
    culturalNote:
      'You matched Jisoo\'s warm energy perfectly! Saying yes warmly while keeping the timing relaxed feels friendly, natural, and completely pressure-free for both of you.',
  },
  {
    id: 'gentle-nudge',
    label: 'C',
    toneTag: 'Gentle Nudge',
    userMessage: 'I\'d love that! Actually, are you free for lunch right after Thursday\'s class?',
    friendReply: 'Wait yes! Thursday lunch works great—let\'s grab noodles at the student hall!',
    friendReplyTime: '12:15 PM',
    outcomeType: 'redirect',
    outcomeHeading: 'Smooth real-plan pivot',
    culturalNote:
      'Want to turn a friendly greeting into an actual hangout? Casually pairing it with a shared routine like "after Thursday\'s class" gives your friend an easy yes—or an easy rain check.',
  },
];

export const ENGLISH_EXPRESSIONS: ExpressionItem[] = [
  {
    id: 'catch-up-soon',
    indexLabel: 'Expression 01',
    phrase: "Let's catch up soon!",
    vibe: 'Warm and breezy',
    whenToUse: 'Use this right after a friend says "Let\'s grab a meal sometime!" or when parting ways in the hallway.',
    exampleLine: 'So glad we ran into each other today! Let\'s catch up soon!',
    whyItWorks: 'It mirrors the exact same friendly warmth without putting either of you on the spot to pick a date.',
  },
  {
    id: 'grab-coffee',
    indexLabel: 'Expression 02',
    phrase: 'We should grab coffee sometime!',
    vibe: 'Friendly and low-pressure',
    whenToUse: 'Use this when you want to return the warm greeting in natural English—coffee feels even lighter than dinner.',
    exampleLine: 'Good luck on your presentation! We should grab coffee sometime!',
    whyItWorks: 'It keeps the open-ended, upbeat rhythm of the Korean greeting while feeling completely natural on campus.',
  },
  {
    id: 'text-me-whenever',
    indexLabel: 'Expression 03',
    phrase: "Text me whenever you're free!",
    vibe: 'Open and welcoming',
    whenToUse: 'Use this when you genuinely hope to hang out after exams or busy weeks, while letting your friend set the pace.',
    exampleLine: 'I\'d love to hang out once midterms wrap up—text me whenever you\'re free!',
    whyItWorks: 'It shows real enthusiasm to stay in touch while keeping everyone\'s schedule relaxed and stress-free.',
  },
];
