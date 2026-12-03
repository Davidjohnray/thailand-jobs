'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

// ============================================================
// English Idioms in Real Life — Lesson 1: Breaking the Ice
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
const LESSON_NUMBER = 1
const LESSON_TITLE = 'Breaking the Ice'
const LESSON_SUBTITLE = 'Idioms for meeting new people'
const LESSON_EMOJI = '🧊'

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
type Roleplay = { title: string; setting: string; roleA: string; roleB: string; use: string[] }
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
  roleplays?: Roleplay[]
  questions?: SpeakQ[]
}

// ------------------------------------------------------------
// Lesson content
// ------------------------------------------------------------
const CHARACTERS: Character[] = [
  { name: 'Emma', emoji: '👩‍🏫', from: 'UK — the teacher' },
  { name: 'Lucas', emoji: '🧑🏽', from: 'Brazil' },
  { name: 'Yuki', emoji: '👩🏻', from: 'Japan' },
  { name: 'Omar', emoji: '👨🏽', from: 'Saudi Arabia' },
  { name: 'Sofia', emoji: '👩🏽', from: 'Mexico' },
]

const IDIOMS: IdiomCard[] = [
  {
    idiom: 'break the ice',
    meaning: 'To do or say something that helps people relax and start talking when they first meet.',
    origin: 'In the past, special ships broke the ice on frozen rivers and seas to make a path for other ships. Breaking the ice made the journey possible — just like a friendly first comment makes a conversation possible. Shakespeare used the expression in "The Taming of the Shrew" in the 1590s.',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'The teacher played a quick game to break the ice on the first day.',
      'I always ask people about their hometown — it\'s an easy way to break the ice.',
    ],
  },
  {
    idiom: 'get off on the right foot',
    meaning: 'To start a relationship, job, or situation in a good way.',
    origin: 'One popular explanation is an old belief that starting with your right foot brings good luck. Many cultures connect the right side with good luck — and you will see this idea in other languages on page 4!',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US (in the UK, "start off on the right foot" is also common)',
    examples: [
      'I want to get off on the right foot with my new neighbours, so I\'ll bake them a cake.',
      'We got off on the wrong foot, but now we\'re good friends.',
    ],
  },
  {
    idiom: 'hit it off',
    meaning: 'To like each other and become friendly very quickly.',
    origin: 'Here, the word "hit" has an old meaning: to match or go well together. People have used "hit it off" to describe getting on well since at least the 1700s.',
    rating: 'use',
    register: 'Casual — great with friends and colleagues',
    region: 'UK & US',
    examples: [
      'Yuki and Sofia hit it off at the party and now they study together every day.',
      'I didn\'t hit it off with my first roommate — we were very different.',
    ],
  },
  {
    idiom: 'learn the ropes',
    meaning: 'To learn how to do something new, like a job or life in a new place.',
    origin: 'On old sailing ships, there were hundreds of ropes to control the sails. New sailors had to learn which rope did what. Experienced sailors would "show them the ropes".',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'It took me a month to learn the ropes in my new job.',
      'My roommate showed me the ropes — how to use the bus, where to shop, and where to eat.',
    ],
  },
  {
    idiom: 'in the same boat',
    meaning: 'In the same difficult or unpleasant situation as other people.',
    origin: 'If you are in a small boat at sea and there is a storm, everyone in the boat faces the same danger. The idea is thousands of years old and appears in many languages.',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'Don\'t worry about the exam — we\'re all in the same boat.',
      'Everyone in the office is tired this week. We\'re in the same boat.',
    ],
  },
  {
    idiom: '(it\'s a) small world',
    meaning: 'Said when you are surprised to meet someone you know, or to discover a connection with a stranger.',
    origin: 'People have said this for centuries. In the 1960s, the psychologist Stanley Milgram studied the "small-world" idea and found that people are often connected through just a few friends — the famous "six degrees of separation".',
    rating: 'use',
    register: 'Casual — said in friendly conversation',
    region: 'UK & US',
    examples: [
      'You went to the same school as my brother? It\'s a small world!',
      'I met my neighbour on holiday in Japan. Small world!',
    ],
  },
  {
    idiom: 'a piece of cake',
    meaning: 'Very easy.',
    origin: 'Nobody is completely sure where it comes from. The American poet Ogden Nash used it in 1936, and British pilots in World War II used it to describe an easy mission. Eating a piece of cake is easy and enjoyable!',
    rating: 'use',
    register: 'Casual — be careful in formal situations',
    region: 'UK & US',
    examples: [
      'The first test was a piece of cake.',
      'Don\'t worry about the bus system — it\'s a piece of cake once you understand it.',
    ],
  },
]

