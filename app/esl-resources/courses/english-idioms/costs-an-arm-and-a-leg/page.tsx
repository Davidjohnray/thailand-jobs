'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

// ============================================================
// English Idioms in Real Life — Lesson 4: Costs an Arm and a Leg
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
const LESSON_NUMBER = 4
const LESSON_TITLE = 'Costs an Arm and a Leg'
const LESSON_SUBTITLE = 'Idioms about money, spending and saving'
const LESSON_EMOJI = '💸'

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
  { name: 'Lucas', emoji: '🧑🏽', from: 'Brazil' },
  { name: 'Yuki', emoji: '👩🏻', from: 'Japan' },
  { name: 'Omar', emoji: '👨🏽', from: 'Saudi Arabia' },
]

const IDIOMS: IdiomCard[] = [
  {
    idiom: 'cost an arm and a leg',
    meaning: 'To be extremely expensive.',
    origin: 'A popular story says that in the past, painters charged more for portraits that showed a person\'s arms and legs. It\'s a fun story — but there is no evidence for it! The expression actually appeared in American English in the 1940s, probably as a dramatic way to say that something costs a painful amount.',
    rating: 'use',
    register: 'Casual — great in everyday conversation',
    region: 'UK & US',
    examples: [
      'I love that car, but it costs an arm and a leg.',
      'Fixing my phone screen cost me an arm and a leg.',
    ],
  },
  {
    idiom: 'break the bank',
    meaning: 'To cost too much money; to use all the money you have. Very often negative: "It won\'t break the bank."',
    origin: 'It comes from gambling in the 1800s. In a casino, "the bank" is the money the casino uses to pay winners. If a player won more money than the casino had, they "broke the bank"! Today, we use it to talk about our own money.',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'A small birthday present won\'t break the bank.',
      'We want a nice holiday, but we don\'t want to break the bank.',
    ],
  },
  {
    idiom: 'a rip-off',
    meaning: 'Something that costs much more than it should; an unfair price.',
    origin: '"To rip someone off" was American slang in the 1960s and 70s, meaning to steal from someone or cheat them. "A rip-off" is the noun — a price so unfair it feels like stealing.',
    rating: 'use',
    register: 'Casual — can sound rude if you say it to a seller',
    region: 'UK & US',
    examples: [
      '£10 for a bottle of water? That\'s a rip-off!',
      'The taxi driver ripped us off — he took the longest route.',
    ],
  },
  {
    idiom: 'tighten your belt',
    meaning: 'To spend less money than usual because you have less of it.',
    origin: 'When people had little money for food, they ate less and became thinner — so they had to tighten their belts to keep their trousers up! The expression became very common during hard economic times in the 20th century.',
    rating: 'use',
    register: 'Neutral — used by families, companies, and even governments',
    region: 'UK & US',
    examples: [
      'After buying the house, we had to tighten our belts for a year.',
      'The company is tightening its belt — no more free lunches!',
    ],
  },
  {
    idiom: 'save for a rainy day',
    meaning: 'To save money for a time in the future when you might need it.',
    origin: 'In the past, many people worked outside, on farms or in building. When it rained, they could not work — and they did not get paid. So they needed to save money for rainy days. People have used this idea in English since the 1500s.',
    rating: 'use',
    register: 'Neutral — OK in all situations',
    region: 'UK & US',
    examples: [
      'I try to save a little every month for a rainy day.',
      'My grandmother always kept some money for a rainy day.',
    ],
  },
  {
    idiom: 'money doesn\'t grow on trees',
    meaning: 'Money is limited and must be earned, so you should not waste it.',
    origin: 'Parents in English-speaking countries have said this to their children for over a hundred years — usually when a child asks for something expensive! If money grew on trees, we could just pick it like fruit.',
    rating: 'use',
    register: 'Casual — often said by parents to children',
    region: 'UK & US',
    examples: [
      'No, you can\'t have a new phone. Money doesn\'t grow on trees!',
      'Stop buying coffee every day — money doesn\'t grow on trees.',
    ],
  },
  {
    idiom: 'splash out (on something)',
    meaning: 'To spend a lot of money on something special, usually for fun or a celebration.',
    origin: 'Imagine throwing water everywhere — that is a "splash"! Splashing out means spending money freely and happily, without worrying too much. It is especially common in British English.',
    rating: 'use',
    register: 'Casual — friendly conversation',
    region: 'Mainly UK (Americans often say "splurge")',
    examples: [
      'It was our anniversary, so we splashed out on a fancy dinner.',
      'I don\'t usually spend much, but I splashed out on these shoes.',
    ],
  },
]

