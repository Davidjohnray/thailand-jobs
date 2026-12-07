'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

// ============================================================
// English Idioms in Real Life — Lesson 3: Over the Moon
// ============================================================

const SPEEDS = [
  { label: '🐢 Very Slow', value: 0.55 },
  { label: '🚶 Slow', value: 0.72 },
  { label: '🏃 Normal', value: 0.9 },
  { label: '⚡ Fast', value: 1.1 },
]

const LANGUAGES = [
  { value: 'none', label: '🌍 English only' },
  { value: 'Thai', label: '🇹🇭 Thai' },
  { value: 'Japanese', label: '🇯🇵 Japanese' },
  { value: 'Korean', label: '🇰🇷 Korean' },
  { value: 'Chinese', label: '🇨🇳 Chinese' },
  { value: 'Arabic', label: '🇸🇦 Arabic' },
  { value: 'Spanish', label: '🇪🇸 Spanish' },
  { value: 'French', label: '🇫🇷 French' },
  { value: 'German', label: '🇩🇪 German' },
  { value: 'Portuguese', label: '🇧🇷 Portuguese' },
  { value: 'Russian', label: '🇷🇺 Russian' },
  { value: 'Vietnamese', label: '🇻🇳 Vietnamese' },
  { value: 'Indonesian', label: '🇮🇩 Indonesian' },
]

const COLOR = '#7c3aed'
const COLORS = { main: '#7c3aed', dark: '#2e1065', light: '#8b5cf6', pale: '#f5f3ff', border: '#ddd6fe' }
const COURSE_HREF = '/esl-resources/courses/english-idioms'
const COURSE_NAME = 'English Idioms in Real Life'
const LESSON_NUMBER = 3
const LESSON_TITLE = 'Over the Moon'
const LESSON_SUBTITLE = 'Idioms for happiness and emotions'
const LESSON_EMOJI = '🌙'

