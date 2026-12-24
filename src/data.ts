export type Memory = {
  id: string
  title: string
  date: string
  description: string
  note: string
  image: string
  flower: 'rose' | 'tulip' | 'daisy'
  special?: boolean
}

export type GalleryItem = { id: string; image: string; caption: string; date: string; description: string; illustration: 'flowers' | 'letter' | 'moon' }
export type SiteContent = {
  title: string
  heroEyebrow: string
  heroIntro: string
  heroTitle: string
  heroName: string
  heroCredit: string
  heroButton: string
  heroFootnote: string
  letterEyebrow: string
  letterHeading: string
  letterDescription: string
  letter: string
  letterButton: string
  bouquetEyebrow: string
  bouquetHeading: string
  bouquetDescription: string
  bouquetButton: string
  bouquetNote: string
  roseMessages: string[]
  gardenEyebrow: string
  gardenHeading: string
  gardenDescription: string
  futureTitle: string
  futureMessage: string
  memories: Memory[]
  adoreEyebrow: string
  adoreHeading: string
  adoreDescription: string
  adoreFooter: string
  compliments: string[]
  galleryEyebrow: string
  galleryHeading: string
  galleryDescription: string
  gallery: GalleryItem[]
  promiseEyebrow: string
  promiseHeading: string
  promiseDescription: string
  promises: string[]
  lastEyebrow: string
  lastHeading: string
  lastDescription: string
  lastLetter: string
  lastButton: string
  finalHeading: string
  finalSubheading: string
  finalText: string
  finalSignature: string
  finalButton: string
  hugMessage: string
  footer: string
  ui: Record<string, string>
}

