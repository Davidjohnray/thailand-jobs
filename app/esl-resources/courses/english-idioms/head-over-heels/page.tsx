'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

// ============================================================
// English Idioms in Real Life — Lesson 9: Head Over Heels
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
const LESSON_NUMBER = 9
const LESSON_TITLE = 'Head Over Heels'
const LESSON_SUBTITLE = 'Idioms about love, relationships and friendship'
const LESSON_EMOJI = '💞'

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
  { name: 'Emma', emoji: '👩‍🏫', from: 'UK — the teacher' },
  { name: 'Sofia', emoji: '👩🏽', from: 'Mexico' },
  { name: 'Yuki', emoji: '👩🏻', from: 'Japan' },
  { name: 'Lucas', emoji: '🧑🏽', from: 'Brazil' },
  { name: 'Omar', emoji: '👨🏽', from: 'Saudi Arabia' },
]

const IDIOMS: IdiomCard[] = [
  {
    idiom: 'pop the question',
    meaning: 'To ask someone to marry you.',
    origin: '"Pop" means to say something suddenly, and "the question" is the most important question of all: "Will you marry me?" People have used this expression since the 1700s.',
    rating: 'use',
    register: 'Casual — friendly and happy',
    region: 'UK & US',
    examples: [
      'He popped the question on the beach at sunset.',
      'When are you going to pop the question?',
    ],
  },
  {
    idiom: 'tie the knot',
    meaning: 'To get married.',
    origin: 'In many old wedding traditions, the couple\'s hands were tied together with a cord or ribbon to show that they were joined. A knot is also a strong symbol of a bond that is difficult to break.',
    rating: 'use',
    register: 'Casual — very common in conversation and magazines',
    region: 'UK & US',
    examples: [
      'My sister is tying the knot in June.',
      'They tied the knot after ten years together.',
    ],
  },
  {
    idiom: 'head over heels (in love)',
    meaning: 'Completely in love with someone.',
    origin: 'In the 1300s, people said "heels over head", meaning upside down, like doing a cartwheel. In the 1700s the words changed order — and the idea of love turning your world upside down stayed!',
    rating: 'use',
    register: 'Casual — friendly and romantic',
    region: 'UK & US',
    examples: [
      'They fell head over heels in love on their first date.',
      'He\'s head over heels for his new girlfriend.',
    ],
  },
  {
    idiom: 'see eye to eye',
    meaning: 'To agree with someone. Very often negative: "We don\'t see eye to eye."',
    origin: 'It comes from the Bible. In the King James Version (1611), the prophet Isaiah says people "shall see eye to eye". If two people look at something from exactly the same place, they see the same thing.',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'My brother and I don\'t always see eye to eye about politics.',
      'The two managers finally saw eye to eye on the budget.',
    ],
  },
  {
    idiom: 'get on like a house on fire',
    meaning: 'To like each other very much and become friends very quickly.',
    origin: 'A house on fire burns very fast and very strongly. In the same way, a friendship that "gets on like a house on fire" grows quickly and with lots of energy. It has been used in British English since the 1800s.',
    rating: 'use',
    register: 'Casual — friendly conversation',
    region: 'UK: "get on" · US: "get along like a house on fire"',
    examples: [
      'My mum and my wife get on like a house on fire.',
      'The new students got on like a house on fire.',
    ],
  },
  {
    idiom: 'give someone the cold shoulder',
    meaning: 'To ignore someone or be unfriendly to them on purpose.',
    origin: 'A popular story says that in the past, unwelcome guests were served a cold shoulder of meat instead of a hot meal. It\'s a good story, but probably not true! More likely, it comes from turning your shoulder towards someone so you don\'t have to look at them. The writer Walter Scott used it in 1816.',
    rating: 'use',
    register: 'Neutral — OK in most situations',
    region: 'UK & US',
    examples: [
      'She\'s been giving me the cold shoulder since I forgot her birthday.',
      'I said hello, but he gave me the cold shoulder.',
    ],
  },
  {
    idiom: 'bury the hatchet',
    meaning: 'To stop arguing and become friends again.',
    origin: 'A hatchet is a small axe. European writers in the 1600s and 1700s described a peace custom of some Native American nations: when they made peace, they buried their weapons in the ground to show the fighting was over.',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'After years of not speaking, the two brothers buried the hatchet.',
      'Come on, let\'s bury the hatchet and have a coffee.',
    ],
  },
]

