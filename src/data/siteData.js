/**
 * ============================================================================
 *  siteData.js - the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/orihime.jpg';
import stamp from '../assets/love.png';
import heartLetter from '../assets/heart_letter.png';
import mewmew from '../assets/mewmew.gif';
import eyesPhoto from '../assets/husnia-eyes.svg';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Husnia',
  shortName: 'Huzan',
  age: 24,
  birthday: '17 December',
  photo: portrait,
  photoAlt: 'A portrait of Husnia',
};

export const sender = {
  name: 'Hamza',
  signature: 'Her Future Husband, Hamza',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Hamza',
  date: '17 · 12 · 2026',
  greeting: `My dearest ${person.name} (${person.shortName}),`,
  paragraphs: [
    `Happy ${person.age}th birthday to my Jaan, my princess, my everything, and my whole world.`,
    'From being my customer to becoming my girlfriend and now my future wife, you are my lifeline, my heart, my love, my respect, my family, and the most precious part of my life.',
    'May this year bring you the same warmth, peace, and joy that you give me every single day.',
    'Meri Jaan, har khushi aapki ho, har dua mein sirf aap ka naam ho, aur har kal mein hum saath hon.',
  ],
  closing: 'Always in your corner,',
  signature: 'Hamza',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'My Jaan, my princess, my future wife... 💌',
  heading: 'To You!',
  paragraphs: [
    `Happy Birthday, ${person.name} ❤️`,
    'You began as someone special in my life, became my girlfriend, and now hold a place in my future deeper than I can ever explain. You are my Jaan, my princess, my everything, my self, my respect, my love, my heart, my family, and the most beautiful part of everything.',
    'On your birthday, I promise to keep choosing you and to be your future husband. The man who will protect, cherish, and stand beside you in every chapter. I will honour your heart, celebrate your dreams, and love you with the steadiness and devotion you deserve.',
    'Meri zindagi ka sabse haseen ehsaas tum ho. Tum meri pasand nahi, meri dua aur mera hamesha hai.',
    'Your eyes hold a whole world I never want to stop seeing. Today and in every tomorrow, I want to wake up beside you and call you not only my girlfriend, but my wife, my Jaan, my princess, my home, and my everything.',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'Happy birthday to my Jaan, my princess, my everything, my love, my heart, my family, and my future wife.',
  'One look from you can change my whole day, my whole mood, and the rhythm of my heartbeat.',
  'Your eyes never hide the beauty of your soul. When I look at them, I see my present and every tomorrow I want.',
  'Every notification from you feels like a reminder that my heart is exactly where it belongs, with you.',
  'Tum meri Jaan ho, meri dua ho, aur meri har khushi ka sabab ho.',
  'Our conversations carry words, but every word you send reaches me as love.',
  'You are not just in my heart; you are my lifeline, my self, and the heartbeat that keeps my whole life alive.',
  'What began with a simple hello became the love I want to build a lifetime around.',
  'You are my customer, my girlfriend, my future wife, my Jaan, my princess, my everything, my respect, my love, my heart, and my family.',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'The eyes I love',
    date: 'My favourite view',
    caption: 'The eyes that hold meri rooh ki sukoon, my heart, and our future. The eyes that never lie.',
    image: eyesPhoto,
    imageAlt: 'A close-up portrait of Husnia\'s eyes',
    imageFit: 'cover',
  },
  {
    title: 'Late-night talks',
    date: '2 a.m. club',
    caption: 'Conversations that never felt long enough, even when the sun came up.',
    image: mewmew,
    imageAlt: 'A tiny cat holding a heart',
    imageFit: 'contain',
  },
  {
    title: 'You + me',
    date: 'Our favourite equation',
    caption: 'Two little cats, one very big feeling. It has always been us.',
    image: '/stickers/cat-hugging.webp',
    imageAlt: 'Two kittens hugging',
    imageFit: 'contain',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A tiny bouquet for the girl who makes absolutely everything bloom.',
    image: '/stickers/sticker-3.webp',
    imageAlt: 'Pressed flower bouquet sticker',
    imageFit: 'contain',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Songs, screenshots, inside jokes, and moments I kept because they were ours.',
    image: heartLetter,
    imageAlt: 'A fabric heart with a stitched arrow',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: `Turning ${person.age}`,
    caption: 'Glasses on, peace sign up, absolutely unstoppable. The world is yours.',
    image: '/stickers/cat-glasses.webp',
    imageAlt: 'A cat wearing glasses and a bow',
    imageFit: 'contain',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Day one',
    title: 'When our story began',
    text: 'One hello. No idea that it would become the beginning of the person I want beside me for every tomorrow.',
  },
  {
    date: 'Soon after',
    title: 'From customer to connection',
    text: 'A simple conversation became a feeling I could not ignore, and then became the safest, happiest place in my heart.',
  },
  {
    date: 'Somewhere in between',
    title: 'My girlfriend',
    text: 'Your smile, your heart, and the life in your eyes turned “us” into the title I am proudest to carry.',
  },
  {
    date: 'A favourite chapter',
    title: 'My future wife',
    text: '3 magical words became a lifetime promise: I choose you, today and in every tomorrow.',
  },
  {
    date: person.birthday,
    title: `Today - your ${person.age}th birthday`,
    text: 'Celebrating you, my lifeline, my heart, my girlfriend, and meri future wife. The beautiful future I cannot wait to build beside you.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'It reaches my heart before you even say a word and makes every difficult day feel lighter.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, beautiful, and completely yours. The sound I never want to live without.',
  },
  {
    front: 'Your eyes',
    back: 'They hold honesty, softness, and a whole future I can see myself choosing every day.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, and keep becoming, while never losing the gentleness that makes you you.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, warmer, and more like home when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'I want to stand beside you as you reach every one of them, as your partner, your husband, and your forever.',
  },
];

export const wishes = [
  'A year full of soft mornings, beautiful surprises, and a heart that always feels at peace.',
  'The courage to chase every dream that makes your eyes shine.',
  'People who love you loudly and always remind you how precious you are.',
  'A lifetime of tiny moments that make you feel held, safe, and deeply loved.',
  'Every door you knock on opening into something more beautiful than you imagined.',
  'A future filled with us, your hand in mine and our dreams beside our home.',
  'More laughter than you can handle, and me always beside you to catch you.',
  'The wedding, the home, the family, and every forever moment you have ever quietly wished for.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Forever',
  intro:
    'From one special customer to my girlfriend and now my future wife, this is our little archive of love, lifelines, dreams, and everything I want forever to hold.',
  footer: 'Made with all my love, a little bit of code, and the future I am saving for us.',
};