const PAGES: Page[] = [
  // ---------------- PAGE 1: STORY ----------------
  {
    type: 'story',
    title: 'The Story: Welcome to London',
    emoji: '📖',
    intro: 'It is the first evening of a new English course in London. The teacher, Emma, has organised a welcome party for her new students. Nobody knows anybody yet... Read and listen. Can you find the 7 idioms in purple?',
    characters: CHARACTERS,
    dialogue: [
      { speaker: 'Emma', text: 'Welcome, everyone! I\'m Emma, and I\'ll be your teacher this term. Tonight is just a party, so relax and have fun.' },
      { speaker: 'Lucas', text: 'Hi! I\'m Lucas, from Brazil. Everyone looks a bit nervous, so I thought I\'d **break the ice**. Would you like some pão de queijo? It\'s Brazilian cheese bread. I made it myself!' },
      { speaker: 'Yuki', text: 'Oh, thank you! I\'m Yuki, from Osaka. Bringing food to a party? You really know how to **get off on the right foot**!' },
      { speaker: 'Lucas', text: 'Ha! In Brazil, food always helps. Is this your first time in London?' },
      { speaker: 'Yuki', text: 'Yes. Everything is new — the buses, the money, the accent. I\'m still trying to **learn the ropes**.' },
      { speaker: 'Omar', text: 'Sorry to interrupt — did you say Osaka? I\'m Omar, from Riyadh. My cousin studied in Osaka for two years!' },
      { speaker: 'Yuki', text: 'Really? That\'s amazing. **It\'s a small world!**' },
      { speaker: 'Omar', text: 'It really is. To be honest, I was worried about speaking English tonight.' },
      { speaker: 'Sofia', text: 'Don\'t worry, we\'re all **in the same boat**. I\'m Sofia, from Mexico. My English is OK, but the British accent is really hard for me!' },
      { speaker: 'Lucas', text: 'For me, the accent isn\'t the problem. The weather is!' },
      { speaker: 'Omar', text: 'Making friends here is **a piece of cake** compared to finding a sunny day!' },
      { speaker: 'Emma', text: 'Well, it looks like you four have really **hit it off**!' },
      { speaker: 'Sofia', text: 'We have. I think this is going to be a great term.' },
    ],
    teacherNotes: [
      'Warm-up (3 min): Ask "How do you feel when you meet a group of new people? What do you say first?"',
      'First read (5 min): Student reads silently or listens with audio. Ask them to count the purple idioms (answer: 7).',
      'Roleplay read (5–8 min): Teacher and student take turns reading the parts. With one student, the student reads Lucas and Sofia, the teacher reads the others.',
      'Do not explain the idioms yet — page 2 asks the student to guess the meanings first.',
      'Culture check: Ask "Is bringing food to a party normal in your country?"',
    ],
  },
  // ---------------- PAGE 2: GUESS FIRST ----------------
  {
    type: 'guess',
    title: 'Guess First',
    emoji: '🤔',
    intro: 'Before you learn the meanings, try to guess them from the story. Choose an answer — you will see immediately if you are right.',
    quiz: [
      { context: 'Everyone looks a bit nervous, so I thought I\'d break the ice.', prompt: 'What does "break the ice" mean?', options: ['Make the drinks colder', 'Help people relax and start talking', 'End an argument'], answer: 1, explanation: 'Lucas wants people to stop feeling nervous and start talking. "Break the ice" = make people feel relaxed when they first meet.' },
      { context: 'You really know how to get off on the right foot!', prompt: 'What does "get off on the right foot" mean?', options: ['Start something in a good way', 'Leave a party early', 'Walk carefully'], answer: 0, explanation: 'Bringing food to a party is a great start. "Get off on the right foot" = start a relationship or situation well.' },
      { context: 'Everything is new — the buses, the money, the accent. I\'m still trying to learn the ropes.', prompt: 'What does "learn the ropes" mean?', options: ['Learn to climb', 'Learn how things work in a new place or job', 'Learn people\'s names'], answer: 1, explanation: 'Yuki is learning how life works in London. "Learn the ropes" = learn how to do something new.' },
      { context: 'My cousin studied in Osaka for two years! — It\'s a small world!', prompt: 'Why does Yuki say "It\'s a small world"?', options: ['London is a small city', 'She is surprised by an unexpected connection', 'She wants to travel more'], answer: 1, explanation: 'A stranger in London has a cousin who lived in her city! "It\'s a small world" = I\'m surprised we are connected.' },
      { context: 'Don\'t worry, we\'re all in the same boat.', prompt: 'What does "in the same boat" mean?', options: ['Going on a trip together', 'Working on a ship', 'In the same difficult situation'], answer: 2, explanation: 'Everyone is new and worried about their English. "In the same boat" = in the same difficult situation.' },
      { context: 'Making friends here is a piece of cake compared to finding a sunny day!', prompt: 'What does "a piece of cake" mean?', options: ['Very easy', 'Very sweet', 'A small reward'], answer: 0, explanation: 'Omar is joking that making friends is easy, but sunny days in London are not! "A piece of cake" = very easy.' },
      { context: 'Well, it looks like you four have really hit it off!', prompt: 'What does "hit it off" mean?', options: ['Have an argument', 'Play a sport together', 'Like each other quickly'], answer: 2, explanation: 'The four students are already friendly. "Hit it off" = like each other and become friends quickly.' },
    ],
    teacherNotes: [
      'Let the student answer every question before giving any help. Wrong guesses are useful — ask "Why did you choose that?"',
      'After each answer, ask the student to find the sentence in the story on page 1.',
      'Extension: Ask the student to guess what "get off on the WRONG foot" means (to start badly).',
    ],
  },
  // ---------------- PAGE 3: MEET THE IDIOMS ----------------
  {
    type: 'meet',
    title: 'Meet the Idioms',
    emoji: '💡',
    intro: 'Here are the 7 idioms from the story. Each card shows the meaning, where the idiom comes from, how often native speakers use it, and two examples. Tap 🔊 to hear them.',
    idioms: IDIOMS,
    teacherNotes: [
      'Do not read every card aloud. Ask the student to choose the idiom with the most interesting origin and explain it to you.',
      'Point out the "Use it" rating — all 7 idioms in this lesson are common and safe to use.',
      'Pronunciation focus: "hit it off" is linked together — /hɪ-tɪ-tɒf/. "Piece of cake" — stress on PIECE and CAKE.',
      'Ask: "Which idiom do you think you will use first? When?"',
    ],
  },
  // ---------------- PAGE 4: YOUR LANGUAGE ----------------
  {
    type: 'world',
    title: 'Your Language\'s Version',
    emoji: '🌍',
    intro: 'Many languages have their own version of these idioms. Sometimes the picture is exactly the same. Sometimes it is completely different! Find your language — is it the same, similar, or different?',
    world: [
      {
        idiom: 'break the ice',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'romper el hielo', reading: '', literal: 'break the ice', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'quebrar o gelo', reading: '', literal: 'break the ice', match: 'same' },
          { lang: 'Chinese', flag: '🇨🇳', text: '破冰', reading: 'pò bīng', literal: 'break ice', match: 'same' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'كسر الجليد', reading: 'kasr al-jalīd', literal: 'breaking the ice', match: 'same', rtl: true },
          { lang: 'Japanese', flag: '🇯🇵', text: '場を和ませる', reading: 'ba o nagomaseru', literal: 'soften the atmosphere', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '어색함을 깨다', reading: 'eosaekham-eul kkaeda', literal: 'break the awkwardness', match: 'similar' },
        ],
      },
      {
        idiom: 'a piece of cake',
        versions: [
          { lang: 'Japanese', flag: '🇯🇵', text: '朝飯前', reading: 'asameshi mae', literal: 'before breakfast', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '식은 죽 먹기', reading: 'sigeun juk meokgi', literal: 'eating cold porridge', match: 'different' },
          { lang: 'Chinese', flag: '🇨🇳', text: '小菜一碟', reading: 'xiǎo cài yì dié', literal: 'a small plate of side dish', match: 'different' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'pan comido', reading: '', literal: 'eaten bread', match: 'different' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'moleza', reading: '', literal: 'softness', match: 'different' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'سهلة مثل شرب الماء', reading: 'sahla mithl shurb al-mā\'', literal: 'as easy as drinking water', match: 'different', rtl: true },
        ],
      },
      {
        idiom: 'in the same boat',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'estar en el mismo barco', reading: '', literal: 'be in the same boat', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'estar no mesmo barco', reading: '', literal: 'be in the same boat', match: 'same' },
          { lang: 'Korean', flag: '🇰🇷', text: '한배를 타다', reading: 'hanbae-reul tada', literal: 'ride one boat', match: 'same' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'في القارب نفسه', reading: 'fī al-qārib nafsih', literal: 'in the same boat', match: 'same', rtl: true },
          { lang: 'Chinese', flag: '🇨🇳', text: '同舟共济', reading: 'tóng zhōu gòng jì', literal: 'cross the river together in the same boat', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '一蓮托生', reading: 'ichiren takushō', literal: 'sharing the same lotus flower', match: 'different' },
        ],
      },
      {
        idiom: '(it\'s a) small world',
        versions: [
          { lang: 'Portuguese', flag: '🇧🇷', text: 'o mundo é pequeno', reading: '', literal: 'the world is small', match: 'same' },
          { lang: 'Chinese', flag: '🇨🇳', text: '世界真小', reading: 'shìjiè zhēn xiǎo', literal: 'the world is really small', match: 'same' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'الدنيا صغيرة', reading: 'ad-dunyā ṣaghīra', literal: 'the world is small', match: 'same', rtl: true },
          { lang: 'Japanese', flag: '🇯🇵', text: '世間は狭い', reading: 'seken wa semai', literal: 'society is narrow', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '세상 참 좁다', reading: 'sesang cham jopda', literal: 'the world is really narrow', match: 'similar' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'el mundo es un pañuelo', reading: '', literal: 'the world is a handkerchief', match: 'different' },
        ],
      },
      {
        idiom: 'get off on the right foot',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'empezar con el pie derecho', reading: '', literal: 'start with the right foot', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'começar com o pé direito', reading: '', literal: 'start with the right foot', match: 'same' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'ادخل برجلك اليمين', reading: 'udkhul bi-rijlak al-yamīn', literal: 'enter with your right foot', match: 'same', rtl: true },
          { lang: 'Japanese', flag: '🇯🇵', text: '幸先がいい', reading: 'saisaki ga ii', literal: 'a good sign at the start', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '开门红', reading: 'kāi mén hóng', literal: 'red (lucky) when the door opens', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '첫 단추를 잘 끼우다', reading: 'cheot danchu-reul jal kkiuda', literal: 'do up the first button correctly', match: 'different' },
        ],
      },
    ],
    worldPrompt: 'Choose one idiom from this page. Explain your language\'s version in English: What do you say? What does it mean word for word? Is it the same as English, or different? Which version do you like more?',
    worldModel: 'In Japanese, we say "asameshi mae" for something very easy. Word for word, it means "before breakfast". The idea is that something is so easy, you can do it before you even eat breakfast. It\'s different from English — English uses cake, but Japanese uses breakfast! I think the English version is more fun, because cake is delicious.',
    teacherNotes: [
      'This page usually creates the most conversation — give it time (10 min).',
      'Ask the student to read their own language\'s versions and say if the "literal" meaning is correct. Native speakers sometimes know a better or more common version — ask them!',
      'Fun question: "Which version is the strangest?" (Many students choose "the world is a handkerchief" or "eating cold porridge".)',
      'Ask: "Do you have another idiom in your language for something very easy?"',
      'Note for Arabic: "Enter with your right foot" is often said to someone entering a new home or starting something new.',
    ],
  },
  // ---------------- PAGE 5: USE IT RIGHT ----------------
  {
    type: 'natural',
    title: 'Use It Right: Natural or Not?',
    emoji: '✅',
    intro: 'Idioms are like fixed packages — usually you cannot change the words. Read each sentence. Would a native speaker say it? Choose Natural or Not natural.',
    natural: [
      { sentence: 'Lucas brought food to the party to break the ice.', natural: true, explanation: 'Perfect! This is exactly how the idiom is used.' },
      { sentence: 'Sofia broke the glass with a funny story.', natural: false, explanation: 'You cannot change the words of an idiom. It is always "break the ice", not "break the glass".' },
      { sentence: 'I\'m still learning the rope.', natural: false, explanation: '"The ropes" is always plural: "I\'m still learning the ropes."' },
      { sentence: 'Don\'t worry — we\'re all in a same boat.', natural: false, explanation: 'It is always "THE same boat", never "a same boat".' },
      { sentence: 'Yuki and Sofia hit it off immediately.', natural: true, explanation: 'Correct! "Hit it off" is often followed by "immediately", "straight away", or "right away".' },
      { sentence: 'Yuki and Sofia hit it on at the party.', natural: false, explanation: 'It is always "hit it OFF". "Hit it on" has no meaning.' },
      { sentence: 'The test was a piece of a cake.', natural: false, explanation: 'No "a" before cake: "It was a piece of cake."' },
      { sentence: 'You know my cousin too? It\'s a small world!', natural: true, explanation: 'Perfect — you say this when you discover a surprising connection.' },
      { sentence: 'In my job interview I told the manager, "This job will be a piece of cake!"', natural: false, explanation: 'The grammar is correct, but the situation is wrong. In a job interview, it sounds too casual — and a bit arrogant. Say "I\'m confident I can do this job well" instead.' },
      { sentence: 'I want to get off on the right foot with my new neighbours.', natural: true, explanation: 'Correct! You can get off on the right foot with neighbours, a boss, a teacher, or classmates.' },
    ],
    teacherNotes: [
      'After each answer, ask the student to correct the unnatural sentences out loud.',
      'Teach the opposite: "get off on the WRONG foot" (start badly) is also very common.',
      'Point out item 9: grammar can be perfect, but the idiom can still be wrong for the situation. Ask: "Where else would \'a piece of cake\' be too casual?"',
      'Grammar tip: these idioms change tense normally — "we hit it off", "she broke the ice", "I learned the ropes".',
    ],
  },
  // ---------------- PAGE 6: FILL THE GAP ----------------
  {
    type: 'gap',
    title: 'Fill the Gap',
    emoji: '✏️',
    intro: 'Choose the best idiom for each situation. Remember to think about the meaning AND the situation.',
    quiz: [
      { prompt: 'Nobody was talking at the start of the class, so the teacher asked everyone about their favourite food to ______.', options: ['learn the ropes', 'break the ice', 'hit it off'], answer: 1, explanation: 'The teacher wants people to relax and start talking — "break the ice".' },
      { prompt: 'It\'s Ana\'s first week in the office. Can you show her ______?', options: ['the ropes', 'the ice', 'the boat'], answer: 0, explanation: '"Show someone the ropes" = teach them how things work.' },
      { prompt: 'You\'re from Busan? My best friend is from Busan too! ______!', options: ['A piece of cake', 'Small world', 'Same boat'], answer: 1, explanation: 'A surprising connection — "Small world!"' },
      { prompt: 'Everyone in our class finds British accents difficult. We\'re all ______.', options: ['in the same boat', 'on the right foot', 'a piece of cake'], answer: 0, explanation: 'Everyone has the same problem — "in the same boat".' },
      { prompt: 'I arrived early, smiled, and remembered everyone\'s name. I think I ______ with my new boss.', options: ['broke the ice', 'got off on the right foot', 'learned the ropes'], answer: 1, explanation: 'A good start with a new person — "got off on the right foot".' },
      { prompt: 'Don\'t worry about the online test. It\'s ______ — just ten easy questions.', options: ['a small world', 'in the same boat', 'a piece of cake'], answer: 2, explanation: 'Very easy — "a piece of cake".' },
      { prompt: 'My sister met her best friend at university. They ______ on the first day.', options: ['hit it off', 'broke the ice', 'learned the ropes'], answer: 0, explanation: 'They liked each other immediately — "hit it off".' },
    ],
    teacherNotes: [
      'Self-study: the student completes all 7 and checks their score.',
      'In class: after each answer, ask the student to make a new sentence with the same idiom about their own life.',
      'Challenge: cover the options and ask the student to complete the sentences from memory.',
    ],
  },
  // ---------------- PAGE 7: SPEAKING ----------------
  {
    type: 'speaking',
    title: 'Speaking Practice',
    emoji: '🗣️',
    intro: 'Now it\'s your turn to use the idioms. Practise the roleplays with your teacher or a partner. Then answer the questions — studying alone? Say your answer out loud (or record it), then compare it with the model answer.',
    roleplays: [
      { title: 'The Welcome Party', setting: 'You are at a party for new students. You don\'t know anyone.', roleA: 'You are a new student. Start a conversation with someone and try to break the ice.', roleB: 'You are another new student. You are a little shy but friendly. Discover something you have in common.', use: ['break the ice', 'in the same boat', 'small world', 'hit it off'] },
      { title: 'First Day at a New Job', setting: 'It is your first day at a new company.', roleA: 'You are the new employee. Ask questions about the company and how things work.', roleB: 'You have worked here for two years. Help the new employee and make them feel welcome.', use: ['learn the ropes', 'show you the ropes', 'get off on the right foot', 'a piece of cake'] },
      { title: 'Advice for a Friend', setting: 'Your friend is moving to a new country next week and feels nervous.', roleA: 'You are nervous about moving. Explain what worries you.', roleB: 'Give your friend advice about making friends and starting a new life.', use: ['break the ice', 'learn the ropes', 'in the same boat', 'get off on the right foot'] },
    ],
    questions: [
      { q: 'Tell me about a time you had to learn the ropes — a new job, school, or city.', model: 'When I moved to Bangkok, it took me about two months to learn the ropes. Everything was different — the transport, the food, even how to pay for things. My neighbour showed me the ropes. She taught me how to use the BTS and where to buy cheap food.' },
      { q: 'What\'s a good way to break the ice when you meet new people in your country?', model: 'In my country, a good way to break the ice is to talk about food. Everybody has a favourite dish, so it\'s an easy topic. You can also ask people about their hometown.' },
      { q: 'Tell me about someone you hit it off with immediately.', model: 'I hit it off with my best friend on the first day of university. We sat next to each other in class and discovered we liked the same music. We talked for three hours after class!' },
      { q: 'What is a piece of cake for you? What is really difficult?', model: 'Cooking is a piece of cake for me — I cook every day. But speaking English on the phone is really difficult, because I can\'t see the other person\'s face.' },
      { q: 'Have you ever had a "small world" moment? What happened?', model: 'Yes! Last year, I met a woman on a train in Japan. We started talking, and it turned out she worked with my cousin in Mexico. It really is a small world!' },
    ],
    teacherNotes: [
      'Do at least one roleplay (5 min each). Tick off the idioms as the student uses them.',
      'For questions, ask the student to answer BEFORE showing the model answer. Then compare.',
      'Correction focus: listen for "learn the rope" (singular) and "a piece of a cake".',
      'Homework idea: write a short message to a new classmate using 3 idioms from this lesson.',
    ],
  },
  // ---------------- PAGE 8: REVIEW ----------------
  {
    type: 'review',
    title: 'Review Quiz',
    emoji: '🏆',
    intro: 'Let\'s see what you remember! Answer all 8 questions, then check your score. From Lesson 2, this review will also include idioms from earlier lessons.',
    quiz: [
      { prompt: 'Which idiom means "very easy"?', options: ['in the same boat', 'a piece of cake', 'learn the ropes'], answer: 1, explanation: '"A piece of cake" = very easy.' },
      { prompt: 'Which sentence is correct?', options: ['I\'m learning the rope.', 'I\'m learning a ropes.', 'I\'m learning the ropes.'], answer: 2, explanation: '"Learn the ropes" — always "the ropes", plural.' },
      { prompt: 'You meet a stranger in Paris who knows your teacher. What do you say?', options: ['It\'s a small world!', 'We hit it off!', 'It\'s a piece of cake!'], answer: 0, explanation: 'A surprising connection = "It\'s a small world!"' },
      { prompt: 'Your boss says: "Let\'s play a short game to break the ice." What does she want?', options: ['To finish the meeting quickly', 'To make the room cooler', 'To help people relax and talk'], answer: 2, explanation: '"Break the ice" = help people relax and start talking.' },
      { prompt: 'Two people become friends very quickly. They...', options: ['broke the ice', 'hit it off', 'learned the ropes'], answer: 1, explanation: '"Hit it off" = like each other quickly.' },
      { prompt: 'Which situation is NOT good for "a piece of cake"?', options: ['Talking to a friend about a test', 'A formal job interview', 'Chatting with a classmate'], answer: 1, explanation: '"A piece of cake" is casual. In a job interview it can sound too relaxed or arrogant.' },
      { prompt: 'In Korean, "a piece of cake" is "식은 죽 먹기". What does it mean word for word?', options: ['Eating cold porridge', 'Drinking hot tea', 'Before breakfast'], answer: 0, explanation: '"Sigeun juk meokgi" = eating cold porridge. "Before breakfast" is the Japanese version!' },
      { prompt: 'In Spanish, Portuguese, and Arabic, the idiom like "get off on the right foot" uses...', options: ['the right foot', 'the left hand', 'a lucky coin'], answer: 0, explanation: 'All three languages also use the right foot — "empezar con el pie derecho", "começar com o pé direito", and "ادخل برجلك اليمين".' },
    ],
    teacherNotes: [
      'Self-study: the student takes the quiz and screenshots the summary card.',
      'In class: do the quiz quickly, then ask the student to use each idiom in a new sentence without looking.',
      'Next lesson preview: Lesson 2 is "Spill the Beans" — food idioms. Ask: "Do you know any English idioms about food?"',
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
export default function IdiomsBreakingTheIcePage() {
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
      {sectionTitle('🎭', 'Roleplays')}
      <div style={{ margin: '0 28px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
        {(page.roleplays || []).map((r, i) => (
          <div key={i} style={{ border: `1px solid ${COLORS.border}`, borderRadius: '14px', padding: '14px 16px', background: 'white' }}>
            <div style={{ fontWeight: 900, color: COLORS.dark, fontSize: '16px', marginBottom: '4px' }}>{i + 1}. {r.title}</div>
            <div data-passage="true" style={{ color: '#6b7280', fontSize: '13px', lineHeight: '1.5', marginBottom: '10px', fontStyle: 'italic' }}>{r.setting}</div>
            <div data-passage="true" style={{ fontSize: '13px', lineHeight: '1.5', marginBottom: '6px' }}><strong style={{ color: COLOR }}>Student A:</strong> {r.roleA}</div>
            <div data-passage="true" style={{ fontSize: '13px', lineHeight: '1.5', marginBottom: '10px' }}><strong style={{ color: COLOR }}>Student B / Teacher:</strong> {r.roleB}</div>
            <div style={{ fontSize: '11px', fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>Try to use:</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {r.use.map(u => <span key={u} style={{ background: COLORS.pale, color: COLORS.dark, border: `1px solid ${COLORS.border}`, padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>{u}</span>)}
            </div>
          </div>
        ))}
      </div>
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