const RATING = {
  use: { label: '🟢 Use it', desc: 'Native speakers use this all the time.', bg: '#dcfce7', color: '#166534', border: '#86efac' },
  understand: { label: '🟡 Understand it', desc: 'You will hear it, but use it carefully.', bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
  old: { label: '🔴 Old-fashioned', desc: 'Know it, but it may sound strange if you say it.', bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
}

const MATCH = {
  same: { label: '✅ Same image', bg: '#dcfce7', color: '#166534' },
  similar: { label: '🟡 Similar idea', bg: '#fef9c3', color: '#854d0e' },
  different: { label: '🔀 Different image', bg: '#e0e7ff', color: '#3730a3' },
}

// ------------------------------------------------------------
// Types
// ------------------------------------------------------------
type Character = { name: string; emoji: string; from: string }
type Line = { speaker: string; text: string }
type QuizQ = { prompt: string; context?: string; options: string[]; answer: number; explanation: string }
type IdiomCard = { idiom: string; meaning: string; origin: string; rating: 'use' | 'understand' | 'old'; register: string; region: string; examples: string[] }
type Version = { lang: string; flag: string; text: string; reading: string; literal: string; match: 'same' | 'similar' | 'different'; rtl?: boolean }
type WorldItem = { idiom: string; versions: Version[] }
type NaturalQ = { sentence: string; natural: boolean; explanation: string }
type SpeakQ = { q: string; model: string }

type Page = {
  type: 'story' | 'guess' | 'meet' | 'world' | 'natural' | 'gap' | 'speaking' | 'review'
  title: string
  emoji: string
  intro: string
  teacherNotes: string[]
  characters?: Character[]
  dialogue?: Line[]
  quiz?: QuizQ[]
  idioms?: IdiomCard[]
  world?: WorldItem[]
  worldPrompt?: string
  worldModel?: string
  natural?: NaturalQ[]
  questions?: SpeakQ[]
}

// ------------------------------------------------------------
// Lesson content
// ------------------------------------------------------------
const CHARACTERS: Character[] = [
  { name: 'Yuki', emoji: '👩🏻', from: 'Japan' },
  { name: 'Lucas', emoji: '🧑🏽', from: 'Brazil' },
  { name: 'Sofia', emoji: '👩🏽', from: 'Mexico' },
  { name: 'Omar', emoji: '👨🏽', from: 'Saudi Arabia' },
]

const IDIOMS: IdiomCard[] = [
  {
    idiom: 'over the moon',
    meaning: 'Extremely happy and delighted.',
    origin: 'Many people connect it to the old children\'s rhyme "Hey Diddle Diddle", in which "the cow jumped over the moon" — something so happy and impossible! In the 1970s and 80s, British footballers and managers said it so often after winning that it became a famous football cliché.',
    rating: 'use',
    register: 'Casual — great with friends and colleagues',
    region: 'Mainly UK (Americans understand it, but say "thrilled" more)',
    examples: [
      'She was over the moon when she got the job.',
      'We\'re over the moon with our new apartment.',
    ],
  },
  {
    idiom: 'on cloud nine',
    meaning: 'Extremely happy, as if you are floating in the sky.',
    origin: 'Nobody knows for sure. One popular story says the US Weather Bureau once numbered types of clouds, and number nine was the highest — so being "on cloud nine" meant being as high as possible. The expression became popular in America in the 1950s.',
    rating: 'use',
    register: 'Casual — great with friends and colleagues',
    region: 'UK & US',
    examples: [
      'He\'s been on cloud nine since his daughter was born.',
      'After the concert, I was on cloud nine for days.',
    ],
  },
  {
    idiom: 'down in the dumps',
    meaning: 'Sad and without energy, feeling low.',
    origin: 'This has nothing to do with rubbish dumps! In the 1500s, "the dumps" was an English word for sadness or a bad mood. The word "dumps" for rubbish places came much later.',
    rating: 'use',
    register: 'Casual — friendly conversation',
    region: 'UK & US',
    examples: [
      'She\'s been a bit down in the dumps since her best friend moved away.',
      'Rainy Mondays always make me feel down in the dumps.',
    ],
  },
  {
    idiom: 'have butterflies in your stomach',
    meaning: 'To feel nervous or excited, usually before something important.',
    origin: 'When you are nervous, you can feel a light, fluttering feeling in your stomach — as if there are butterflies flying inside! It is used for exams, interviews, performances, and also for falling in love.',
    rating: 'use',
    register: 'Neutral — OK in most situations',
    region: 'UK & US (also "have butterflies" for short)',
    examples: [
      'I always have butterflies in my stomach before I speak in public.',
      'She had butterflies on her first date.',
    ],
  },
  {
    idiom: 'at the end of your tether',
    meaning: 'So tired, annoyed, or stressed that you cannot be patient any more.',
    origin: 'A tether is a rope used to tie an animal, like a goat or a horse, to a post. The animal can only move as far as the rope allows. When it reaches the end of the rope, it cannot go any further — just like your patience!',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK: "the end of my tether" · US: "the end of my rope"',
    examples: [
      'The baby hasn\'t slept for three nights. I\'m at the end of my tether.',
      'My computer crashed again — I\'m at the end of my rope!',
    ],
  },
  {
    idiom: 'keep your chin up',
    meaning: 'Stay positive and brave when things are difficult.',
    origin: 'When people feel sad, they often look down. Keeping your chin up — holding your head high — shows courage and confidence. It is a kind thing to say to someone who is having a hard time.',
    rating: 'use',
    register: 'Casual and kind — friends, family, colleagues',
    region: 'UK & US (also just "Chin up!")',
    examples: [
      'Keep your chin up — you\'ll find another job soon.',
      'Chin up! Tomorrow is a new day.',
    ],
  },
  {
    idiom: 'a blessing in disguise',
    meaning: 'Something that seems bad at first, but turns out to be good.',
    origin: '"In disguise" means hidden, with a different appearance. The idea appears in an 18th-century hymn by the English writer James Hervey, which said that difficult times could be "blessings in disguise".',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'Missing the bus was a blessing in disguise — I met my future wife at the bus stop!',
      'Losing that job was a blessing in disguise. Now I have my own business.',
    ],
  },
]

const PAGES: Page[] = [
  // ---------------- PAGE 1: STORY ----------------
  {
    type: 'story',
    title: 'The Story: Good News, Bad News',
    emoji: '📖',
    intro: 'It is Saturday afternoon at the café where Lucas works. Yuki has some exciting news — and everyone is waiting to hear about Omar\'s job interview... Read and listen. Can you find the 7 new idioms in purple? Look out for 2 idioms from earlier lessons too!',
    characters: CHARACTERS,
    dialogue: [
      { speaker: 'Yuki', text: 'Lucas! Guess what? I passed my English exam with a really high score! I\'m **over the moon**!' },
      { speaker: 'Lucas', text: 'Congratulations! Was it a piece of cake?' },
      { speaker: 'Yuki', text: 'Not at all! But I studied every day for a month. Now I\'ve been **on cloud nine** all morning.' },
      { speaker: 'Sofia', text: 'Yuki, you look so happy! Well done! I have my exam next Friday. Just thinking about it gives me **butterflies in my stomach**.' },
      { speaker: 'Lucas', text: 'Where\'s Omar? He\'s usually here first.' },
      { speaker: 'Sofia', text: 'Didn\'t you hear? He didn\'t get the job at the marketing company. He\'s been really **down in the dumps** all week.' },
      { speaker: 'Lucas', text: 'Oh no. Poor Omar. I\'m having a bad week too. My flatmate plays loud music every night until 3 a.m. I\'m **at the end of my tether**!' },
      { speaker: 'Omar', text: 'Hi, everyone... I suppose you\'ve all heard my news.' },
      { speaker: 'Yuki', text: 'We have. I\'m so sorry, Omar. **Keep your chin up** — there will be other jobs.' },
      { speaker: 'Omar', text: 'Thanks, Yuki. But actually... I have more news.' },
      { speaker: 'Lucas', text: 'More news? Come on, spill the beans!' },
      { speaker: 'Omar', text: 'Yesterday the company called me again. They said I wasn\'t right for that job, but they want me for a different one — in their Dubai office, after my course finishes. It\'s closer to my family, and the salary is better!' },
      { speaker: 'Sofia', text: 'No way! So not getting the first job was **a blessing in disguise**!' },
      { speaker: 'Omar', text: 'Exactly! Now I\'m the one who\'s over the moon. Lucas — coffee for everyone, please. I\'m paying!' },
    ],
    teacherNotes: [
      'Warm-up (3 min): Ask "What was the happiest moment of your last month? And the most stressful?"',
      'First read (5 min): The student reads or listens and counts the purple idioms (answer: 7).',
      'Recycling check: ask the student to find the 2 idioms from earlier lessons that are NOT in purple (answer: "a piece of cake" from Lesson 1 and "spill the beans" from Lesson 2).',
      'Read aloud (5–8 min): Teacher and student take turns reading the parts. With one student, the student reads Yuki and Omar.',
      'Emotion map: ask the student to say how each character feels — happy, nervous, sad, or stressed — and which idiom shows it.',
    ],
  },
  // ---------------- PAGE 2: GUESS FIRST ----------------
  {
    type: 'guess',
    title: 'Guess First',
    emoji: '🤔',
    intro: 'Before you learn the meanings, try to guess them from the story. Choose an answer — you will see immediately if you are right.',
    quiz: [
      { context: 'I passed my English exam with a really high score! I\'m over the moon!', prompt: 'How does Yuki feel?', options: ['Very tired', 'Very happy', 'A little surprised'], answer: 1, explanation: 'She passed her exam with a high score. "Over the moon" = extremely happy.' },
      { context: 'I have my exam next Friday. Just thinking about it gives me butterflies in my stomach.', prompt: 'How does Sofia feel about her exam?', options: ['Nervous', 'Hungry', 'Bored'], answer: 0, explanation: 'She is thinking about a future exam. "Butterflies in my stomach" = nervous.' },
      { context: 'He didn\'t get the job. He\'s been really down in the dumps all week.', prompt: 'What does "down in the dumps" mean?', options: ['Very busy', 'Angry with someone', 'Sad and low'], answer: 2, explanation: 'Omar didn\'t get the job, so he feels sad. "Down in the dumps" = sad and without energy.' },
      { context: 'My flatmate plays loud music every night until 3 a.m. I\'m at the end of my tether!', prompt: 'What does Lucas mean?', options: ['He wants to move to a new flat', 'He can\'t be patient any more', 'He loves the music'], answer: 1, explanation: 'He has had enough of the noise. "At the end of my tether" = no more patience.' },
      { context: 'I\'m so sorry, Omar. Keep your chin up — there will be other jobs.', prompt: 'What is Yuki telling Omar?', options: ['Stay positive', 'Look at the sky', 'Don\'t talk about it'], answer: 0, explanation: 'She is encouraging him. "Keep your chin up" = stay positive and brave.' },
      { context: 'I\'ve been on cloud nine all morning.', prompt: 'What does "on cloud nine" mean?', options: ['Very confused', 'Very sleepy', 'Very happy'], answer: 2, explanation: 'Yuki is still celebrating her exam. "On cloud nine" = extremely happy.' },
      { context: 'So not getting the first job was a blessing in disguise!', prompt: 'What does "a blessing in disguise" mean?', options: ['Something bad that turns out to be good', 'A secret plan', 'A lucky guess'], answer: 0, explanation: 'Losing the first job led to a better one. "A blessing in disguise" = something that seems bad but is actually good.' },
    ],
    teacherNotes: [
      'Let the student answer every question before helping. Ask "Which words helped you guess?"',
      'Point out that two idioms mean "very happy" (over the moon, on cloud nine). Ask: "Do you have more than one way to say very happy in your language?"',
      'Extension: Ask "What is the opposite of over the moon?" (down in the dumps).',
    ],
  },
  // ---------------- PAGE 3: MEET THE IDIOMS ----------------
  {
    type: 'meet',
    title: 'Meet the Idioms',
    emoji: '💡',
    intro: 'Here are the 7 emotion idioms from the story: 2 for happiness, 1 for sadness, 1 for nerves, 1 for stress, and 2 for staying positive. Look at the 🗺️ notes — one idiom is different in the UK and the US. Tap 🔊 to hear them.',
    idioms: IDIOMS,
    teacherNotes: [
      'Group the idioms with the student: HAPPY (over the moon, on cloud nine), SAD (down in the dumps), NERVOUS (butterflies), STRESSED (end of my tether), POSITIVE (chin up, blessing in disguise).',
      'UK vs US: "end of my tether" (UK) vs "end of my rope" (US). "Over the moon" is much more British.',
      'Myth-busting: "down in the dumps" is not about rubbish dumps — "the dumps" was an old word for sadness.',
      'Pronunciation: "butterflies" — stress on BUT. "Disguise" — /dɪsˈɡaɪz/, stress on GUISE.',
    ],
  },
  // ---------------- PAGE 4: YOUR LANGUAGE ----------------
  {
    type: 'world',
    title: 'Your Language\'s Version',
    emoji: '🌍',
    intro: 'Every language has colourful ways to describe feelings. Some float in the sky, some fall to the floor, and some have butterflies, flowers, or even a horse! Find your language — is it the same, similar, or different?',
    world: [
      {
        idiom: 'have butterflies in your stomach',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'tener mariposas en el estómago', reading: '', literal: 'have butterflies in the stomach', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'frio na barriga', reading: '', literal: 'cold in the belly', match: 'different' },
          { lang: 'Japanese', flag: '🇯🇵', text: '胸がドキドキする', reading: 'mune ga dokidoki suru', literal: 'my chest goes "doki-doki" (thump-thump)', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '가슴이 두근거리다', reading: 'gaseum-i dugeungeorida', literal: 'my chest is pounding', match: 'different' },
          { lang: 'Chinese', flag: '🇨🇳', text: '七上八下', reading: 'qī shàng bā xià', literal: 'seven up, eight down', match: 'different' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'على أعصابي', reading: 'ʿalā aʿṣābī', literal: 'on my nerves', match: 'different', rtl: true },
        ],
      },
      {
        idiom: 'on cloud nine / over the moon',
        versions: [
          { lang: 'Japanese', flag: '🇯🇵', text: '天にも昇る気持ち', reading: 'ten ni mo noboru kimochi', literal: 'a feeling like rising up to heaven', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '하늘을 날 것 같다', reading: 'haneul-eul nal geot gatda', literal: 'I feel like I could fly in the sky', match: 'similar' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'طاير من الفرح', reading: 'ṭāyir min al-faraḥ', literal: 'flying with joy', match: 'similar', rtl: true },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'estar nas nuvens', reading: '', literal: 'be in the clouds', match: 'similar' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'estar en el séptimo cielo', reading: '', literal: 'be in the seventh heaven', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '心花怒放', reading: 'xīn huā nù fàng', literal: 'the flowers of the heart burst open', match: 'different' },
        ],
      },
      {
        idiom: 'a blessing in disguise',
        versions: [
          { lang: 'Arabic', flag: '🇸🇦', text: 'رب ضارة نافعة', reading: 'rubba ḍārratin nāfiʿa', literal: 'perhaps a harmful thing is useful', match: 'similar', rtl: true },
          { lang: 'Spanish', flag: '🇲🇽', text: 'no hay mal que por bien no venga', reading: '', literal: 'there is no bad thing that doesn\'t bring something good', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'há males que vêm para bem', reading: '', literal: 'some bad things come for good', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '전화위복', reading: 'jeonhwa-wibok', literal: 'misfortune turns into a blessing', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '災い転じて福となす', reading: 'wazawai tenjite fuku to nasu', literal: 'turn disaster into good fortune', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '塞翁失马，焉知非福', reading: 'sài wēng shī mǎ, yān zhī fēi fú', literal: 'the old man lost his horse — who knows if it is not good luck?', match: 'different' },
        ],
      },
      {
        idiom: 'at the end of your tether',
        versions: [
          { lang: 'Japanese', flag: '🇯🇵', text: '堪忍袋の緒が切れる', reading: 'kannin-bukuro no o ga kireru', literal: 'the string of my patience bag breaks', match: 'different' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'طفح الكيل', reading: 'ṭafaḥa al-kayl', literal: 'the measure has overflowed', match: 'different', rtl: true },
          { lang: 'Spanish', flag: '🇲🇽', text: 'estar hasta la coronilla', reading: '', literal: 'be full up to the top of my head', match: 'different' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'estar no limite', reading: '', literal: 'be at the limit', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '忍无可忍', reading: 'rěn wú kě rěn', literal: 'cannot be patient any more', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '참을 만큼 참았다', reading: 'chameul mankeum chamatda', literal: 'I have been as patient as I can', match: 'similar' },
        ],
      },
      {
        idiom: 'down in the dumps',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'estar por los suelos', reading: '', literal: 'be on the floor', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'estar na fossa', reading: '', literal: 'be in the pit', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '落ち込む', reading: 'ochikomu', literal: 'fall down inside', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '闷闷不乐', reading: 'mèn mèn bú lè', literal: 'gloomy and not happy', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '기분이 꿀꿀하다', reading: 'gibun-i kkulkkulhada', literal: 'my mood is gloomy ("kkulkkul" is also the sound a pig makes!)', match: 'different' },
        ],
      },
    ],
    worldPrompt: 'Choose one idiom from this page. Explain your language\'s version in English: What do you say? What does it mean word for word? Is there a story behind it? Which version do you like more?',
    worldModel: 'In Chinese, we have a famous saying: "sài wēng shī mǎ". It comes from an old story. An old man lost his horse, and everyone said it was bad luck. But the horse came back with another horse! Then his son fell off the new horse and broke his leg — bad luck again. But because of his leg, the son didn\'t have to go to war. So the meaning is: you never know if something is good or bad luck. It\'s like "a blessing in disguise", but with a whole story!',
    teacherNotes: [
      'The Chinese horse story (塞翁失马) is a great storytelling activity — ask the student to retell it in English, even if they are not Chinese.',
      'Notice: happiness goes UP in almost every language (moon, clouds, heaven, flying), and sadness goes DOWN (dumps, floor, pit, falling). Ask: "Why do you think that is?"',
      'Ask native speakers to check the versions — is there a more common expression in their country?',
      'Fun question: "Which is better — butterflies, cold in the belly, or seven up eight down?"',
    ],
  },
  // ---------------- PAGE 5: USE IT RIGHT ----------------
  {
    type: 'natural',
    title: 'Use It Right: Natural or Not?',
    emoji: '✅',
    intro: 'Emotion idioms are powerful — but you must use the right words AND the right situation. Read each sentence. Would a native speaker say it? Choose Natural or Not natural. (One sentence uses an idiom from Lesson 2!)',
    natural: [
      { sentence: 'I passed my driving test — I\'m over the moon!', natural: true, explanation: 'Perfect — a natural way to share great news.' },
      { sentence: 'She was over the sun when she heard the news.', natural: false, explanation: 'It is always "over the MOON", never the sun.' },
      { sentence: 'He\'s been on cloud ten since his wedding.', natural: false, explanation: 'Always cloud NINE — the number never changes.' },
      { sentence: 'I\'ve got butterflies in my stomach before my presentation.', natural: true, explanation: 'Correct! You can also just say "I\'ve got butterflies."' },
      { sentence: 'Keep your chin up — things will get better.', natural: true, explanation: 'Perfect — a kind and encouraging thing to say.' },
      { sentence: 'Keep your chin down — things will get better.', natural: false, explanation: 'Always "chin UP". Looking up shows courage and hope.' },
      { sentence: 'I\'m at the end of my tether with this noisy neighbour.', natural: true, explanation: 'Correct — "at the end of my tether WITH something" is very common.' },
      { sentence: 'Losing that job was a blessing in disguise.', natural: true, explanation: 'Perfect — something bad that turned out to be good.' },
      { sentence: 'At a funeral, to the family: "Don\'t worry — his death is a blessing in disguise!"', natural: false, explanation: 'The grammar is fine, but the situation is very wrong. This would be extremely hurtful. Use "I\'m so sorry for your loss" instead. Emotion idioms need careful timing!' },
      { sentence: 'Come on, spill the beans — how did the interview go?', natural: true, explanation: 'Correct — "spill the beans" from Lesson 2. Well remembered!' },
    ],
    teacherNotes: [
      'After each answer, ask the student to correct the unnatural sentences out loud.',
      'Discuss item 9 carefully: some idioms can sound cold or hurtful in sad situations. Ask: "What do people say at funerals in your culture?"',
      'Grammar tip: we say "I\'m over the moon ABOUT/WITH something" and "at the end of my tether WITH someone/something".',
      'Extra: "a bit down in the dumps" is very common — "a bit" makes it softer.',
    ],
  },
  // ---------------- PAGE 6: FILL THE GAP ----------------
  {
    type: 'gap',
    title: 'Fill the Gap',
    emoji: '✏️',
    intro: 'Choose the best idiom for each situation. Think about the feeling AND the situation.',
    quiz: [
      { prompt: 'My sister just had a baby girl. The whole family is ______!', options: ['down in the dumps', 'over the moon', 'at the end of our tether'], answer: 1, explanation: 'Great news makes everyone extremely happy — "over the moon".' },
      { prompt: 'I have a job interview in ten minutes. I\'ve got ______.', options: ['butterflies in my stomach', 'a blessing in disguise', 'my chin up'], answer: 0, explanation: 'Feeling nervous before something important — "butterflies in my stomach".' },
      { prompt: 'The printer has broken five times today. I\'m ______!', options: ['on cloud nine', 'at the end of my tether', 'over the moon'], answer: 1, explanation: 'No more patience — "at the end of my tether".' },
      { prompt: 'My best friend failed her exam. I told her, "______ — you can take it again in June."', options: ['Keep your chin up', 'Spill the beans', 'You\'re on cloud nine'], answer: 0, explanation: 'Encouraging someone to stay positive — "keep your chin up".' },
      { prompt: 'Our flight was cancelled, so we stayed an extra day and found the best restaurant of the trip. It was ______.', options: ['down in the dumps', 'butterflies in our stomach', 'a blessing in disguise'], answer: 2, explanation: 'Something bad (a cancelled flight) turned out to be good — "a blessing in disguise".' },
      { prompt: 'Tom has been a bit ______ since his team lost the final.', options: ['over the moon', 'down in the dumps', 'on cloud nine'], answer: 1, explanation: 'Sad and low — "down in the dumps".' },
      { prompt: 'She got engaged last weekend, and she\'s been ______ ever since.', options: ['on cloud nine', 'at the end of her tether', 'down in the dumps'], answer: 0, explanation: 'Extremely happy — "on cloud nine".' },
    ],
    teacherNotes: [
      'Self-study: the student completes all 7 and checks their score.',
      'In class: after each answer, ask the student to describe a time they felt the same way.',
      'Challenge: cover the options and complete the sentences from memory.',
    ],
  },
  // ---------------- PAGE 7: SPEAKING ----------------
  {
    type: 'speaking',
    title: 'Speaking Practice',
    emoji: '🗣️',
    intro: 'Now it\'s your turn to use the idioms. Answer each question with your teacher or a partner — try to use the idiom in your answer. Studying alone? Say your answer out loud (or record it), then compare it with the model answer.',
    questions: [
      { q: 'Tell me about a time you were over the moon. What happened?', model: 'I was over the moon when I got my first job after university. I had applied to twenty companies, and finally one said yes! I called my parents immediately, and my mother cried with happiness.' },
      { q: 'When do you get butterflies in your stomach?', model: 'I always get butterflies before I speak English on the phone. I worry that I won\'t understand the other person. But it gets easier every time.' },
      { q: 'What do you do when you feel down in the dumps?', model: 'When I feel down in the dumps, I go for a long walk and listen to my favourite music. Sometimes I call a friend. Talking always helps me feel better.' },
      { q: 'What kind of things make you feel at the end of your tether?', model: 'Slow internet makes me feel at the end of my tether! When I\'m working from home and the video call keeps freezing, I lose all my patience.' },
      { q: 'Have you ever had a blessing in disguise? Tell me about it.', model: 'Yes! I failed my first university entrance exam, and I was very sad. But I studied for another year and got into a much better university. There, I met my best friends. It was definitely a blessing in disguise.' },
    ],
    teacherNotes: [
      'Encourage longer answers — ask follow-up questions like "How did you feel?" or "What happened next?"',
      'Be sensitive: emotional topics can be personal. Let the student choose which questions to answer.',
      'Correction focus: listen for "over the sun", "cloud ten", and "butterflies in my head".',
      'Recycling: bonus question with a Lesson 2 idiom: "Is there anything that is not your cup of tea, but your friends love?"',
    ],
  },
  // ---------------- PAGE 8: REVIEW ----------------
  {
    type: 'review',
    title: 'Review Quiz',
    emoji: '🏆',
    intro: 'Let\'s see what you remember! This quiz has 6 questions about today\'s emotion idioms, plus 1 question from Lesson 1 and 1 question from Lesson 2.',
    quiz: [
      { prompt: 'Which TWO idioms mean "extremely happy"?', options: ['over the moon & on cloud nine', 'down in the dumps & keep your chin up', 'on cloud nine & at the end of my tether'], answer: 0, explanation: '"Over the moon" and "on cloud nine" both mean extremely happy.' },
      { prompt: 'Which sentence is correct?', options: ['I\'m on cloud ten!', 'I\'m on cloud nine!', 'I\'m in cloud nine!'], answer: 1, explanation: 'Always "ON cloud NINE".' },
      { prompt: 'In American English, people often say "at the end of my..."', options: ['tether', 'patience', 'rope'], answer: 2, explanation: 'UK: "the end of my tether" · US: "the end of my rope".' },
      { prompt: 'Where is "a blessing in disguise" a BAD choice?', options: ['Talking about a cancelled flight that led to a great trip', 'Comforting a family at a funeral', 'Talking about losing a job and starting a business'], answer: 1, explanation: 'In very sad situations, this idiom can sound cold and hurtful.' },
      { prompt: 'In Portuguese, "butterflies in your stomach" is often "frio na barriga". What does it mean word for word?', options: ['cold in the belly', 'fire in the heart', 'birds in the head'], answer: 0, explanation: '"Frio na barriga" = cold in the belly. Spanish uses butterflies, like English!' },
      { prompt: 'Your friend is sad because she lost a competition. You say...', options: ['Spill the beans!', 'Keep your chin up!', 'You\'re over the moon!'], answer: 1, explanation: '"Keep your chin up" = stay positive.' },
      { prompt: 'From Lesson 1: "Don\'t worry about meeting new people. Everyone at the party is ______."', options: ['in the same boat', 'on cloud nine', 'the big cheese'], answer: 0, explanation: '"In the same boat" = in the same situation. (Lesson 1)' },
      { prompt: 'From Lesson 2: "Horror films are ______. I prefer comedies."', options: ['my bread and butter', 'not my cup of tea', 'a blessing in disguise'], answer: 1, explanation: '"Not my cup of tea" = not something I like. (Lesson 2)' },
    ],
    teacherNotes: [
      'Self-study: the student takes the quiz and screenshots the summary card.',
      'In class: do the quiz quickly, then ask the student to use each idiom in a new sentence without looking.',
      'Next lesson preview: Lesson 4 is "Costs an Arm and a Leg" — money idioms. Ask: "What is the most expensive thing you have ever bought?"',
    ],
  },
]

