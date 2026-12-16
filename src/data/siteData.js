/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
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
  signature: 'Tumhara Hamza',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Hamza',
  date: '17 · 12 · 2002',
  greeting: `Meray piyare ${person.shortName},`,
  paragraphs: [
    `Janam din mubarak! Dua hai ke tum hamesha yunhi muskurati raho aur har jagah roshni phailaati raho.`,
    `Tum meri zindagi ka sab se khoobsurat aur qeemti hissa ho. Tumhare saath har aam sa din bhi ek pyari si yaad ban jata hai.`,
    `Allah is saal tumhare dil ko sukoon, tumhari hansi ko shor, aur tumhari har khamosh dua ko qubool kare.`,
  ],
  closing: 'Hamesha tumhare saath,',
  signature: 'Hamza',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Piyari ${person.name}`,
  coverTitle: 'Janam Din Mubarak!',
  coverSubtitle: 'Sirf tumhare liye ek pyara sa paighaam... 💌',
  heading: 'Sirf Tumhare Liye!',
  paragraphs: [
    `Janam din mubarak ho, ${person.shortName} ❤️`,
    'Jab se tum meri zindagi mein aayi ho, har cheez pehle se zyada khoobsurat lagti hai. Tumne mere dinon ko roshni di aur mere dil ko sukoon.',
    'Aaj main bas itna kehna chahta hoon ke har khushi, har mushkil aur har kal mein tum mere saath raho. Main har haal mein tumhara saath doon ga, tumhein protect karoonga aur tumse woh mohabbat karoonga jis se tum kabhi akeli mehsoos na karo.',
    'Aaj tum sirf ek saal nahi badhi, tum meri zindagi ki sab se pyari wajah ho. Janam din mubarak, meri jaan.',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'Janam din mubarak ho, meri pyari Huzan',
  'Tumhari ek photo mera poora din, mera mood aur mera dil badal deti hai.',
  'Tumhari hansi screen ke paar bhi roshni ki tarah mehsoos hoti hai — garam, sach aur kabhi bhoolne wali nahi.',
  'Tumhara har notification mere dil mein kehta hai: main hoon, aur tumse mohabbat karta hoon.',
  'Hamare messages wires se guzarte hain, magar har lafz seedha mere dil tak pahunchta hai.',
  'Tumse milne ke baad mera dil janta tha ke usay sirf tumhare saath rehna hai.',
  'Tumne ek aam sa din bhi yaadgar bana diya. Tumhare saath har pal sukoon aur roshni se bhar jata hai.',
  'Pehli baat cheet se tum meri zindagi ki woh pyari si wajah ban gayi jo har din ko khoobsurat karti hai.',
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
    title: 'The first hello',
    date: 'Where it all began',
    caption: 'A simple hello that quietly turned into the best part of my days.',
    image: person.photo,
    imageAlt: person.photoAlt,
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
    title: 'The first hello',
    text: 'One message. No idea that it would become the start of something I would want to remember forever.',
  },
  {
    date: 'Soon after',
    title: 'The first real laugh',
    text: 'The kind of laugh that makes you forget what you were worried about. I knew I wanted more of that sound.',
  },
  {
    date: 'Somewhere in between',
    title: 'The late-night calls',
    text: 'Sleepy voices, silly stories, and promises to talk tomorrow. Somehow, midnight became my favourite time zone.',
  },
  {
    date: 'A favourite chapter',
    title: 'The first “I love you”',
    text: 'Three little words that made the whole world feel quieter, warmer, and a lot more like home.',
  },
  {
    date: person.birthday,
    title: `Today — your ${person.age}th birthday`,
    text: 'And here we are: celebrating you, the person who made all of these little moments add up to something beautiful.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'It arrives before you even say a word — and somehow fixes the whole day.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, contagious. My favourite sound in any room.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, keep becoming — and you make it look beautiful.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, softer, and a little more like home when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
];

export const wishes = [
  'A year full of soft mornings, good coffee, and zero skipped desserts.',
  'The courage to chase the things that make your eyes light up.',
  'People who love you loudly, exactly as you are.',
  'A hundred tiny moments that make you feel ridiculously lucky.',
  'Every door you knock on opening into something better than you imagined.',
  'A life that feels as beautiful as the way you make other people feel.',
  'More laughter than your ribs can handle, and someone always there to catch you.',
  'A front-row seat to every dream you have been quietly working toward.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Scrapbook',
  intro:
    'Some people are made of moments. This is a handful of mine with you — the memories, the tiny milestones, the wishes, and the stickers I could not resist.',
  footer: 'Made with love, a little bit of code, and far too many stickers.',
};