export const defaultContent: SiteContent = {
  title: 'A Little World Made Just for wifeeee',
  heroEyebrow: 'A LITTLE WORLD MADE JUST FOR WIFEEEE',
  heroIntro: 'Some people are too special to be described in words...',
  heroTitle: 'For My Dearest',
  heroName: 'Samiya.',
  heroCredit: 'Made with love, by your Yousuf.',
  heroButton: 'Open Your Little Surprise ♡',
  heroFootnote: 'A little letter, a few flowers, and a heart that’s yours.',
  letterEyebrow: '01 / A LETTER FROM MY HEART',
  letterHeading: 'Some things are better written from the heart.',
  letterDescription: 'A little honesty, a little vulnerability, and a whole lot of love. Just for you.',
  letter: `My Dearest Samiya,

My Dear Baby Girl,

I know you're upset with me, and honestly, I understand why.

Recently, I couldn't remember some of our little memories, some of those moments that mean so much to you. Maybe they seemed like little things to me at that moment, but I understand now that those little things carry emotions, love, and meaning.

I'm sorry, sweetheart.

I never want you to feel that our memories are unimportant to me or that the moments we've shared don't matter.

You are important to me. Your feelings are important to me. Every little thing that makes you smile, every little story you share, and every moment we spend together deserves to be cherished.

I may not always remember every detail perfectly, but I genuinely want to know you more, listen to you more, and make an effort to remember the things that make you happy.

I don't want to simply say that you are special. I want my actions to make you feel that way.

Thank you for being you, my sweetheart.

I love you, my dear baby girl.

Always yours,
Yousuf.`,
  letterButton: "There's Something Special Waiting for You...",
  bouquetEyebrow: '02 / A LITTLE SOMETHING BEAUTIFUL',
  bouquetHeading: 'Because you deserve flowers, not just words.',
  bouquetDescription: 'A little bouquet for the girl who makes my world bloom. Pick a rose; there is something I want to tell you.',
  bouquetButton: 'A Bouquet for My Sweetheart',
  bouquetNote: 'If I could, I’d tuck all the love I feel for you into every petal.',
  roseMessages: [
    'You make ordinary days beautiful.',
    'Your smile is my favorite kind of sunshine.',
    'You deserve a love that feels gentle, steady, and true.',
    'I’m grateful for you, even on the quiet days.',
    'If I could choose again, I’d still choose you.',
  ],
  gardenEyebrow: '03 / OUR LITTLE MEMORY GARDEN',
  gardenHeading: 'Little moments. Beautiful roots.',
  gardenDescription: 'Every flower holds a little place for a memory. Touch one and see what grows.',
  futureTitle: 'Memories We Have Yet to Create',
  futureMessage: "There's still so much life to experience together, my baby girl. Let's make countless beautiful memories.",
  memories: [
    { id: 'conversation', title: 'Our First Conversation', date: '', description: 'A little space for the story of how it all began. Add your own memory here.', note: 'Some stories begin with a simple hello.', image: '', flower: 'rose' },
    { id: 'smile', title: 'The Moment You Made Me Smile', date: '', description: 'A little space for a moment that made you smile. Add your own memory here.', note: 'Some smiles stay with us long after.', image: '', flower: 'tulip' },
    { id: 'little-conversations', title: 'Our Little Conversations', date: '', description: 'A little space for the conversations you want to remember. Add your own memory here.', note: 'Even the quiet words can mean the most.', image: '', flower: 'daisy' },
    { id: 'cherish', title: "A Moment I'll Always Cherish", date: '', description: 'A little space for a moment close to your heart. Add your own memory here.', note: 'Some moments feel like a little home.', image: '', flower: 'rose' },
    { id: 'little-things', title: 'The Little Things About You', date: '', description: 'A little space for the little details that make you, you. Add your own memory here.', note: 'It’s the little things that make you, you.', image: '', flower: 'tulip' },
    { id: 'still-to-make', title: 'Memories We Still Have to Make', date: '', description: 'A little space for all the things you hope to experience together. Add your own memory here.', note: 'The loveliest pages are still unwritten.', image: '', flower: 'daisy' },
  ],
  adoreEyebrow: '04 / THINGS I ADORE ABOUT YOU',
  adoreHeading: 'Do you know how special you are to me?',
  adoreDescription: 'A few little reminders for the days you forget how loved you are.',
  adoreFooter: 'A thousand little notes would still not be enough to say it all.',
  compliments: [
    'Your beautiful smile.',
    'Your adorable little expressions.',
    'The way you make ordinary conversations special.',
    'Your beautiful personality.',
    'The way you make me feel happy.',
    'Your little habits that make you uniquely you.',
    'The beautiful person you are inside and out.',
    'Simply being Samiya.',
  ],
  galleryEyebrow: '05 / OUR LITTLE LOVE GALLERY',
  galleryHeading: 'Little glimpses of our world.',
  galleryDescription: 'A place for the photographs that feel like home. These little illustrations are waiting for your own pictures.',
  gallery: [
    { id: 'gallery-flowers', image: '', caption: 'A little room for our favorite moments', date: '', description: 'A placeholder illustration, waiting for a personal photograph.', illustration: 'flowers' },
    { id: 'gallery-letter', image: '', caption: 'The little things worth keeping', date: '', description: 'A placeholder illustration, waiting for a personal photograph.', illustration: 'letter' },
    { id: 'gallery-moon', image: '', caption: 'All the beautiful things still to come', date: '', description: 'A placeholder illustration, waiting for a personal photograph.', illustration: 'moon' },
  ],
  promiseEyebrow: '06 / A LITTLE PROMISE GARDEN',
  promiseHeading: 'Not just beautiful words.',
  promiseDescription: 'But little things I want to practice every day.',
  promises: [
    'I promise to listen when you want to share something.',
    'I promise to make an effort to remember the little things.',
    'I promise to appreciate your feelings instead of overlooking them.',
    'I promise to keep making beautiful memories with you.',
    'I promise never to take your presence for granted.',
    'I promise to keep learning how to love you better.',
  ],
  lastEyebrow: '07 / ONE LAST LITTLE THING',
  lastHeading: 'One last little thing, my baby girl...',
  lastDescription: 'Some words feel a little warmer when they’re kept close.',
  lastLetter: `My Love, My Princess, My Pakhi, My Everything,

If I could give you one thing in this world, it would be the ability to see yourself through my eyes, so you could understand just how precious you are to me.

You're my sweetheart, my dear baby girl, and my favorite person.

I love you, Samiya.

Forever your Yousuf.`,
  lastButton: 'Open my last little letter',
  finalHeading: 'Hey, My Sweetheart...',
  finalSubheading: 'Thank you for being a beautiful part of my life.',
  finalText: 'I know I cannot change the moments I failed to remember, but I can make an effort every day to cherish the moments we share from now on.\n\nYou deserve to feel special, not just today, but every day.',
  finalSignature: 'With all my love,\nYour Yousuf ♡',
  finalButton: 'Send a Little Hug to Yousuf',
  hugMessage: 'Your hug has reached me, my baby girl.',
  footer: 'Created with love by Tuhin your hubbyyyy',
  ui: {
    brandTitle: 'A little world', brandSubtitle: 'for Samiya.', navLetter: 'A Little Letter', navFlowers: 'The Flowers', navMemories: 'Our Memories', navPromises: 'Little Promises', soundOn: 'Sound on', soundOff: 'Sound off',
    heroHandwriting: 'just for you', heroArtCaption: 'A LITTLE LOVE, IN FULL BLOOM.', heroBottomLeft: 'MADE FOR ONE VERY SPECIAL PERSON.', heroScroll: 'SCROLL TO FEEL LOVED', heroBottomRight: 'WITH LOVE, ALWAYS.',
    letterRead: 'Read my letter', letterEnvelopeName: 'For Samiya', letterEnvelopeInstruction: 'Sealed with a little love', letterEnvelopePaper: 'A little love, tucked inside.', letterNote: 'A little piece of my heart, for you.', paperEyebrow: 'A LITTLE PIECE OF MY HEART',
    bouquetOpenButton: 'Pick a rose for a little message', bouquetBlooming: 'A little magic is blooming...', bouquetRibbon: 'For my sweetheart', bouquetCaptionClosed: 'SOMETHING BEAUTIFUL IS WAITING TO BLOOM.', bouquetCaptionOpen: 'TOUCH A ROSE. THERE IS A LITTLE LOVE INSIDE.',
    memoryAction: 'Open a little memory', futureNote: 'Here’s to the little moments we haven’t met yet.', memoryClose: 'Keep this little memory close', memoryLabel: 'A LITTLE MEMORY', futureLabel: 'A LITTLE SOMETHING TO LOOK FORWARD TO',
    adoreAction: 'A little note for you', adoreRevealed: 'I hope you never forget it.', galleryPlaceholderDate: 'A little space for a photo we love.', lastEnvelopeName: 'My baby girl', lastEnvelopeInstruction: 'One more little piece of my heart',
    finalEyebrow: 'YOU WILL ALWAYS BE MY FAVORITE PERSON.', finalOptional: 'Only if you feel like it. No expectations, just love.', footerBack: 'Back to the beginning', hugThanks: 'I’m grateful for you, just as you are.', hugClose: 'With all my love',
  },
}

export function mergeContent(value: unknown): SiteContent {
  if (!value || typeof value !== 'object') return structuredClone(defaultContent)
  const data = value as Record<string, unknown>
  const result = structuredClone(defaultContent)
  for (const key of Object.keys(defaultContent) as (keyof SiteContent)[]) {
    if (Array.isArray(defaultContent[key])) {
      if (Array.isArray(data[key])) (result as unknown as Record<string, unknown>)[key] = data[key]
    } else if (key === 'ui' && data.ui && typeof data.ui === 'object') {
      for (const [name, fallback] of Object.entries(defaultContent.ui)) {
        const value = (data.ui as Record<string, unknown>)[name]
        result.ui[name] = typeof value === 'string' ? value : fallback
      }
    } else if (typeof data[key] === typeof defaultContent[key]) {
      (result as unknown as Record<string, unknown>)[key] = data[key]
    }
  }
  return result
}