// ------------------------------------------------------------
// Helpers
// ------------------------------------------------------------
function renderIdioms(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((part, i) => i % 2 === 1
    ? <span key={i} style={{ background: COLORS.pale, color: COLORS.dark, fontWeight: 800, padding: '1px 6px', borderRadius: '6px', border: `1px solid ${COLORS.border}` }}>{part}</span>
    : <span key={i}>{part}</span>)
}

function pageAudioText(page: Page): string {
  if (page.type === 'story' && page.dialogue) return page.dialogue.map(l => `${l.speaker}: ${l.text.replace(/\*\*/g, '')}`).join('\n\n')
  if (page.type === 'meet' && page.idioms) return page.idioms.map(i => `${i.idiom}. ${i.meaning} For example: ${i.examples[0]}`).join('\n\n')
  return ''
}

async function fetchTranslation(text: string, lang: string, type: 'word' | 'question' | 'message'): Promise<string> {
  const systems: Record<string, string> = {
    word: `You are a language learning assistant. Translate this English idiom explanation to ${lang}. Return ONLY the translation, max 40 words. No extra text, no English.`,
    question: `You are a translator. Translate this English question to ${lang}. Return ONLY the translated question. No extra text.`,
    message: `You are a translator. Translate this English text to ${lang}. Return ONLY the translation. No extra text.`,
  }
  const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: systems[type], messages: [{ role: 'user', content: text }] }) })
  const data = await res.json()
  return data.content || ''
}