const PAGES: Page[] = [
  // ---------------- PAGE 1: STORY ----------------
  {
    type: 'story',
    title: 'The Story: The Ring',
    emoji: '📖',
    intro: 'At the end of Friday\'s class, Sofia notices something new on Emma\'s hand... But not everything is happy in the group: Yuki and Sofia haven\'t spoken for days. Read and listen. Can you find the 7 new idioms in purple? Look out for 2 idioms from earlier lessons too!',
    characters: CHARACTERS,
    dialogue: [
      { speaker: 'Sofia', text: 'Emma! Is that a ring on your finger?!' },
      { speaker: 'Emma', text: 'Yes, it is! Daniel **popped the question** on Saturday. We\'re going to **tie the knot** next summer!' },
      { speaker: 'Lucas', text: 'Congratulations! How did you two meet?' },
      { speaker: 'Emma', text: 'At a friend\'s party, five years ago. We hit it off immediately. After one month, I was **head over heels**.' },
      { speaker: 'Omar', text: 'Do you always agree about everything?' },
      { speaker: 'Emma', text: 'Not at all! We don\'t always **see eye to eye**. He loves camping, and camping is not my cup of tea. But we **get on like a house on fire**.' },
      { speaker: 'Omar', text: '(quietly) Lucas, have you noticed Yuki and Sofia this week?' },
      { speaker: 'Lucas', text: '(quietly) Yes. Yuki is **giving Sofia the cold shoulder**. They argued about the new plan for Edinburgh.' },
      { speaker: 'Omar', text: '(quietly) We need to help them **bury the hatchet**.' },
      { speaker: 'Sofia', text: 'Yuki... I\'m sorry. I didn\'t mean to be rude about your plan. It was a good plan.' },
      { speaker: 'Yuki', text: 'I\'m sorry too, Sofia. I was tired and stressed, and I overreacted. Friends again?' },
      { speaker: 'Sofia', text: 'Friends again! And now we have a wedding to get excited about!' },
    ],
    teacherNotes: [
      'Warm-up (3 min): Ask "What are weddings like in your country? How long do they last?"',
      'First read (5 min): The student reads or listens and counts the purple idioms (answer: 7).',
      'Recycling check: ask the student to find the 2 idioms from earlier lessons that are NOT in purple (answer: "hit it off" from Lesson 1 and "not my cup of tea" from Lesson 2).',
      'Read aloud (5–8 min): Teacher and student take turns reading the parts. With one student, the student reads Emma and Sofia.',
      'Compare: "hit it off" (Lesson 1) and "get on like a house on fire" (today) have similar meanings — ask the student to explain the difference (hit it off = the first meeting went well; get on like a house on fire = a very good, energetic friendship).',
    ],
  },
  // ---------------- PAGE 2: GUESS FIRST ----------------
  {
    type: 'guess',
    title: 'Guess First',
    emoji: '🤔',
    intro: 'Before you learn the meanings, try to guess them from the story. Choose an answer — you will see immediately if you are right.',
    quiz: [
      { context: 'Daniel popped the question on Saturday.', prompt: 'What did Daniel do?', options: ['Asked Emma to marry him', 'Asked Emma a difficult question', 'Gave Emma a test'], answer: 0, explanation: 'Emma has a new ring! "Pop the question" = ask someone to marry you.' },
      { context: 'We\'re going to tie the knot next summer!', prompt: 'What will happen next summer?', options: ['They will go sailing', 'They will get married', 'They will move house'], answer: 1, explanation: '"Tie the knot" = get married.' },
      { context: 'After one month, I was head over heels.', prompt: 'How did Emma feel after one month?', options: ['Confused', 'Tired', 'Completely in love'], answer: 2, explanation: '"Head over heels" = completely in love.' },
      { context: 'We don\'t always see eye to eye. He loves camping, and camping is not my cup of tea.', prompt: 'What does "see eye to eye" mean?', options: ['Agree with each other', 'Look at each other', 'Go camping together'], answer: 0, explanation: 'They have different opinions about camping. "See eye to eye" = agree.' },
      { context: 'But we get on like a house on fire.', prompt: 'What does Emma mean?', options: ['They argue a lot', 'They have a great, close relationship', 'Their house is dangerous'], answer: 1, explanation: '"Get on like a house on fire" = have a very good, friendly relationship.' },
      { context: 'Yuki is giving Sofia the cold shoulder. They argued.', prompt: 'What is Yuki doing?', options: ['Giving Sofia a present', 'Helping Sofia with homework', 'Ignoring Sofia on purpose'], answer: 2, explanation: 'After an argument, Yuki isn\'t talking to Sofia. "Give someone the cold shoulder" = ignore them.' },
      { context: 'We need to help them bury the hatchet.', prompt: 'What does Omar want?', options: ['For them to stop arguing and be friends again', 'For them to go gardening', 'For them to forget the trip'], answer: 0, explanation: '"Bury the hatchet" = stop arguing and make peace.' },
    ],
    teacherNotes: [
      'Let the student answer every question before helping. Ask "Which words helped you guess?"',
      'Put the idioms in story order: pop the question → tie the knot (love); cold shoulder → bury the hatchet (friendship problems).',
      'Extension: Ask "Is \'get off on the right foot\' (Lesson 1) the opposite of \'give someone the cold shoulder\'?"',
    ],
  },
  // ---------------- PAGE 3: MEET THE IDIOMS ----------------
  {
    type: 'meet',
    title: 'Meet the Idioms',
    emoji: '💡',
    intro: 'Here are the 7 idioms for love, relationships and friendship from the story. One of them comes from the Bible, one from a Native American peace custom, and one has a popular story that is probably a myth! Tap 🔊 to hear them.',
    idioms: IDIOMS,
    teacherNotes: [
      'Groups: LOVE & MARRIAGE (pop the question, tie the knot, head over heels), RELATIONSHIPS (see eye to eye, get on like a house on fire), PROBLEMS & PEACE (cold shoulder, bury the hatchet).',
      'Myth-busting: the "cold shoulder of meat" story is popular but probably not true.',
      'Grammar: "see eye to eye" is very often negative — "We don\'t see eye to eye on..." "Give someone the cold shoulder" — the person goes in the middle.',
      'UK vs US: "get ON like a house on fire" (UK) / "get ALONG like a house on fire" (US).',
    ],
  },
  // ---------------- PAGE 4: YOUR LANGUAGE ----------------
  {
    type: 'world',
    title: 'Your Language\'s Version',
    emoji: '🌍',
    intro: 'Love and friendship idioms are some of the most beautiful in every language! You will find golden cages, bowls of noodles, bean pods, jade and silk, and even cold rice. Find your language — is it the same, similar, or different?',
    world: [
      {
        idiom: 'tie the knot',
        versions: [
          { lang: 'Japanese', flag: '🇯🇵', text: '結ばれる', reading: 'musubareru', literal: 'to be tied together', match: 'same' },
          { lang: 'Chinese', flag: '🇨🇳', text: '喜结连理', reading: 'xǐ jié lián lǐ', literal: 'happily tie two trees together', match: 'similar' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'pasar por el altar', reading: '', literal: 'go past the altar', match: 'different' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'subir ao altar', reading: '', literal: 'go up to the altar', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '국수를 먹다', reading: 'guksu-reul meokda', literal: 'eat noodles (served at weddings)', match: 'different' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'دخل القفص الذهبي', reading: 'dakhala al-qafaṣ adh-dhahabī', literal: 'entered the golden cage (a joke!)', match: 'different', rtl: true },
        ],
      },
      {
        idiom: 'head over heels (in love)',
        versions: [
          { lang: 'Chinese', flag: '🇨🇳', text: '神魂颠倒', reading: 'shénhún diāndǎo', literal: 'spirit and soul turned upside down', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'estar caidinho por alguém', reading: '', literal: 'to have fallen for someone', match: 'similar' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'واقع في الحب', reading: 'wāqiʿ fī al-ḥubb', literal: 'fallen into love', match: 'similar', rtl: true },
          { lang: 'Spanish', flag: '🇲🇽', text: 'enamorado hasta los huesos', reading: '', literal: 'in love down to the bones', match: 'different' },
          { lang: 'Japanese', flag: '🇯🇵', text: '首ったけ', reading: 'kubittake', literal: 'up to the neck (in love)', match: 'different' },
          { lang: 'Korean', flag: '🇰🇷', text: '콩깍지가 씌다', reading: 'kongkkakji-ga ssuida', literal: 'bean pods cover your eyes (love is blind)', match: 'different' },
        ],
      },
      {
        idiom: 'give someone the cold shoulder',
        versions: [
          { lang: 'Spanish', flag: '🇲🇽', text: 'aplicar la ley del hielo', reading: '', literal: 'apply the law of ice', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'dar um gelo', reading: '', literal: 'give someone ice', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '冷たくする', reading: 'tsumetaku suru', literal: 'treat someone coldly', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '冷落', reading: 'lěngluò', literal: 'leave someone out in the cold', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '찬밥 신세', reading: 'chanbap sinse', literal: 'the life of cold rice (unwanted)', match: 'similar' },
        ],
      },
      {
        idiom: 'bury the hatchet',
        versions: [
          { lang: 'Chinese', flag: '🇨🇳', text: '化干戈为玉帛', reading: 'huà gāngē wéi yùbó', literal: 'turn weapons into jade and silk', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '水に流す', reading: 'mizu ni nagasu', literal: 'let it flow away with the water', match: 'different' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'hacer las paces', reading: '', literal: 'make peace', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'fazer as pazes', reading: '', literal: 'make peace', match: 'similar' },
        ],
      },
    ],
    worldPrompt: 'Choose one idiom from this page. Explain your language\'s version in English: What do you say? What does it mean word for word? Is there a story or tradition behind it? Which version do you like more?',
    worldModel: 'In Korean, when we ask a friend "When are you getting married?", we often say "When will we eat your noodles?" — "Eonje guksu meokge haejul geoya?" This is because long noodles are traditionally served at weddings. Long noodles mean a long, happy marriage! I like the Korean version, because it\'s about food and happiness at the same time.',
    teacherNotes: [
      'Notice: "cold" is used for unfriendly behaviour in almost every language — ice in Spanish and Portuguese, cold rice in Korean! Ask: "Why do we connect cold with unfriendly?"',
      'Arabic "the golden cage" is a common joke about marriage — beautiful, but you can\'t leave! Discuss if similar jokes exist in other cultures.',
      'Chinese "jade and silk" were traditional gifts of peace — weapons turned into gifts.',
      'Japanese "mizu ni nagasu" (let it flow away with the water) is a lovely image for forgiving — ask students what they think of it.',
      'Ask native speakers to check the versions — is there a more common expression in their country?',
    ],
  },
  // ---------------- PAGE 5: USE IT RIGHT ----------------
  {
    type: 'natural',
    title: 'Use It Right: Natural or Not?',
    emoji: '✅',
    intro: 'Relationship idioms are fun, but some are casual and some can sound too personal. Read each sentence. Would a native speaker say it? Choose Natural or Not natural. (One sentence uses an idiom from Lesson 8!)',
    natural: [
      { sentence: 'My cousin popped the question at a concert!', natural: true, explanation: 'Perfect — he asked someone to marry him.' },
      { sentence: 'He popped the answer last night.', natural: false, explanation: 'Always "pop the QUESTION" — the question is "Will you marry me?"' },
      { sentence: 'They\'re tying the knot in Bangkok next year.', natural: true, explanation: 'Correct — they are getting married.' },
      { sentence: 'They\'re tying the rope next year.', natural: false, explanation: 'Always "tie the KNOT".' },
      { sentence: 'My boss and I don\'t always see eye to eye.', natural: true, explanation: 'Perfect — a polite way to say you sometimes disagree.' },
      { sentence: 'We see eyes to eyes.', natural: false, explanation: 'Always singular: "see EYE to EYE".' },
      { sentence: 'My flatmate and I get on like a house on fire.', natural: true, explanation: 'Correct — you have a great, friendly relationship.' },
      { sentence: 'After the argument, she gave me the cold shoulder for a week.', natural: true, explanation: 'Perfect — she ignored you on purpose.' },
      { sentence: 'In a formal email to a client: "We hope we can bury the hatchet and tie the knot on this contract."', natural: false, explanation: 'Wrong situation! "Tie the knot" means get married — not sign a contract. And these idioms are too casual for formal emails. Try: "We hope we can resolve this and agree on the contract."' },
      { sentence: 'I\'ve sent my offer. The ball is in your court.', natural: true, explanation: 'Correct — "the ball is in your court" from Lesson 8. Well remembered!' },
    ],
    teacherNotes: [
      'After each answer, ask the student to correct the unnatural sentences out loud.',
      'Discuss item 9: "tie the knot" ONLY means marriage — mixing idioms can be very funny (or embarrassing!).',
      'Work English: "We don\'t always see eye to eye, but..." is a very professional way to talk about disagreement.',
      'Grammar: "fall head over heels in love WITH someone" or "be head over heels FOR someone".',
    ],
  },
  // ---------------- PAGE 6: FILL THE GAP ----------------
  {
    type: 'gap',
    title: 'Fill the Gap',
    emoji: '✏️',
    intro: 'Choose the best idiom for each situation. Think about the meaning AND the situation.',
    quiz: [
      { prompt: 'After dating for six years, Mark finally ______ — and she said yes!', options: ['popped the question', 'buried the hatchet', 'gave her the cold shoulder'], answer: 0, explanation: 'He asked her to marry him — "popped the question".' },
      { prompt: 'My grandparents ______ in 1965, and they\'re still happily married.', options: ['saw eye to eye', 'tied the knot', 'popped the question'], answer: 1, explanation: 'They got married — "tied the knot".' },
      { prompt: 'I said hello three times, but she just looked away. She\'s ______.', options: ['head over heels', 'tying the knot', 'giving me the cold shoulder'], answer: 2, explanation: 'Ignoring someone on purpose — "giving me the cold shoulder".' },
      { prompt: 'The two neighbours argued about a tree for years, but last summer they finally ______.', options: ['buried the hatchet', 'popped the question', 'got on like a house on fire'], answer: 0, explanation: 'Stopped arguing and made peace — "buried the hatchet".' },
      { prompt: 'My dad and I love each other, but we don\'t ______ about politics.', options: ['tie the knot', 'see eye to eye', 'bury the hatchet'], answer: 1, explanation: 'You don\'t agree — "don\'t see eye to eye".' },
      { prompt: 'I introduced my two best friends, and they ______. Now they talk more than we do!', options: ['gave each other the cold shoulder', 'got on like a house on fire', 'tied the knot'], answer: 1, explanation: 'They became great friends very quickly — "got on like a house on fire".' },
      { prompt: 'Since he met Anna, Leo talks about her all the time. He\'s ______.', options: ['head over heels', 'seeing eye to eye', 'burying the hatchet'], answer: 0, explanation: 'Completely in love — "head over heels".' },
    ],
    teacherNotes: [
      'Self-study: the student completes all 7 and checks their score.',
      'In class: after each answer, ask the student to make a sentence about someone they know.',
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
      { q: 'What are weddings like in your country? Where do people usually tie the knot?', model: 'In Mexico, most people tie the knot in a church, and then there is a huge party with music, dancing and lots of food. Some weddings have more than three hundred guests and go on until the morning!' },
      { q: 'Tell me about someone you get on like a house on fire with.', model: 'I get on like a house on fire with my cousin. We are the same age, we like the same films, and we can talk for hours. People sometimes think we are brother and sister!' },
      { q: 'Is there someone you don\'t always see eye to eye with? What do you disagree about?', model: 'My father and I don\'t always see eye to eye about my career. He wants me to work for a big company, but I want to start my own business. We discuss it a lot — politely!' },
      { q: 'Have you ever had to bury the hatchet with a friend or family member? What happened?', model: 'Yes. My best friend and I argued about money when we lived together. We didn\'t speak for two months. Then she sent me a message on my birthday, and we met for coffee and buried the hatchet. Now we\'re closer than ever.' },
      { q: 'What is a romantic way to pop the question in your culture?', model: 'In Japan, some people pop the question at a beautiful restaurant with a view of the city at night. Others choose a special place, like where they had their first date. It\'s usually quite private, not in front of lots of people.' },
    ],
    teacherNotes: [
      'Encourage longer answers — ask follow-up questions like "How did you feel?" or "What happened next?"',
      'Be sensitive: relationships are personal. Let the student talk about friends, family, films or culture if they prefer.',
      'Correction focus: listen for "see eyes to eyes", "tie the rope", and "pop the answer".',
      'Recycling: bonus question with a Lesson 8 idiom: "In a relationship, who should make the first move — or whose court is the ball in?"',
    ],
  },
  // ---------------- PAGE 8: REVIEW ----------------
  {
    type: 'review',
    title: 'Review Quiz',
    emoji: '🏆',
    intro: 'Let\'s see what you remember! This quiz has 6 questions about today\'s relationship idioms, plus 1 question from Lesson 1 and 1 question from Lesson 8.',
    quiz: [
      { prompt: 'Which TWO idioms are about getting married?', options: ['pop the question & tie the knot', 'see eye to eye & bury the hatchet', 'cold shoulder & house on fire'], answer: 0, explanation: '"Pop the question" = ask someone to marry you. "Tie the knot" = get married.' },
      { prompt: 'Which sentence is correct?', options: ['We don\'t see eyes to eyes.', 'We don\'t see eye to eye.', 'We don\'t look eye to eye.'], answer: 1, explanation: 'Always "SEE EYE to EYE".' },
      { prompt: 'Your friend ignores you on purpose after an argument. She is...', options: ['burying the hatchet', 'head over heels', 'giving you the cold shoulder'], answer: 2, explanation: '"Give someone the cold shoulder" = ignore them on purpose.' },
      { prompt: 'Where is "tie the knot" a WRONG choice?', options: ['Talking about a friend\'s wedding', 'Agreeing a business contract', 'Chatting about your parents\' marriage'], answer: 1, explanation: '"Tie the knot" only means GET MARRIED — never for contracts!' },
      { prompt: 'In Korean, "When will we eat your noodles?" means...', options: ['When are you getting married?', 'When are you inviting us to dinner?', 'When are you moving house?'], answer: 0, explanation: 'Long noodles are served at Korean weddings — they mean a long, happy marriage!' },
      { prompt: 'In Arabic, getting married is jokingly called "entering the golden..."', options: ['palace', 'cage', 'tent'], answer: 1, explanation: '"دخل القفص الذهبي" = entered the golden cage. Beautiful — but you can\'t leave!' },
      { prompt: 'From Lesson 1: Two people like each other immediately when they first meet. They...', options: ['hit it off', 'bury the hatchet', 'tie the knot'], answer: 0, explanation: '"Hit it off" = like each other immediately. (Lesson 1)' },
      { prompt: 'From Lesson 8: "Don\'t give up on learning English! Don\'t ______."', options: ['throw in the towel', 'pop the question', 'see eye to eye'], answer: 0, explanation: '"Throw in the towel" = give up. (Lesson 8)' },
    ],
    teacherNotes: [
      'Self-study: the student takes the quiz and screenshots the summary card.',
      'In class: do the quiz quickly, then ask the student to use each idiom in a new sentence without looking.',
      'Next lesson preview: Lesson 10 is "Once in a Blue Moon" — idioms about time — and the final lesson of the course! Ask: "Does time go fast or slow for you these days?"',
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
export default function IdiomsHeadOverHeelsPage() {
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