const PAGES: Page[] = [
  // ---------------- PAGE 1: STORY ----------------
  {
    type: 'story',
    title: 'The Story: Planning a Surprise',
    emoji: '📖',
    intro: 'Sofia has finished her big exam, and it\'s her birthday on Saturday. Lucas, Yuki and Omar meet in secret to plan a surprise for her. But London is expensive, and they are students... Read and listen. Can you find the 7 new idioms in purple? Look out for 2 idioms from earlier lessons too!',
    characters: CHARACTERS,
    dialogue: [
      { speaker: 'Lucas', text: 'OK, Sofia\'s birthday is on Saturday. Let\'s take her somewhere special to celebrate!' },
      { speaker: 'Omar', text: 'How about the new restaurant by the river? Everyone says it\'s amazing.' },
      { speaker: 'Yuki', text: 'I looked at the menu online. It **costs an arm and a leg** — eighty pounds per person!' },
      { speaker: 'Lucas', text: 'Eighty pounds? For dinner? That\'s **a rip-off**!' },
      { speaker: 'Omar', text: 'Don\'t worry about the money. My new company gave me a welcome bonus, so I can **splash out** a little.' },
      { speaker: 'Yuki', text: 'That\'s really kind, Omar, but we don\'t need to **break the bank**. Sofia loves simple food and being outside.' },
      { speaker: 'Lucas', text: 'Good, because I have to **tighten my belt** this month. My rent went up again!' },
      { speaker: 'Yuki', text: 'Me too. And I\'m trying to **save for a rainy day**. My mother always says, "**Money doesn\'t grow on trees**!"' },
      { speaker: 'Omar', text: 'Ha! My mother says exactly the same thing in Arabic. OK, so what\'s the plan?' },
      { speaker: 'Yuki', text: 'A picnic in the park! We can buy tacos from the market — Sofia says they taste like home — and I\'ll bake a cake.' },
      { speaker: 'Omar', text: 'Perfect. And I\'ll buy some balloons and flowers. That won\'t break the bank.' },
      { speaker: 'Lucas', text: 'Great. But remember — it\'s a surprise. Nobody spill the beans!' },
      { speaker: 'Yuki', text: 'Don\'t worry. She\'ll be over the moon!' },
    ],
    teacherNotes: [
      'Warm-up (3 min): Ask "What is the most expensive thing you have ever bought? Was it worth it?"',
      'First read (5 min): The student reads or listens and counts the purple idioms (answer: 7). Note: "break the bank" appears twice!',
      'Recycling check: ask the student to find the 2 idioms from earlier lessons that are NOT in purple (answer: "spill the beans" from Lesson 2 and "over the moon" from Lesson 3).',
      'Read aloud (5–8 min): Teacher and student take turns reading the parts. With one student, the student reads Yuki and Lucas.',
      'Culture check: Ask "In your country, how do friends celebrate a birthday without spending too much money?"',
    ],
  },
  // ---------------- PAGE 2: GUESS FIRST ----------------
  {
    type: 'guess',
    title: 'Guess First',
    emoji: '🤔',
    intro: 'Before you learn the meanings, try to guess them from the story. Choose an answer — you will see immediately if you are right.',
    quiz: [
      { context: 'I looked at the menu online. It costs an arm and a leg — eighty pounds per person!', prompt: 'What does "costs an arm and a leg" mean?', options: ['It is very expensive', 'It is dangerous', 'It is far away'], answer: 0, explanation: 'Eighty pounds for dinner is a lot! "Costs an arm and a leg" = extremely expensive.' },
      { context: 'Eighty pounds? For dinner? That\'s a rip-off!', prompt: 'What is Lucas saying about the price?', options: ['It is a good deal', 'It is unfair — too expensive', 'It includes a free drink'], answer: 1, explanation: 'Lucas thinks the price is much too high. "A rip-off" = an unfair, too-high price.' },
      { context: 'My new company gave me a welcome bonus, so I can splash out a little.', prompt: 'What does "splash out" mean?', options: ['Go swimming', 'Save money carefully', 'Spend money on something special'], answer: 2, explanation: 'Omar has extra money and wants to spend it on the celebration. "Splash out" = spend a lot on something special.' },
      { context: 'We don\'t need to break the bank. Sofia loves simple food.', prompt: 'What does Yuki mean?', options: ['We don\'t need to spend too much money', 'We need to go to the bank', 'We need a bigger restaurant'], answer: 0, explanation: 'A simple celebration is fine. "Break the bank" = cost too much.' },
      { context: 'I have to tighten my belt this month. My rent went up again!', prompt: 'What does Lucas need to do?', options: ['Buy new clothes', 'Spend less money', 'Eat more food'], answer: 1, explanation: 'His rent is higher, so he has less money. "Tighten your belt" = spend less.' },
      { context: 'I\'m trying to save for a rainy day.', prompt: 'What is Yuki doing?', options: ['Buying an umbrella', 'Planning a holiday', 'Saving money for a difficult time in the future'], answer: 2, explanation: '"A rainy day" = a future time when you might need money.' },
      { context: 'My mother always says, "Money doesn\'t grow on trees!"', prompt: 'What does her mother mean?', options: ['Don\'t waste money — it\'s hard to get', 'Plant more trees', 'Money is not important'], answer: 0, explanation: '"Money doesn\'t grow on trees" = money is limited, so be careful with it.' },
    ],
    teacherNotes: [
      'Let the student answer every question before helping. Ask "Which words helped you guess?"',
      'Point out the opposites: "splash out" (spend a lot) vs "tighten your belt" (spend less).',
      'Extension: Ask "What did your parents say about money when you were a child?"',
    ],
  },
  // ---------------- PAGE 3: MEET THE IDIOMS ----------------
  {
    type: 'meet',
    title: 'Meet the Idioms',
    emoji: '💡',
    intro: 'Here are the 7 money idioms from the story. Some are about spending, some about saving, and one is a warning from parents everywhere! Look at the 🎚️ notes — one idiom can sound rude in the wrong situation. Tap 🔊 to hear them.',
    idioms: IDIOMS,
    teacherNotes: [
      'Group the idioms with the student: EXPENSIVE (cost an arm and a leg, a rip-off, break the bank), SPENDING (splash out), SAVING (tighten your belt, save for a rainy day, money doesn\'t grow on trees).',
      'Myth-busting: the "portrait painters" story for "cost an arm and a leg" is popular but has no evidence.',
      'Register: "a rip-off" is fine with friends, but saying it to a shop owner or waiter sounds rude.',
      'Grammar: "break the bank" is usually negative — "It won\'t break the bank." "Splash out ON something."',
    ],
  },
  // ---------------- PAGE 4: YOUR LANGUAGE ----------------
  {
    type: 'world',
    title: 'Your Language\'s Version',
    emoji: '🌍',
    intro: 'Money is a universal topic — and some money idioms are almost identical around the world. Others use eyes, gold, slaughter, and gourd bowls! Find your language — is it the same, similar, or different?',
    world: [
      {
        idiom: 'tighten your belt',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'apretarse el cinturón', reading: '', literal: 'tighten your belt', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'apertar o cinto', reading: '', literal: 'tighten the belt', match: 'same' },
          { lang: 'Chinese', flag: '🇨🇳', text: '勒紧裤腰带', reading: 'lēi jǐn kù yāodài', literal: 'tighten the trouser belt', match: 'same' },
          { lang: 'Korean', flag: '🇰🇷', text: '허리띠를 졸라매다', reading: 'heoritti-reul jollamaeda', literal: 'tie the waist belt tight', match: 'same' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'شد الحزام', reading: 'shadd al-ḥizām', literal: 'tightening the belt', match: 'same', rtl: true },
          { lang: 'Japanese', flag: '🇯🇵', text: '財布の紐を締める', reading: 'saifu no himo o shimeru', literal: 'tighten the strings of your wallet', match: 'similar' },
        ],
      },
      {
        idiom: 'cost an arm and a leg',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'costar un ojo de la cara', reading: '', literal: 'cost an eye from your face', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'custar os olhos da cara', reading: '', literal: 'cost the eyes from your face', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '目が飛び出るほど高い', reading: 'me ga tobideru hodo takai', literal: 'so expensive your eyes pop out', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '눈이 튀어나올 만큼 비싸다', reading: 'nun-i twieonaol mankeum bissada', literal: 'so expensive your eyes pop out', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '天价', reading: 'tiān jià', literal: 'a sky price', match: 'different' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'بسعر الذهب', reading: 'bi-siʿr adh-dhahab', literal: 'at the price of gold', match: 'different', rtl: true },
        ],
      },
      {
        idiom: 'save for a rainy day',
        versions: [
          { lang: 'Chinese', flag: '🇨🇳', text: '未雨绸缪', reading: 'wèi yǔ chóu móu', literal: 'repair the house before it rains', match: 'similar' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'القرش الأبيض ينفع في اليوم الأسود', reading: 'al-qirsh al-abyaḍ yanfaʿ fī al-yawm al-aswad', literal: 'the white coin helps on the black day', match: 'similar', rtl: true },
          { lang: 'Spanish', flag: '🇲🇽', text: 'ahorrar para las vacas flacas', reading: '', literal: 'save for the thin cows', match: 'different' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'guardar para a época de vacas magras', reading: '', literal: 'save for the time of thin cows', match: 'different' },
          { lang: 'Japanese', flag: '🇯🇵', text: '備えあれば憂いなし', reading: 'sonae areba urei nashi', literal: 'if you are prepared, you have no worries', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '유비무환', reading: 'yubi-muhwan', literal: 'if prepared, no trouble', match: 'different' },
        ],
      },
      {
        idiom: 'a rip-off',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: '¡es un robo!', reading: '', literal: 'it\'s a robbery!', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'é um assalto!', reading: '', literal: 'it\'s a hold-up!', match: 'similar' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'هذي سرقة', reading: 'hādhī sariqa', literal: 'this is theft', match: 'similar', rtl: true },
          { lang: 'Chinese', flag: '🇨🇳', text: '被宰了', reading: 'bèi zǎi le', literal: 'I got slaughtered', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '바가지를 쓰다', reading: 'bagaji-reul sseuda', literal: 'wear the gourd bowl', match: 'different' },
          { lang: 'Japanese', flag: '🇯🇵', text: 'ぼったくり', reading: 'bottakuri', literal: 'grabbing too much (money)', match: 'different' },
        ],
      },
      {
        idiom: 'money doesn\'t grow on trees',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'el dinero no crece en los árboles', reading: '', literal: 'money doesn\'t grow on trees', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'dinheiro não dá em árvore', reading: '', literal: 'money doesn\'t grow on trees', match: 'same' },
          { lang: 'Chinese', flag: '🇨🇳', text: '钱不是大风刮来的', reading: 'qián bú shì dàfēng guā lái de', literal: 'money isn\'t blown here by a strong wind', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '땅을 파 봐라, 돈이 나오나', reading: 'ttang-eul pa bwara, don-i naona', literal: 'dig the ground — does money come out?', match: 'different' },
        ],
      },
    ],
    worldPrompt: 'Choose one idiom from this page. Explain your language\'s version in English: What do you say? What does it mean word for word? Who says it — parents, friends, the news? Which version do you like more?',
    worldModel: 'In Korean, when a shop or a taxi charges too much, we say "bagaji-reul sseotda" — "I wore the gourd bowl". A gourd bowl is a traditional bowl made from a plant. Nobody is completely sure why we say it, but everyone uses it! For example, tourists often "wear the gourd bowl" in markets. I like the Korean version more because it\'s funny.',
    teacherNotes: [
      'Notice: "tighten your belt" is almost exactly the same in Spanish, Portuguese, Chinese, Korean and Arabic! Ask: "Why do you think this idea is so universal?"',
      'Spanish/Portuguese "thin cows" comes from the story of Joseph and Pharaoh\'s dream of seven fat cows and seven thin cows — also known in the Quran (Surah Yusuf). Students from many cultures may know it.',
      'Body parts for "expensive": English uses arms and legs, Spanish and Portuguese use eyes, Japanese and Korean have eyes popping out!',
      'Ask native speakers to check the versions — is there a more common expression in their country?',
    ],
  },
  // ---------------- PAGE 5: USE IT RIGHT ----------------
  {
    type: 'natural',
    title: 'Use It Right: Natural or Not?',
    emoji: '✅',
    intro: 'Money idioms are easy to mix up — arms, legs, belts, trees, rain! Read each sentence. Would a native speaker say it? Choose Natural or Not natural. (One sentence uses an idiom from Lesson 3!)',
    natural: [
      { sentence: 'That new phone costs an arm and a leg.', natural: true, explanation: 'Perfect — a natural way to say something is very expensive.' },
      { sentence: 'The hotel cost an arm and a foot.', natural: false, explanation: 'Always "an arm and a LEG" — the words never change.' },
      { sentence: '£20 for a coffee? What a rip-off!', natural: true, explanation: 'Correct — said to a friend, this is very natural.' },
      { sentence: 'I\'m saving for a sunny day.', natural: false, explanation: 'Always a RAINY day — rain means difficult times.' },
      { sentence: 'One more coffee won\'t break the bank.', natural: true, explanation: 'Perfect — "break the bank" is very often used in the negative.' },
      { sentence: 'We\'re tightening our belts until I find a new job.', natural: true, explanation: 'Correct — "we" can tighten "our belts" together as a family.' },
      { sentence: 'Money doesn\'t grow on flowers!', natural: false, explanation: 'Always TREES: "Money doesn\'t grow on trees."' },
      { sentence: 'For our anniversary, we splashed out on a weekend in Paris.', natural: true, explanation: 'Perfect — "splash out ON something special".' },
      { sentence: 'In a small shop, to the owner: "This jacket is a rip-off!"', natural: false, explanation: 'The grammar is fine, but saying it directly to the seller sounds rude and insulting. Try: "It\'s a bit expensive for me. Is there any discount?"' },
      { sentence: 'She\'ll be over the moon when she sees the cake.', natural: true, explanation: 'Correct — "over the moon" from Lesson 3. Well remembered!' },
    ],
    teacherNotes: [
      'After each answer, ask the student to correct the unnatural sentences out loud.',
      'Discuss item 9: how do people complain politely about prices in the student\'s culture? Is bargaining normal?',
      'Grammar tip: "cost" is irregular — "It costs / It cost (past) an arm and a leg."',
      'Extra: "splurge" is the American word for "splash out".',
    ],
  },
  // ---------------- PAGE 6: FILL THE GAP ----------------
  {
    type: 'gap',
    title: 'Fill the Gap',
    emoji: '✏️',
    intro: 'Choose the best idiom for each situation. Think about the meaning AND the situation.',
    quiz: [
      { prompt: 'The concert tickets were £300 each. They ______!', options: ['cost an arm and a leg', 'saved for a rainy day', 'tightened their belts'], answer: 0, explanation: 'Extremely expensive — "cost an arm and a leg".' },
      { prompt: 'Mum, can I have a new games console? — No! ______!', options: ['It won\'t break the bank', 'Money doesn\'t grow on trees', 'Splash out'], answer: 1, explanation: 'A parent saying money is limited — "Money doesn\'t grow on trees".' },
      { prompt: 'I lost my job, so we need to ______ for a few months.', options: ['splash out', 'tighten our belts', 'break the bank'], answer: 1, explanation: 'Spend less because you have less money — "tighten our belts".' },
      { prompt: 'It\'s my 30th birthday! I\'m going to ______ on a really nice dinner.', options: ['tighten my belt', 'save for a rainy day', 'splash out'], answer: 2, explanation: 'Spend a lot on something special — "splash out".' },
      { prompt: 'The airport sold a small sandwich for £12. What ______!', options: ['a rip-off', 'a rainy day', 'a blessing in disguise'], answer: 0, explanation: 'An unfair, too-high price — "a rip-off".' },
      { prompt: 'Don\'t spend all your bonus. Keep some ______.', options: ['for an arm and a leg', 'for a rainy day', 'for the bank'], answer: 1, explanation: 'Save money for the future — "for a rainy day".' },
      { prompt: 'Let\'s have a picnic instead of going to a restaurant. It won\'t ______.', options: ['grow on trees', 'tighten our belts', 'break the bank'], answer: 2, explanation: 'Not too expensive — "won\'t break the bank".' },
    ],
    teacherNotes: [
      'Self-study: the student completes all 7 and checks their score.',
      'In class: after each answer, ask the student to make a new sentence about their own life with the same idiom.',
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
      { q: 'What is something in your city that costs an arm and a leg?', model: 'In my city, rent costs an arm and a leg. A small apartment in the centre is more than half of a normal salary. That\'s why many young people still live with their parents.' },
      { q: 'Have you ever paid for something that was a rip-off? What happened?', model: 'Yes! On holiday, I took a taxi from the airport and paid three times the normal price. The driver didn\'t use the meter. It was a total rip-off, but I didn\'t know the real price.' },
      { q: 'When did you last splash out on something? What was it?', model: 'Last month I splashed out on a really good pair of running shoes. They were expensive, but I run every day, so I think they were worth it.' },
      { q: 'What do you do when you need to tighten your belt?', model: 'When I need to tighten my belt, I stop eating at restaurants and cook at home. I also cancel streaming subscriptions that I don\'t really use.' },
      { q: 'Do you think it\'s important to save for a rainy day? How do you save?', model: 'Yes, I think it\'s very important. I put a small amount of money into a savings account every month, even if it\'s only a little. Last year my car broke down, and I was happy I had saved for a rainy day.' },
    ],
    teacherNotes: [
      'Encourage longer answers — ask follow-up questions like "Was it worth it?" or "What would you do differently?"',
      'Be sensitive: money can be a private topic. Let the student talk in general terms if they prefer.',
      'Correction focus: listen for "an arm and a foot", "a sunny day", and "splash out" without "on".',
      'Recycling: bonus question with a Lesson 3 idiom: "What would make you over the moon — what would you splash out on?"',
    ],
  },
  // ---------------- PAGE 8: REVIEW ----------------
  {
    type: 'review',
    title: 'Review Quiz',
    emoji: '🏆',
    intro: 'Let\'s see what you remember! This quiz has 6 questions about today\'s money idioms, plus 1 question from Lesson 2 and 1 question from Lesson 3.',
    quiz: [
      { prompt: 'Which idiom means "extremely expensive"?', options: ['save for a rainy day', 'cost an arm and a leg', 'tighten your belt'], answer: 1, explanation: '"Cost an arm and a leg" = extremely expensive.' },
      { prompt: 'Which two idioms are OPPOSITES?', options: ['splash out & tighten your belt', 'a rip-off & cost an arm and a leg', 'break the bank & cost an arm and a leg'], answer: 0, explanation: '"Splash out" = spend a lot. "Tighten your belt" = spend less.' },
      { prompt: 'Which sentence is correct?', options: ['A small gift won\'t break the bank.', 'A small gift won\'t break the money.', 'A small gift won\'t break the wallet.'], answer: 0, explanation: 'Always "break the BANK".' },
      { prompt: 'Where is "This is a rip-off!" NOT a good choice?', options: ['Chatting with a friend about airport prices', 'Speaking directly to a shop owner', 'Reading a review online'], answer: 1, explanation: 'Saying it to the seller sounds rude. Try "It\'s a bit expensive for me."' },
      { prompt: 'In Spanish and Portuguese, something very expensive costs...', options: ['an arm and a leg', 'the eyes of your face', 'a bag of gold'], answer: 1, explanation: 'Spanish: "costar un ojo de la cara". Portuguese: "custar os olhos da cara".' },
      { prompt: 'Which idiom is almost the SAME in Spanish, Portuguese, Chinese, Korean and Arabic?', options: ['money doesn\'t grow on trees', 'a rip-off', 'tighten your belt'], answer: 2, explanation: 'Belt-tightening is almost universal! e.g. Spanish "apretarse el cinturón", Arabic "شد الحزام".' },
      { prompt: 'From Lesson 2: "It\'s a surprise party, so please don\'t ______."', options: ['spill the beans', 'splash out', 'break the bank'], answer: 0, explanation: '"Spill the beans" = tell a secret. (Lesson 2)' },
      { prompt: 'From Lesson 3: "I\'ve got ______ before my driving test tomorrow."', options: ['a rip-off', 'butterflies in my stomach', 'a rainy day'], answer: 1, explanation: '"Butterflies in my stomach" = nervous. (Lesson 3)' },
    ],
    teacherNotes: [
      'Self-study: the student takes the quiz and screenshots the summary card.',
      'In class: do the quiz quickly, then ask the student to use each idiom in a new sentence without looking.',
      'Next lesson preview: Lesson 5 is "Under the Weather" — health idioms. Ask: "What do you say in your language when you feel a little ill?"',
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
export default function IdiomsCostsAnArmAndALegPage() {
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