function TranslateBtn({ text, type, lang, onTranslated }: { text: string; type: 'word' | 'question' | 'message'; lang: string; onTranslated: (t: string) => void }) {
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  useEffect(() => { setDone(false) }, [lang])
  const handleClick = async () => {
    if (lang === 'none' || loading || done) return
    setLoading(true)
    const result = await fetchTranslation(text, lang, type)
    onTranslated(result); setDone(true); setLoading(false)
  }
  const isDisabled = lang === 'none'
  return (
    <button onClick={handleClick} disabled={isDisabled || loading || done}
      title={isDisabled ? 'Select a language above to translate' : done ? 'Translated' : `Translate to ${lang}`}
      style={{ background: isDisabled ? '#f3f4f6' : done ? '#f0fdf4' : COLOR + '15', color: isDisabled ? '#d1d5db' : done ? '#16a34a' : COLOR, border: `1px solid ${isDisabled ? '#e5e7eb' : done ? '#86efac' : COLOR + '40'}`, padding: '2px 8px', borderRadius: '6px', fontSize: '12px', cursor: isDisabled ? 'not-allowed' : done ? 'default' : 'pointer', fontWeight: 700, flexShrink: 0 }}>
      {loading ? '...' : done ? '✓ 🌍' : '🌍'}
    </button>
  )
}

