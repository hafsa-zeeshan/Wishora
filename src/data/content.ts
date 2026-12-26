export type CharacterId = 'panda' | 'penguin' | 'bunny' | 'fox';

export interface GiftBoxItem {
  id: number;
  title: string;
  wish: string;
  senderNote: string;
  boxColor: string;
  lidColor: string;
  ribbonColor: string;
  character: CharacterId;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  fact: string;
}

export type CardThemeId = 'aurora-night' | 'golden-hour' | 'coral-twilight' | 'moonlit-plum';

export interface CardTheme {
  id: CardThemeId;
  name: string;
  description: string;
  bgGradient: [string, string, string];
  auroraOne: string;
  auroraTwo: string;
  accent: string;
  border: string;
  textPrimary: string;
  textMuted: string;
  moonColor: string;
  cityColor: string;
  windowColor: string;
  character: CharacterId;
  previewClass: string;
}

export const GIFT_BOXES: GiftBoxItem[] = [
  {
    id: 1,
    title: 'Box of Fresh Beginnings',
    wish: 'May 2027 clear away old worries and hand you calm mornings, steady confidence, and room to grow at your own pace.',
    senderNote: 'From Panda, with confetti in both paws',
    boxColor: '#2d225a',
    lidColor: '#3f2f7c',
    ribbonColor: '#f5c451',
    character: 'panda',
  },
  {
    id: 2,
    title: 'Box of Bright Courage',
    wish: 'Here is to applying for the dream role, sending the brave message, and saying yes to the adventure waiting on the other side.',
    senderNote: 'From Penguin, wearing its luckiest scarf',
    boxColor: '#1e2c59',
    lidColor: '#2b407d',
    ribbonColor: '#f27d6b',
    character: 'penguin',
  },
  {
    id: 3,
    title: 'Box of Warm Gatherings',
    wish: 'May your table stay full of laughter, late-night tea, inside jokes, and people who make ordinary evenings feel like holidays.',
    senderNote: 'From Bunny, hopping into the new year',
    boxColor: '#5c2c46',
    lidColor: '#7a3a5c',
    ribbonColor: '#ffe399',
    character: 'bunny',
  },
  {
    id: 4,
    title: 'Box of Kind Surprises',
    wish: 'Wishing you green lights when you are running late, good news in your inbox, and small unexpected moments that make you smile.',
    senderNote: 'From Fox, lantern raised high',
    boxColor: '#203c52',
    lidColor: '#2d5370',
    ribbonColor: '#f5c451',
    character: 'fox',
  },
  {
    id: 5,
    title: 'Box of Creative Sparks',
    wish: 'May your curiosity stay bright all year long—bringing unfinished ideas to life and turning quiet daydreams into real milestones.',
    senderNote: 'From Panda & Fox, cheering you on',
    boxColor: '#3c2459',
    lidColor: '#523278',
    ribbonColor: '#49d3b8',
    character: 'panda',
  },
  {
    id: 6,
    title: 'Box of Lasting Peace',
    wish: 'Above everything else, may 2027 bring good health, gentle rest, grateful hearts, and quiet joy to you and everyone you love.',
    senderNote: 'From the whole Wishora crew',
    boxColor: '#5e3236',
    lidColor: '#7d4449',
    ribbonColor: '#f5c451',
    character: 'bunny',
  },
];

export const FORTUNES: string[] = [
  'A conversation you have in early spring will open a door you did not even know existed.',
  'In 2027, one small daily habit you build quietly will turn into your proudest achievement.',
  'Good news is traveling toward you faster than expected—leave space to celebrate properly.',
  'You will finally finish a project you paused last year, and it will shine brighter than you imagined.',
  'An unplanned detour this year will lead you to a favorite memory and a wonderful new friend.',
  'Your patience is about to pay off in a way that feels calm, fair, and unmistakably right.',
  'A creative idea scribbled down late at night will surprise you with how far it goes.',
  '2027 invites you to celebrate progress, not just perfection. Joy lives in the middle of the journey.',
  'Someone secretly admires your kindness and steadiness—this year, they will tell you.',
  'Expect a season of easier mornings, clearer priorities, and energy spent on what truly matters.',
  'Learning something purely for fun will bring unexpected confidence into the rest of your week.',
  'A reunion with someone you have missed will feel like no time passed at all.',
  'Your next bold step does not need a ten-year map—only curiosity and the courage to begin.',
  'This year, laughter will arrive right when you need a reminder that everything is going to be okay.',
  'A goal you thought was years away will move within arm’s reach before autumn ends.',
  'Rest will become your secret advantage in 2027, fueling sharper ideas and warmer days.',
  'Look closely at small opportunities in February and July—they carry golden sparks inside.',
  'You will become the person who makes a room feel lighter just by walking into it.',
  'A warm cup, a peaceful evening, and a big milestone are all waiting on your 2027 calendar.',
  'What felt heavy in 2026 is turning into wisdom that makes 2027 feel remarkably bright.',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'When Pakistan cheers "Happy New Year 2027!" at midnight (PKT), what time is it for friends in London?',
    options: [
      '5:00 PM on 31 Dec',
      '7:00 PM on 31 Dec',
      '10:00 PM on 31 Dec',
      '5:00 AM on 1 Jan',
    ],
    correctIndex: 1,
    fact: 'Pakistan Standard Time (UTC+5) is 5 hours ahead of London (GMT)—so you get to enter 2027 first and text them from the future.',
  },
  {
    id: 2,
    question: 'When we wish someone "Naya Saal Mubarak" in Urdu, what does "Mubarak" literally mean?',
    options: ['Sparkling', 'Blessed', 'Forever', 'Bright'],
    correctIndex: 1,
    fact: 'Short, warm, and timeless—saying "Naya Saal Mubarak" literally wishes someone a blessed and fortunate new year.',
  },
  {
    id: 3,
    question: 'Which classic Pakistani winter dessert is slow-cooked with carrots, milk, khoya, and nuts—practically required every December?',
    options: ['Falooda', 'Jalebi', 'Gajar ka halwa', 'Kulfi'],
    correctIndex: 2,
    fact: 'Nothing says cozy December-to-January nights in Pakistan like a warm bowl of gajar ka halwa right after a late-night cup of chai.',
  },
  {
    id: 4,
    question: 'Which day of the week does 1 January 2027 fall on?',
    options: ['Wednesday', 'Thursday', 'Friday', 'Sunday'],
    correctIndex: 2,
    fact: '1 January 2027 lands on a Friday—instant long-weekend energy for late sleep-ins, brunch, and starting the year gently.',
  },
  {
    id: 5,
    question: 'Which scenic Pakistani road is the highest paved international highway in the world—a dreamy 2027 road-trip goal?',
    options: [
      'GT Road',
      'M-2 Motorway',
      'Karakoram Highway',
      'Makran Coastal Highway',
    ],
    correctIndex: 2,
    fact: 'Crossing Khunjerab Pass in Gilgit-Baltistan at over 4,700 meters, the Karakoram Highway is often called the Eighth Wonder of the World.',
  },
];