function ShortListenBtn({ text }: { text: string }) {
  const [loading, setLoading] = useState(false)
  const [playing, setPlaying] = useState(false)
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)
  const handleClick = async () => {
    if (playing && sourceRef.current) { try { sourceRef.current.stop() } catch {} sourceRef.current = null; setPlaying(false); return }
    setLoading(true)
    try {
      const res = await fetch('/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) })
      if (!res.ok) { setLoading(false); return }
      const arrayBuffer = await res.arrayBuffer()
      const audioContext = new AudioContext()
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)
      const source = audioContext.createBufferSource()
      source.buffer = audioBuffer; source.playbackRate.value = 0.85
      source.connect(audioContext.destination)
      source.onended = () => { setPlaying(false); sourceRef.current = null }
      sourceRef.current = source; setLoading(false); setPlaying(true); source.start(0)
    } catch { setLoading(false); setPlaying(false) }
  }
  return (
    <button onClick={handleClick}
      style={{ background: playing ? COLOR : COLOR + '15', color: playing ? 'white' : COLOR, border: `1px solid ${COLOR}40`, padding: '2px 10px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: 700, flexShrink: 0 }}>
      {loading ? '...' : playing ? '⏹ Stop' : '🔊'}
    </button>
  )
}

function TranslationBox({ text, label }: { text?: string; label?: string }) {
  if (!text) return null
  return (
    <div style={{ marginTop: '6px', background: COLORS.pale, border: `1px solid ${COLORS.border}`, borderRadius: '8px', padding: '8px 12px' }}>
      <span style={{ color: COLOR, fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '3px' }}>{label}</span>
      <span style={{ color: '#374151', fontSize: '14px', lineHeight: '1.5' }}>{text}</span>
    </div>
  )
}

function ScoreBar({ correct, answered, total }: { correct: number; answered: number; total: number }) {
  const done = answered === total
  const good = correct >= total * 0.7
  const bg = !done ? COLORS.pale : good ? '#f0fdf4' : '#fff7ed'
  const bd = !done ? COLORS.border : good ? '#86efac' : '#fdba74'
  const fg = !done ? COLORS.dark : good ? '#166534' : '#9a3412'
  return (
    <div style={{ margin: '0 28px 20px', background: bg, border: `1px solid ${bd}`, borderRadius: '12px', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
      <span style={{ fontWeight: 800, color: fg, fontSize: '14px' }}>
        {done ? (correct === total ? '🎉 Perfect score!' : correct >= total * 0.7 ? '👏 Great work!' : '💪 Good try — review and try again!') : `Answered ${answered} of ${total}`}
      </span>
      <span style={{ fontWeight: 900, color: done ? fg : COLOR, fontSize: '18px' }}>{correct} / {total}</span>
    </div>
  )
}

function QuizItem({ num, q, chosen, onChoose }: { num: number; q: QuizQ; chosen: number | undefined; onChoose: (i: number) => void }) {
  const answered = chosen !== undefined
  const isCorrect = chosen === q.answer
  return (
    <div style={{ background: 'white', border: `1px solid ${answered ? (isCorrect ? '#86efac' : '#fca5a5') : '#e5e7eb'}`, borderRadius: '14px', padding: '16px 18px' }}>
      {q.context && (
        <div data-passage="true" style={{ background: COLORS.pale, borderLeft: `4px solid ${COLOR}`, borderRadius: '8px', padding: '10px 14px', marginBottom: '10px', fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#374151', fontSize: '15px', lineHeight: '1.6' }}>&ldquo;{q.context}&rdquo;</div>
      )}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div style={{ background: COLOR, color: 'white', minWidth: '26px', height: '26px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '12px' }}>{num}</div>
        <div data-passage="true" style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '15px', lineHeight: '1.5' }}>{q.prompt}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {q.options.map((opt, i) => {
          const picked = chosen === i
          const showCorrect = answered && i === q.answer
          const showWrong = answered && picked && !isCorrect
          return (
            <button key={i} onClick={() => !answered && onChoose(i)} disabled={answered}
              style={{ textAlign: 'left', padding: '10px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, cursor: answered ? 'default' : 'pointer', border: `2px solid ${showCorrect ? '#22c55e' : showWrong ? '#ef4444' : '#e5e7eb'}`, background: showCorrect ? '#f0fdf4' : showWrong ? '#fef2f2' : 'white', color: '#374151', transition: 'all 0.15s' }}>
              {showCorrect ? '✅ ' : showWrong ? '❌ ' : ''}{opt}
            </button>
          )
        })}
      </div>
      {answered && (
        <div style={{ marginTop: '10px', fontSize: '14px', lineHeight: '1.5', color: isCorrect ? '#166534' : '#991b1b', background: isCorrect ? '#f0fdf4' : '#fef2f2', borderRadius: '10px', padding: '10px 14px' }}>
          <strong>{isCorrect ? 'Correct! ' : 'Not quite. '}</strong>{q.explanation}
        </div>
      )}
    </div>
  )
}

// ------------------------------------------------------------
// Main page
// ------------------------------------------------------------
export default function IdiomsOverTheMoonPage() {
  const [currentPage, setCurrentPage] = useState(0)
  const [speed, setSpeed] = useState(0.9)
  const [translationLang, setTranslationLang] = useState('none')
  const [audioState, setAudioState] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const blobUrlRef = useRef<string | null>(null)
  const [translations, setTranslations] = useState<Record<string, string>>({})
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const [showNotes, setShowNotes] = useState(false)
  const [selectedText, setSelectedText] = useState<string | null>(null)
  const [lookupDef, setLookupDef] = useState('')
  const [lookupTranslation, setLookupTranslation] = useState('')
  const [lookupLoading, setLookupLoading] = useState(false)

  const page = PAGES[currentPage]
  const currentLang = LANGUAGES.find(l => l.value === translationLang)
  const audioText = pageAudioText(page)

  const setT = (key: string, value: string) => setTranslations(prev => ({ ...prev, [key]: value }))
  const choose = (key: string, value: number) => setAnswers(prev => ({ ...prev, [key]: value }))
  const toggle = (key: string) => setRevealed(prev => ({ ...prev, [key]: !prev[key] }))
  const resetPage = () => {
    setAnswers(prev => {
      const next: Record<string, number> = {}
      Object.keys(prev).forEach(k => { if (!k.startsWith(`${currentPage}-`)) next[k] = prev[k] })
      return next
    })
  }

  const stopAudio = () => {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current.onended = null; audioRef.current = null }
    if (blobUrlRef.current) { URL.revokeObjectURL(blobUrlRef.current); blobUrlRef.current = null }
    setAudioState('idle')
  }

  // Stop audio and reset view on page change
  useEffect(() => {
    stopAudio()
    setShowNotes(false)
    setSelectedText(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage])

  useEffect(() => { if (audioRef.current) audioRef.current.playbackRate = speed }, [speed])

  const handlePageAudio = async () => {
    if (audioState === 'playing' && audioRef.current) { audioRef.current.pause(); setAudioState('paused'); return }
    if (audioState === 'paused' && audioRef.current) { audioRef.current.play(); setAudioState('playing'); return }
    stopAudio()
    setAudioState('loading')
    try {
      const res = await fetch('/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: audioText }) })
      if (!res.ok) { setAudioState('idle'); return }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      blobUrlRef.current = url
      const audio = new Audio(url)
      audio.playbackRate = speed
      audio.onended = () => { setAudioState('idle') }
      audioRef.current = audio
      await audio.play()
      setAudioState('playing')
    } catch { setAudioState('idle') }
  }

  // Highlight-to-lookup
  useEffect(() => {
    const handleSelection = () => {
      const sel = window.getSelection()
      if (!sel) return
      const text = sel.toString().trim().replace(/\s+/g, ' ')
      if (!text || text.split(' ').length > 6) return
      const anchor = sel.anchorNode?.parentElement
      if (!anchor?.closest('[data-passage]')) return
      handleLookup(text)
    }
    document.addEventListener('mouseup', handleSelection)
    document.addEventListener('touchend', handleSelection)
    return () => { document.removeEventListener('mouseup', handleSelection); document.removeEventListener('touchend', handleSelection) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [translationLang])

  const handleLookup = async (text: string) => {
    if (!text || text.length < 2) return
    setSelectedText(text); setLookupDef(''); setLookupTranslation(''); setLookupLoading(true)
    if (typeof window !== 'undefined') { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = 0.85; window.speechSynthesis.speak(u) }
    const isPhrase = text.includes(' ')
    try {
      if (translationLang === 'none') {
        const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: isPhrase ? 'You are an English dictionary for B1 learners. If the phrase is an idiom, explain the idiomatic meaning. Respond with ONLY one sentence (max 20 words). No extra text.' : 'You are an English dictionary for B1 learners. Respond with ONLY one sentence (max 15 words) defining this word. No extra text.', messages: [{ role: 'user', content: isPhrase ? `What does "${text}" mean?` : `Define: "${text}"` }] }) })
        const data = await res.json(); setLookupDef(data.content || 'No definition found.')
      } else {
        const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: `You are a language learning assistant for B1 English students. If the text is an idiom, explain the idiomatic meaning. Respond ONLY with valid JSON (no markdown, no backticks): {"definition": "one simple English sentence max 15 words", "translation": "the meaning in ${translationLang}, max 25 words"}`, messages: [{ role: 'user', content: `Word or phrase: "${text}"` }] }) })
        const data = await res.json()
        try { const parsed = JSON.parse(data.content); setLookupDef(parsed.definition || 'No definition found.'); setLookupTranslation(parsed.translation || '') }
        catch { setLookupDef(data.content || 'No definition found.'); setLookupTranslation('') }
      }
    } catch { setLookupDef('Could not load definition.') }
    setLookupLoading(false)
  }

  const goNext = () => { if (currentPage < PAGES.length - 1) setCurrentPage(currentPage + 1) }
  const goPrev = () => { if (currentPage > 0) setCurrentPage(currentPage - 1) }

  // Score helpers for quiz-type pages
  const quizStats = (count: number, isCorrect: (i: number) => boolean) => {
    let answered = 0, correct = 0
    for (let i = 0; i < count; i++) {
      const a = answers[`${currentPage}-${i}`]
      if (a !== undefined) { answered++; if (isCorrect(i)) correct++ }
    }
    return { answered, correct }
  }

  const sectionTitle = (icon: string, label: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0 28px 14px' }}>
      <span style={{ fontSize: '16px' }}>{icon}</span>
      <span style={{ color: COLOR, fontWeight: 'bold', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</span>
    </div>
  )

  // ---------------- Page renderers ----------------
  const renderStory = () => (
    <>
      <div style={{ margin: '0 28px 16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(page.characters || []).map(c => (
          <div key={c.name} style={{ background: COLORS.pale, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '20px' }}>{c.emoji}</span>
            <span style={{ fontWeight: 800, color: COLORS.dark, fontSize: '13px' }}>{c.name}</span>
            <span style={{ color: '#6b7280', fontSize: '12px' }}>{c.from}</span>
          </div>
        ))}
      </div>
      <div data-passage="true" style={{ margin: '0 28px 24px', display: 'flex', flexDirection: 'column', gap: '12px', userSelect: 'text' }}>
        {(page.dialogue || []).map((line, i) => {
          const ch = CHARACTERS.find(c => c.name === line.speaker)
          const isTeacher = line.speaker === 'Emma'
          return (
            <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '26px', flexShrink: 0, width: '34px', textAlign: 'center' }}>{ch?.emoji}</div>
              <div style={{ flex: 1, background: isTeacher ? '#f9fafb' : 'white', border: '1px solid #e5e7eb', borderRadius: '4px 14px 14px 14px', padding: '10px 14px' }}>
                <div style={{ fontWeight: 800, color: COLOR, fontSize: '12px', marginBottom: '3px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {line.speaker}
                  <ShortListenBtn text={line.text.replace(/\*\*/g, '')} />
                  <TranslateBtn text={line.text.replace(/\*\*/g, '')} type="message" lang={translationLang} onTranslated={t => setT(`${currentPage}-line-${i}`, t)} />
                </div>
                <div style={{ color: '#374151', fontSize: '16px', lineHeight: '1.7', fontFamily: 'Georgia, serif' }}>{renderIdioms(line.text)}</div>
                <TranslationBox text={translations[`${currentPage}-line-${i}`]} label={currentLang?.label} />
              </div>
            </div>
          )
        })}
      </div>
    </>
  )

  const renderQuizPage = () => {
    const qs = page.quiz || []
    const { answered, correct } = quizStats(qs.length, i => answers[`${currentPage}-${i}`] === qs[i].answer)
    return (
      <>
        <ScoreBar correct={correct} answered={answered} total={qs.length} />
        <div style={{ margin: '0 28px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {qs.map((q, i) => (
            <QuizItem key={i} num={i + 1} q={q} chosen={answers[`${currentPage}-${i}`]} onChoose={v => choose(`${currentPage}-${i}`, v)} />
          ))}
        </div>
        {answered > 0 && (
          <div style={{ margin: '0 28px 24px', textAlign: 'center' }}>
            <button onClick={resetPage} style={{ background: 'white', color: COLOR, border: `2px solid ${COLOR}`, padding: '8px 20px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>🔄 Try again</button>
          </div>
        )}
      </>
    )
  }

  const renderMeet = () => (
    <div style={{ margin: '0 28px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {(page.idioms || []).map((idm, i) => {
        const r = RATING[idm.rating]
        return (
          <div key={i} style={{ border: `1px solid ${COLORS.border}`, borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ background: `linear-gradient(135deg, ${COLORS.dark}, ${COLOR})`, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '13px' }}>{i + 1}</span>
              <span style={{ color: 'white', fontWeight: 900, fontSize: '19px', flex: 1 }}>{idm.idiom}</span>
              <ShortListenBtn text={idm.idiom} />
            </div>
            <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <span title={r.desc} style={{ background: r.bg, color: r.color, border: `1px solid ${r.border}`, padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 800 }}>{r.label}</span>
                <span style={{ background: '#f3f4f6', color: '#374151', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>🎚️ {idm.register}</span>
                <span style={{ background: '#f3f4f6', color: '#374151', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>🗺️ {idm.region}</span>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ color: COLOR, fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Meaning</span>
                  <TranslateBtn text={`Idiom: "${idm.idiom}". Meaning: ${idm.meaning}`} type="word" lang={translationLang} onTranslated={t => setT(`${currentPage}-meaning-${i}`, t)} />
                </div>
                <div data-passage="true" style={{ color: '#1a1a2e', fontSize: '15px', fontWeight: 600, lineHeight: '1.5' }}>{idm.meaning}</div>
                <TranslationBox text={translations[`${currentPage}-meaning-${i}`]} label={currentLang?.label} />
              </div>
              <div>
                <div style={{ color: COLOR, fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>📜 Where does it come from?</div>
                <div data-passage="true" style={{ color: '#4b5563', fontSize: '14px', lineHeight: '1.6' }}>{idm.origin}</div>
              </div>
              <div>
                <div style={{ color: COLOR, fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>💬 Examples</div>
                {idm.examples.map((ex, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <ShortListenBtn text={ex} />
                    <span data-passage="true" style={{ color: '#374151', fontSize: '14px', lineHeight: '1.6', fontStyle: 'italic' }}>{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )

  const renderWorld = () => (
    <>
      <div style={{ margin: '0 28px 16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(Object.keys(MATCH) as Array<keyof typeof MATCH>).map(k => (
          <span key={k} style={{ background: MATCH[k].bg, color: MATCH[k].color, padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 800 }}>{MATCH[k].label}</span>
        ))}
      </div>
      <div style={{ margin: '0 28px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {(page.world || []).map((w, i) => (
          <div key={i} style={{ border: `1px solid ${COLORS.border}`, borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ background: COLORS.pale, padding: '12px 18px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: COLORS.dark, fontWeight: 900, fontSize: '17px' }}>🇬🇧 {w.idiom}</span>
              <ShortListenBtn text={w.idiom} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {w.versions.map((v, j) => {
                const m = MATCH[v.match]
                return (
                  <div key={j} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 18px', borderBottom: j < w.versions.length - 1 ? '1px solid #f3f4f6' : 'none', flexWrap: 'wrap' }}>
                    <div style={{ minWidth: '110px', fontSize: '13px', fontWeight: 700, color: '#6b7280' }}>{v.flag} {v.lang}</div>
                    <div style={{ flex: 1, minWidth: '180px' }}>
                      <div dir={v.rtl ? 'rtl' : 'ltr'} style={{ fontSize: '18px', color: '#1a1a2e', fontWeight: 700, textAlign: v.rtl ? 'right' : 'left' }}>{v.text}</div>
                      {v.reading && <div style={{ fontSize: '13px', color: COLOR, fontStyle: 'italic' }}>{v.reading}</div>}
                      <div style={{ fontSize: '13px', color: '#6b7280' }}>Word for word: &ldquo;{v.literal}&rdquo;</div>
                    </div>
                    <span style={{ background: m.bg, color: m.color, padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, flexShrink: 0 }}>{m.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      {page.worldPrompt && (
        <div style={{ margin: '0 28px 24px', background: COLORS.dark, borderRadius: '16px', padding: '18px 20px' }}>
          <div style={{ color: COLORS.border, fontWeight: 800, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>🗣️ Your turn</div>
          <p data-passage="true" style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', lineHeight: '1.6', margin: '0 0 12px' }}>{page.worldPrompt}</p>
          <button onClick={() => toggle(`${currentPage}-world-model`)} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '8px 16px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>
            {revealed[`${currentPage}-world-model`] ? '🙈 Hide model answer' : '👀 Show model answer'}
          </button>
          {revealed[`${currentPage}-world-model`] && (
            <div style={{ marginTop: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', padding: '12px 14px', color: 'rgba(255,255,255,0.92)', fontSize: '14px', lineHeight: '1.6', fontStyle: 'italic', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <ShortListenBtn text={page.worldModel || ''} />
              <span>{page.worldModel}</span>
            </div>
          )}
        </div>
      )}
    </>
  )

  const renderNatural = () => {
    const qs = page.natural || []
    const { answered, correct } = quizStats(qs.length, i => (answers[`${currentPage}-${i}`] === 1) === qs[i].natural)
    return (
      <>
        <ScoreBar correct={correct} answered={answered} total={qs.length} />
        <div style={{ margin: '0 28px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {qs.map((q, i) => {
            const key = `${currentPage}-${i}`
            const a = answers[key]
            const done = a !== undefined
            const right = done && (a === 1) === q.natural
            return (
              <div key={i} style={{ background: 'white', border: `1px solid ${done ? (right ? '#86efac' : '#fca5a5') : '#e5e7eb'}`, borderRadius: '14px', padding: '14px 16px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div style={{ background: COLOR, color: 'white', minWidth: '26px', height: '26px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '12px' }}>{i + 1}</div>
                  <div data-passage="true" style={{ flex: 1, color: '#1a1a2e', fontSize: '16px', lineHeight: '1.5', fontFamily: 'Georgia, serif' }}>{q.sentence}</div>
                  <ShortListenBtn text={q.sentence} />
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[{ v: 1, label: '👍 Natural' }, { v: 0, label: '👎 Not natural' }].map(opt => {
                    const picked = a === opt.v
                    const isAnswer = (opt.v === 1) === q.natural
                    return (
                      <button key={opt.v} onClick={() => !done && choose(key, opt.v)} disabled={done}
                        style={{ flex: 1, minWidth: '130px', padding: '9px 14px', borderRadius: '10px', fontSize: '14px', fontWeight: 700, cursor: done ? 'default' : 'pointer', border: `2px solid ${done && isAnswer ? '#22c55e' : done && picked ? '#ef4444' : '#e5e7eb'}`, background: done && isAnswer ? '#f0fdf4' : done && picked ? '#fef2f2' : 'white', color: '#374151' }}>
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
                {done && (
                  <div style={{ marginTop: '10px', fontSize: '14px', lineHeight: '1.5', color: right ? '#166534' : '#991b1b', background: right ? '#f0fdf4' : '#fef2f2', borderRadius: '10px', padding: '10px 14px' }}>
                    <strong>{right ? 'Correct! ' : 'Not quite. '}</strong>{q.explanation}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        {answered > 0 && (
          <div style={{ margin: '0 28px 24px', textAlign: 'center' }}>
            <button onClick={resetPage} style={{ background: 'white', color: COLOR, border: `2px solid ${COLOR}`, padding: '8px 20px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>🔄 Try again</button>
          </div>
        )}
      </>
    )
  }

  const renderSpeaking = () => (
    <>
      {sectionTitle('💬', 'Talk About It')}
      <div style={{ margin: '0 28px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {(page.questions || []).map((q, i) => {
          const key = `${currentPage}-q-${i}`
          return (
            <div key={i} style={{ background: COLORS.dark, borderRadius: '14px', padding: '14px 16px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{ background: COLOR, color: 'white', minWidth: '26px', height: '26px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '12px' }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <p data-passage="true" style={{ color: 'rgba(255,255,255,0.92)', fontSize: '15px', lineHeight: '1.6', margin: '0 0 8px' }}>{q.q}</p>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <TranslateBtn text={q.q} type="question" lang={translationLang} onTranslated={t => setT(`${key}-t`, t)} />
                    <button onClick={() => toggle(key)} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: '8px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>
                      {revealed[key] ? '🙈 Hide model answer' : '👀 Show model answer'}
                    </button>
                  </div>
                  {translations[`${key}-t`] && <div style={{ marginTop: '8px', background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', borderRadius: '10px', padding: '8px 12px', color: 'rgba(255,255,255,0.9)', fontSize: '14px' }}>{translations[`${key}-t`]}</div>}
                  {revealed[key] && (
                    <div style={{ marginTop: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px 12px', color: 'rgba(255,255,255,0.92)', fontSize: '14px', lineHeight: '1.6', fontStyle: 'italic', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                      <ShortListenBtn text={q.model} />
                      <span>{q.model}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <div style={{ margin: '0 28px 24px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '12px 16px', fontSize: '14px', color: '#92400e', lineHeight: '1.5' }}>
        💡 <strong>Studying alone?</strong> Answer each question out loud first. Record yourself on your phone, then listen and compare with the model answer. Did you use the idiom correctly?
      </div>
    </>
  )

  const renderReview = () => {
    const qs = page.quiz || []
    const { answered, correct } = quizStats(qs.length, i => answers[`${currentPage}-${i}`] === qs[i].answer)
    return (
      <>
        <div style={{ margin: '0 28px 20px', display: 'flex', justifyContent: 'center' }}>
          <Link href={COURSE_HREF} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: COLOR, color: 'white', padding: '12px 24px', borderRadius: '12px', fontWeight: 800, fontSize: '15px', textDecoration: 'none', boxShadow: `0 4px 14px ${COLOR}40` }}>
            📚 Back to all Idioms lessons
          </Link>
        </div>
        {renderQuizPage()}
        {answered === qs.length && (
          <div style={{ margin: '0 28px 24px', borderRadius: '18px', overflow: 'hidden', border: `2px solid ${COLOR}` }}>
            <div style={{ background: `linear-gradient(135deg, ${COLORS.dark}, ${COLOR})`, padding: '18px 20px', color: 'white' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.8 }}>{COURSE_NAME} · Lesson {LESSON_NUMBER}</div>
              <div style={{ fontSize: '22px', fontWeight: 900, marginTop: '4px' }}>{LESSON_EMOJI} {LESSON_TITLE} — Complete!</div>
              <div style={{ fontSize: '15px', marginTop: '4px' }}>Your score: <strong>{correct} / {qs.length}</strong></div>
            </div>
            <div style={{ padding: '14px 20px', background: 'white' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Idioms you learned today 📸 Screenshot this card!</div>
              {IDIOMS.map(idm => (
                <div key={idm.idiom} style={{ display: 'flex', gap: '10px', padding: '6px 0', borderBottom: '1px solid #f3f4f6', fontSize: '14px', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, color: COLORS.dark, minWidth: '190px' }}>{idm.idiom}</span>
                  <span style={{ color: '#4b5563', flex: 1 }}>{idm.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {answered === qs.length && (
          <div style={{ margin: '0 28px 24px', display: 'flex', justifyContent: 'center' }}>
            <Link href={COURSE_HREF} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'white', color: COLOR, border: `2px solid ${COLOR}`, padding: '10px 22px', borderRadius: '12px', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
              📚 Back to all Idioms lessons
            </Link>
          </div>
        )}
      </>
    )
  }

  const renderPage = () => {
    switch (page.type) {
      case 'story': return renderStory()
      case 'guess': return renderQuizPage()
      case 'meet': return renderMeet()
      case 'world': return renderWorld()
      case 'natural': return renderNatural()
      case 'gap': return renderQuizPage()
      case 'speaking': return renderSpeaking()
      case 'review': return renderReview()
      default: return null
    }
  }

  return (
    <main style={{ background: '#f4f6fa', minHeight: '100vh', paddingBottom: '100px' }}>
      <style>{`@keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>

      {/* HEADER */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.main} 60%, ${COLORS.light} 100%)`, padding: '40px 24px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <Link href={COURSE_HREF} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '16px' }}>← {COURSE_NAME}</Link>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '64px', flexShrink: 0 }}>{LESSON_EMOJI}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: 600, padding: '4px 12px', borderRadius: '20px' }}>Lesson {LESSON_NUMBER} of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: 600, padding: '4px 12px', borderRadius: '20px' }}>{IDIOMS.length} idioms</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: 600, padding: '4px 12px', borderRadius: '20px' }}>45–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>{LESSON_TITLE}</h1>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>{LESSON_SUBTITLE}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
            {['📖 Story & audio', '✅ Self-check quizzes', '🌍 Your language\'s version', '👩‍🏫 Teacher notes', '✍️ Highlight any text', '🔊 Pause & resume'].map(f => (
              <span key={f} style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '20px', color: 'rgba(255,255,255,0.85)', fontSize: '11px', fontWeight: 600 }}>{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTROLS BAR */}
      <section style={{ background: 'white', borderBottom: '1px solid #eee', padding: '12px 24px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ color: '#888', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>🔊 Speed:</span>
            {SPEEDS.map(s => (
              <button key={s.value} onClick={() => setSpeed(s.value)} style={{ padding: '3px 10px', borderRadius: '20px', border: '2px solid', borderColor: speed === s.value ? COLOR : '#e5e7eb', background: speed === s.value ? COLOR : 'white', color: speed === s.value ? 'white' : '#555', fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}>{s.label}</button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#888', fontSize: '11px', fontWeight: 700 }}>🌍</span>
            <select value={translationLang} onChange={e => { setTranslationLang(e.target.value); setTranslations({}) }} style={{ padding: '4px 10px', borderRadius: '20px', border: '2px solid', borderColor: translationLang !== 'none' ? COLOR : '#e5e7eb', background: translationLang !== 'none' ? COLORS.pale : 'white', color: translationLang !== 'none' ? COLORS.dark : '#555', fontWeight: 700, fontSize: '11px', cursor: 'pointer', outline: 'none' }}>
              {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* PAGE PROGRESS */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
          {PAGES.map((_, i) => (
            <div key={i} onClick={() => setCurrentPage(i)} style={{ flex: 1, height: '6px', borderRadius: '3px', background: i <= currentPage ? COLOR : '#e5e7eb', cursor: 'pointer', transition: 'background 0.3s' }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Page {currentPage + 1} of {PAGES.length}</span>
          <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>{page.emoji} {page.title}</span>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '16px 24px' }}>
        <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>

          {/* Page title */}
          <div style={{ background: `linear-gradient(135deg, ${COLOR}22, ${COLOR}08)`, borderLeft: `5px solid ${COLOR}`, padding: '20px 24px', display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '36px', flexShrink: 0 }}>{page.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLOR, fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>Page {currentPage + 1}</div>
              <h2 style={{ color: '#1a1a2e', fontSize: '20px', fontWeight: 'bold', margin: 0 }}>{page.title}</h2>
            </div>
            {audioText && (
              <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                <button onClick={handlePageAudio} style={{ background: audioState === 'playing' ? '#ef4444' : audioState === 'paused' ? '#f59e0b' : COLOR, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', minWidth: '120px' }}>
                  {audioState === 'loading' ? '⏳ Loading...' : audioState === 'playing' ? '⏸ Pause' : audioState === 'paused' ? '▶ Resume' : '▶ Listen'}
                </button>
                {audioState !== 'idle' && audioState !== 'loading' && (
                  <button onClick={stopAudio} style={{ background: 'white', color: '#6b7280', border: '2px solid #e5e7eb', padding: '8px 12px', borderRadius: '10px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>⏹ Stop</button>
                )}
              </div>
            )}
          </div>

          {/* Intro */}
          <div style={{ padding: '18px 28px 16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <p data-passage="true" style={{ color: '#4b5563', fontSize: '15px', lineHeight: '1.7', margin: 0, flex: 1 }}>{page.intro}</p>
            <TranslateBtn text={page.intro} type="message" lang={translationLang} onTranslated={t => setT(`${currentPage}-intro`, t)} />
          </div>
          {translations[`${currentPage}-intro`] && <div style={{ margin: '-8px 28px 16px' }}><TranslationBox text={translations[`${currentPage}-intro`]} label={currentLang?.label} /></div>}

          {/* Highlight tip */}
          <div style={{ background: COLORS.pale, padding: '8px 28px', borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, marginBottom: '20px' }}>
            <span style={{ color: COLORS.dark, fontSize: '12px', fontWeight: 600 }}>✍️ Highlight any word or phrase to hear it and see its meaning{translationLang !== 'none' && <span style={{ color: COLOR }}> + {currentLang?.label} translation</span>}</span>
          </div>

          {renderPage()}

          {/* Teacher notes */}
          <div style={{ borderTop: '1px dashed #e5e7eb', padding: '12px 28px 18px' }}>
            <button onClick={() => setShowNotes(!showNotes)} style={{ background: 'none', border: 'none', color: '#9ca3af', fontWeight: 700, fontSize: '13px', cursor: 'pointer', padding: 0 }}>
              👩‍🏫 Teacher notes {showNotes ? '▲' : '▼'}
            </button>
            {showNotes && (
              <ul style={{ margin: '10px 0 0', paddingLeft: '20px', color: '#4b5563', fontSize: '14px', lineHeight: '1.7' }}>
                {page.teacherNotes.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* NAVIGATION BAR */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #e5e7eb', padding: '12px 24px', zIndex: 150, boxShadow: '0 -4px 16px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <button onClick={goPrev} disabled={currentPage === 0} style={{ background: currentPage === 0 ? '#f3f4f6' : COLOR, color: currentPage === 0 ? '#d1d5db' : 'white', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: 700, fontSize: '14px', cursor: currentPage === 0 ? 'not-allowed' : 'pointer', minWidth: '110px' }}>← Previous</button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#374151' }}>Page {currentPage + 1} of {PAGES.length}</div>
            <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>{page.title}</div>
          </div>
          {currentPage === PAGES.length - 1 ? (
            <Link href={COURSE_HREF} style={{ background: COLOR, color: 'white', padding: '12px 20px', borderRadius: '12px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', minWidth: '110px', textAlign: 'center' }}>Finish ✓</Link>
          ) : (
            <button onClick={goNext} style={{ background: COLOR, color: 'white', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', minWidth: '110px' }}>Next →</button>
          )}
        </div>
      </div>

      {/* WORD LOOKUP POPUP */}
      {selectedText && (
        <div style={{ position: 'fixed', bottom: '80px', left: 0, right: 0, zIndex: 200, animation: 'slideUp 0.25s ease' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '16px 20px', boxShadow: '0 -8px 32px rgba(0,0,0,0.15)', border: `2px solid ${COLORS.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '18px', fontWeight: 900, color: '#1a1a2e', fontFamily: 'Georgia, serif' }}>&ldquo;{selectedText}&rdquo;</span>
                  <ShortListenBtn text={selectedText} />
                </div>
                <button onClick={() => setSelectedText(null)} style={{ background: '#f3f4f6', border: 'none', width: '28px', height: '28px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', color: '#6b7280', flexShrink: 0 }}>✕</button>
              </div>
              {lookupLoading ? (
                <div style={{ background: COLORS.pale, borderRadius: '10px', padding: '12px 16px', border: `1px solid ${COLORS.border}`, color: '#9ca3af', fontSize: '14px' }}>Looking up...</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ background: COLORS.pale, borderRadius: '10px', padding: '12px 16px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.dark, fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>📖 Definition</div>
                    <span style={{ color: '#374151', fontSize: '15px', lineHeight: '1.5' }}>{lookupDef}</span>
                  </div>
                  {translationLang !== 'none' && lookupTranslation && (
                    <div style={{ background: COLORS.pale, borderRadius: '10px', padding: '12px 16px', border: `1px solid ${COLOR}60` }}>
                      <div style={{ color: COLOR, fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>{currentLang?.label}</div>
                      <span style={{ color: '#374151', fontSize: '15px', lineHeight: '1.5' }}>{lookupTranslation}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