export const CARD_THEMES: CardTheme[] = [
  {
    id: 'aurora-night',
    name: 'Aurora Night',
    description: 'Deep indigo with teal & violet skies',
    bgGradient: ['#060a24', '#141f4e', '#2c1e52'],
    auroraOne: 'rgba(73, 211, 184, 0.36)',
    auroraTwo: 'rgba(158, 117, 255, 0.32)',
    accent: '#f5c451',
    border: 'rgba(245, 196, 81, 0.45)',
    textPrimary: '#f7f3e9',
    textMuted: '#c6cbe9',
    moonColor: '#fff2cc',
    cityColor: '#050718',
    windowColor: '#f5c451',
    character: 'panda',
    previewClass: 'from-[#060a24] via-[#141f4e] to-[#2c1e52]',
  },
  {
    id: 'golden-hour',
    name: 'Golden Lantern',
    description: 'Velvet navy glowing with warm gold',
    bgGradient: ['#10102d', '#241a3f', '#4f2c27'],
    auroraOne: 'rgba(245, 196, 81, 0.30)',
    auroraTwo: 'rgba(242, 125, 107, 0.25)',
    accent: '#ffe399',
    border: 'rgba(255, 227, 153, 0.5)',
    textPrimary: '#fff8e8',
    textMuted: '#e2cfb5',
    moonColor: '#ffefc2',
    cityColor: '#0d091c',
    windowColor: '#ffd466',
    character: 'fox',
    previewClass: 'from-[#10102d] via-[#241a3f] to-[#4f2c27]',
  },
  {
    id: 'coral-twilight',
    name: 'Coral Twilight',
    description: 'Dusk plum warmed by coral sky glow',
    bgGradient: ['#161238', '#42204f', '#753144'],
    auroraOne: 'rgba(242, 125, 107, 0.35)',
    auroraTwo: 'rgba(245, 196, 81, 0.26)',
    accent: '#ffb29f',
    border: 'rgba(255, 178, 159, 0.48)',
    textPrimary: '#fff4f0',
    textMuted: '#ebd0cb',
    moonColor: '#ffe7db',
    cityColor: '#120a21',
    windowColor: '#ffcb8c',
    character: 'bunny',
    previewClass: 'from-[#161238] via-[#42204f] to-[#753144]',
  },
  {
    id: 'moonlit-plum',
    name: 'Moonlit Plum',
    description: 'Royal violet sprinkled with starlight',
    bgGradient: ['#130b2e', '#2d1857', '#4a236b'],
    auroraOne: 'rgba(179, 136, 255, 0.35)',
    auroraTwo: 'rgba(73, 211, 184, 0.24)',
    accent: '#d8c2ff',
    border: 'rgba(216, 194, 255, 0.45)',
    textPrimary: '#f9f5ff',
    textMuted: '#d5c8ec',
    moonColor: '#f5edff',
    cityColor: '#0c061f',
    windowColor: '#ffe08a',
    character: 'penguin',
    previewClass: 'from-[#130b2e] via-[#2d1857] to-[#4a236b]',
  },
];

export const WISH_STARTERS = [
  {
    label: 'Warm English',
    message: 'Wishing you a peaceful, joyful 2027 filled with bright mornings, good health, and dreams coming true! ✨🎆',
  },
  {
    label: 'LinkedIn Colleague',
    message: 'Grateful to have crossed paths this year. Wishing you bold milestones, inspiring projects, and a wonderful 2027 ahead! 🌟',
  },
  {
    label: 'Urdu Wish',
    message: 'نیا سال 2027 آپ اور آپ کے گھر والوں کے لیے خوشیاں، سکون، صحت اور کامیابیاں لے کر آئے! ✨🌙',
  },
];

export function getThemeById(id: string): CardTheme {
  return CARD_THEMES.find((t) => t.id === id) ?? CARD_THEMES[0];
}
