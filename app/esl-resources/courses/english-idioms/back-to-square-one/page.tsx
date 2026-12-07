'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

// ============================================================
// English Idioms in Real Life — Lesson 7: Back to Square One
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
const LESSON_NUMBER = 7
const LESSON_TITLE = 'Back to Square One'
const LESSON_SUBTITLE = 'Idioms about problems and mistakes'
const LESSON_EMOJI = '🔁'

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
  { name: 'Sofia', emoji: '👩🏽', from: 'Mexico' },
  { name: 'Omar', emoji: '👨🏽', from: 'Saudi Arabia' },
  { name: 'Yuki', emoji: '👩🏻', from: 'Japan' },
]

const IDIOMS: IdiomCard[] = [
  {
    idiom: 'back to square one',
    meaning: 'Back to the beginning, because the first attempt failed and you must start again.',
    origin: 'There are two popular explanations. Some say it comes from board games like Snakes and Ladders, where bad luck can send you back to the first square. Others say it comes from early BBC football commentary on the radio in the 1920s and 30s, which divided the pitch into numbered squares. Nobody is completely sure!',
    rating: 'use',
    register: 'Neutral — very common at work and in everyday life',
    region: 'UK & US',
    examples: [
      'The client rejected our design, so we\'re back to square one.',
      'My computer crashed and I lost my essay. Back to square one!',
    ],
  },
  {
    idiom: 'get your wires crossed',
    meaning: 'To misunderstand each other, so two people think different things.',
    origin: 'In the early days of the telephone, operators connected calls by plugging wires into a big board. If the wires got crossed, you heard the wrong conversation — or your call went to the wrong person!',
    rating: 'use',
    register: 'Neutral — a polite way to describe a misunderstanding',
    region: 'UK & US',
    examples: [
      'I thought the meeting was at 3, but you said 2. We got our wires crossed.',
      'Sorry, I think we\'ve got our wires crossed — I meant next Friday, not this Friday.',
    ],
  },
  {
    idiom: 'drop the ball',
    meaning: 'To make a mistake by forgetting or failing to do something you were responsible for.',
    origin: 'It comes from sports like American football, baseball, and rugby, where dropping the ball is a big mistake that can cost your team the game. It became popular in business English in the 20th century.',
    rating: 'use',
    register: 'Neutral — very common at work',
    region: 'UK & US (especially American)',
    examples: [
      'I\'m sorry — I dropped the ball. I forgot to send the email.',
      'Someone dropped the ball, and the order never arrived.',
    ],
  },
  {
    idiom: 'cut corners',
    meaning: 'To do something in the cheapest, quickest, or easiest way, often by ignoring rules or doing a lower-quality job.',
    origin: 'Imagine running around a square field. If you run across the corners instead of around them, you save time — but you are not following the proper route! Cutting corners saves time or money, but the result is usually worse.',
    rating: 'use',
    register: 'Neutral — usually a criticism',
    region: 'UK & US',
    examples: [
      'The builders cut corners, and now the roof is leaking.',
      'Don\'t cut corners with safety.',
    ],
  },
  {
    idiom: 'the last straw',
    meaning: 'The final small problem that makes a situation impossible to accept any more.',
    origin: 'It comes from an old proverb: "the straw that broke the camel\'s back". A camel can carry a very heavy load — but if you keep adding more, even one light piece of straw will finally be too much. This proverb exists in Arabic too!',
    rating: 'use',
    register: 'Neutral — OK at work and with friends',
    region: 'UK & US',
    examples: [
      'My flatmate never cleans, and yesterday he ate my dinner. That was the last straw!',
      'The delay was the last straw — we changed suppliers.',
    ],
  },
  {
    idiom: 'make a mountain out of a molehill',
    meaning: 'To treat a small problem as if it were a very big and serious one.',
    origin: 'A molehill is the small pile of earth made by a mole, a small animal that digs underground. Making it into a mountain means making something tiny seem enormous! It has been used in English since the 1500s.',
    rating: 'use',
    register: 'Neutral — but saying it to someone can sound critical',
    region: 'UK & US',
    examples: [
      'It\'s only a small scratch on the car. Don\'t make a mountain out of a molehill.',
      'He makes a mountain out of a molehill every time someone is five minutes late.',
    ],
  },
  {
    idiom: 'learn (something) the hard way',
    meaning: 'To learn something through a bad or painful experience, instead of being told.',
    origin: 'There is an easy way to learn — someone tells you, or you read about it. And there is the hard way — you make the mistake yourself and suffer the result! Most people learn some things the hard way.',
    rating: 'use',
    register: 'Neutral — OK in all situations',
    region: 'UK & US',
    examples: [
      'I learned the hard way to always save my work.',
      'She learned the hard way that you can\'t trust every online seller.',
    ],
  },
]

const PAGES: Page[] = [
  // ---------------- PAGE 1: STORY ----------------
  {
    type: 'story',
    title: 'The Story: The Edinburgh Disaster',
    emoji: '📖',
    intro: 'The four friends have been planning a weekend trip to Edinburgh, in Scotland. Lucas organised the train tickets, Omar organised the hotel... but something has gone very wrong. Read and listen. Can you find the 7 new idioms in purple? Look out for 3 idioms from earlier lessons too!',
    characters: CHARACTERS,
    dialogue: [
      { speaker: 'Lucas', text: 'Bad news, everyone. Our trip to Edinburgh... we\'re **back to square one**.' },
      { speaker: 'Sofia', text: 'What? We planned everything last week!' },
      { speaker: 'Lucas', text: 'I booked the train tickets for Friday the fourteenth. But the fourteenth is a Thursday! I think we **got our wires crossed** about the date.' },
      { speaker: 'Omar', text: 'And I\'m sorry too. I was supposed to book the hotel, but I completely forgot. I really **dropped the ball**.' },
      { speaker: 'Yuki', text: 'Then all the cheap hotels were full, so Lucas booked a hostel. Have you read the reviews? No windows, broken showers...' },
      { speaker: 'Lucas', text: 'I know, I know. I tried to **cut corners** to save money. Bad idea.' },
      { speaker: 'Yuki', text: 'And now the train company says we can\'t change the tickets. Honestly, that\'s **the last straw**!' },
      { speaker: 'Sofia', text: 'Hey, hey, calm down. Let\'s not **make a mountain out of a molehill**. It\'s only a weekend trip.' },
      { speaker: 'Omar', text: 'Sofia\'s right. We lost twenty pounds each. That won\'t break the bank.' },
      { speaker: 'Lucas', text: 'Well, I\'ve **learned the hard way**: always check the calendar twice!' },
      { speaker: 'Sofia', text: 'Let\'s plan it again — together, step by step. We\'re all in the same boat.' },
      { speaker: 'Yuki', text: 'OK. And you know what? Maybe this is a blessing in disguise. Next month, there\'s a big festival in Edinburgh!' },
    ],
    teacherNotes: [
      'Warm-up (3 min): Ask "Have you ever had a travel disaster? What went wrong?"',
      'First read (5 min): The student reads or listens and counts the purple idioms (answer: 7).',
      'Recycling check: ask the student to find the 3 idioms from earlier lessons that are NOT in purple (answer: "break the bank" from Lesson 4, "in the same boat" from Lesson 1, and "a blessing in disguise" from Lesson 3).',
      'Read aloud (5–8 min): Teacher and student take turns reading the parts. With one student, the student reads Lucas and Sofia.',
      'Who made which mistake? Ask the student to match each character to their problem using the idioms.',
    ],
  },
  // ---------------- PAGE 2: GUESS FIRST ----------------
  {
    type: 'guess',
    title: 'Guess First',
    emoji: '🤔',
    intro: 'Before you learn the meanings, try to guess them from the story. Choose an answer — you will see immediately if you are right.',
    quiz: [
      { context: 'Bad news, everyone. Our trip to Edinburgh... we\'re back to square one.', prompt: 'What does "back to square one" mean?', options: ['The trip is cancelled forever', 'They must start planning again from the beginning', 'They must go back home'], answer: 1, explanation: 'The plan failed, so they need to start again. "Back to square one" = back to the beginning.' },
      { context: 'I booked the tickets for Friday the fourteenth. But the fourteenth is a Thursday! We got our wires crossed.', prompt: 'What happened?', options: ['There was a misunderstanding', 'The phone stopped working', 'Lucas lost the tickets'], answer: 0, explanation: 'They understood the date differently. "Get your wires crossed" = misunderstand each other.' },
      { context: 'I was supposed to book the hotel, but I completely forgot. I really dropped the ball.', prompt: 'What does "dropped the ball" mean?', options: ['Played a sport badly', 'Lost something important', 'Failed to do something he was responsible for'], answer: 2, explanation: 'Omar forgot his job. "Drop the ball" = fail to do something you were responsible for.' },
      { context: 'I tried to cut corners to save money. Bad idea.', prompt: 'What did Lucas do?', options: ['Chose the cheapest option, even though it was bad', 'Took a shorter route', 'Cancelled the hostel'], answer: 0, explanation: 'He chose a cheap, bad hostel. "Cut corners" = do something the cheap/easy way, with worse results.' },
      { context: 'And now the train company says we can\'t change the tickets. That\'s the last straw!', prompt: 'What does Yuki mean?', options: ['She wants to drink something', 'This final problem is too much to accept', 'This is the last train'], answer: 1, explanation: 'After many problems, one more is too much. "The last straw" = the final problem that you cannot accept.' },
      { context: 'Let\'s not make a mountain out of a molehill. It\'s only a weekend trip.', prompt: 'What is Sofia saying?', options: ['Let\'s go hiking instead', 'This is a very serious problem', 'Don\'t treat a small problem like a big one'], answer: 2, explanation: '"Make a mountain out of a molehill" = treat a small problem as a big one.' },
      { context: 'I\'ve learned the hard way: always check the calendar twice!', prompt: 'How did Lucas learn this lesson?', options: ['From a teacher', 'From a bad experience', 'From a book'], answer: 1, explanation: 'He learned by making a mistake. "Learn the hard way" = learn from a bad experience.' },
    ],
    teacherNotes: [
      'Let the student answer every question before helping. Ask "Which words helped you guess?"',
      'Point out how the friends react: Yuki gets upset (the last straw), Sofia stays calm (don\'t make a mountain out of a molehill).',
      'Extension: Ask "Who are you in a crisis — Yuki or Sofia?"',
    ],
  },
  // ---------------- PAGE 3: MEET THE IDIOMS ----------------
  {
    type: 'meet',
    title: 'Meet the Idioms',
    emoji: '💡',
    intro: 'Here are the 7 idioms for problems and mistakes from the story. Many of them are very common at work. Look at the 🎚️ notes — some can sound critical if you say them about other people. Tap 🔊 to hear them.',
    idioms: IDIOMS,
    teacherNotes: [
      'Work English: "drop the ball", "get our wires crossed", "back to square one" and "cut corners" are very common in meetings and emails.',
      'Politeness tip: "I dropped the ball" (about yourself) is a strong, honest apology. "You dropped the ball" (about someone else) is a criticism.',
      '"We got our wires crossed" is a polite way to describe a misunderstanding — it does not blame anyone.',
      'Origin focus: "the last straw" comes from "the straw that broke the camel\'s back" — Arabic has exactly the same proverb (see page 4).',
    ],
  },
  // ---------------- PAGE 4: YOUR LANGUAGE ----------------
  {
    type: 'world',
    title: 'Your Language\'s Version',
    emoji: '🌍',
    intro: 'Problems happen in every language! Look for camels, storms in glasses, needles, seeds and domes. Find your language — is it the same, similar, or different?',
    world: [
      {
        idiom: 'the last straw',
        versions: [
          { lang: 'Arabic', flag: '🇸🇦', text: 'القشة التي قصمت ظهر البعير', reading: 'al-qashsha allatī qaṣamat ẓahr al-baʿīr', literal: 'the straw that broke the camel\'s back', match: 'same', rtl: true },
          { lang: 'Chinese', flag: '🇨🇳', text: '压垮骆驼的最后一根稻草', reading: 'yākuǎ luòtuo de zuìhòu yì gēn dàocǎo', literal: 'the last straw that crushes the camel', match: 'same' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'la gota que derramó el vaso', reading: '', literal: 'the drop that made the glass overflow', match: 'different' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'a gota d\'água', reading: '', literal: 'the drop of water', match: 'different' },
          { lang: 'Japanese', flag: '🇯🇵', text: '我慢の限界', reading: 'gaman no genkai', literal: 'the limit of patience', match: 'similar' },
        ],
      },
      {
        idiom: 'make a mountain out of a molehill',
        versions: [
          { lang: 'Arabic', flag: '🇸🇦', text: 'يعمل من الحبة قبة', reading: 'yaʿmal min al-ḥabba qubba', literal: 'he makes a dome out of a seed', match: 'similar', rtl: true },
          { lang: 'Japanese', flag: '🇯🇵', text: '針小棒大', reading: 'shinshō bōdai', literal: 'a small needle becomes a big stick', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '침소봉대', reading: 'chimso-bongdae', literal: 'a small needle becomes a big stick', match: 'similar' },
          { lang: 'Chinese', flag: '🇨🇳', text: '小题大做', reading: 'xiǎo tí dà zuò', literal: 'write a big essay on a small topic', match: 'similar' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'fazer tempestade em copo d\'água', reading: '', literal: 'make a storm in a glass of water', match: 'different' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'ahogarse en un vaso de agua', reading: '', literal: 'drown in a glass of water', match: 'different' },
        ],
      },
      {
        idiom: 'back to square one',
        versions: [
          { lang: 'Japanese', flag: '🇯🇵', text: '振り出しに戻る', reading: 'furidashi ni modoru', literal: 'go back to the start (of a board game)', match: 'same' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'voltar à estaca zero', reading: '', literal: 'go back to stake zero', match: 'similar' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'volver a empezar de cero', reading: '', literal: 'start again from zero', match: 'similar' },
          { lang: 'Arabic', flag: '🇸🇦', text: 'رجعنا لنقطة الصفر', reading: 'rajaʿnā li-nuqṭat aṣ-ṣifr', literal: 'we went back to point zero', match: 'similar', rtl: true },
          { lang: 'Chinese', flag: '🇨🇳', text: '回到原点', reading: 'huí dào yuándiǎn', literal: 'go back to the original point', match: 'similar' },
          { lang: 'Korean', flag: '🇰🇷', text: '원점으로 돌아가다', reading: 'wonjeom-euro doragada', literal: 'go back to the original point', match: 'similar' },
        ],
      },
      {
        idiom: 'learn (something) the hard way',
        versions: [
          { lang: 'Chinese', flag: '🇨🇳', text: '吃一堑，长一智', reading: 'chī yí qiàn, zhǎng yí zhì', literal: 'fall into a ditch, gain some wisdom', match: 'different' },
          { lang: 'Spanish', flag: '🇲🇽', text: 'aprender a palos', reading: '', literal: 'learn with sticks', match: 'different' },
          { lang: 'Portuguese', flag: '🇧🇷', text: 'aprender na marra', reading: '', literal: 'learn by force', match: 'similar' },
          { lang: 'Japanese', flag: '🇯🇵', text: '痛い目にあって学ぶ', reading: 'itai me ni atte manabu', literal: 'learn after a painful experience', match: 'similar' },
        ],
      },
    ],
    worldPrompt: 'Choose one idiom from this page. Explain your language\'s version in English: What do you say? What does it mean word for word? Do you know the story behind it? Which version do you like more?',
    worldModel: 'In Arabic, we say "al-qashsha allatī qaṣamat ẓahr al-baʿīr" — "the straw that broke the camel\'s back". It\'s exactly the same as the full English proverb! I think it makes a lot of sense in Arabic, because camels were very important in Arabia for carrying heavy loads across the desert. Maybe the English idiom came from the same old story.',
    teacherNotes: [
      'Notice: Japanese 針小棒大 and Korean 침소봉대 are the same four-character expression — both borrowed from Chinese characters.',
      'Arabic and Chinese both use the camel for "the last straw" — ask the student why a camel might be a good choice.',
      'Spanish and Portuguese love "a glass of water" for small problems: drowning in it, or making a storm in it!',
      'Ask native speakers to check the versions — is there a more common expression in their country?',
    ],
  },
  // ---------------- PAGE 5: USE IT RIGHT ----------------
  {
    type: 'natural',
    title: 'Use It Right: Natural or Not?',
    emoji: '✅',
    intro: 'These idioms are very common at work — but some can sound like criticism. Read each sentence. Would a native speaker say it? Choose Natural or Not natural. (One sentence uses an idiom from Lesson 6!)',
    natural: [
      { sentence: 'The client didn\'t like the design, so we\'re back to square one.', natural: true, explanation: 'Perfect — they need to start again.' },
      { sentence: 'We\'re back to square zero.', natural: false, explanation: 'In English it is always square ONE (even though Spanish and Portuguese use "zero"!).' },
      { sentence: 'Sorry, I think we got our wires crossed about the time.', natural: true, explanation: 'Correct — a polite way to explain a misunderstanding.' },
      { sentence: 'I dropped the ball and forgot to call the customer. I\'ll do it now.', natural: true, explanation: 'Perfect — an honest apology at work.' },
      { sentence: 'He made a mountain out of a hill.', natural: false, explanation: 'Always a MOLEHILL — the tiny pile of earth makes the contrast.' },
      { sentence: 'That was the last straw! I\'m leaving.', natural: true, explanation: 'Correct — the final problem you can\'t accept.' },
      { sentence: 'That was the last stick!', natural: false, explanation: 'Always the last STRAW.' },
      { sentence: 'I learned it the hard way.', natural: true, explanation: 'Perfect — from a bad experience.' },
      { sentence: 'To a customer who is upset about a late delivery: "Please don\'t make a mountain out of a molehill."', natural: false, explanation: 'The idiom is correct, but the situation is wrong. Saying this to an upset customer sounds rude — it tells them their problem is not important. Say: "I\'m really sorry about the delay. Let me fix this for you."' },
      { sentence: 'I need to brush up on my presentation skills before the conference.', natural: true, explanation: 'Correct — "brush up on" from Lesson 6. Well remembered!' },
    ],
    teacherNotes: [
      'After each answer, ask the student to correct the unnatural sentences out loud.',
      'Discuss item 9: some idioms (make a mountain out of a molehill, cut corners, drop the ball) can sound critical when said about other people. With customers or bosses, be careful!',
      'Grammar: "drop the ball" and "cut corners" change tense normally — "I dropped the ball", "they cut corners" (cut is irregular: cut-cut-cut).',
      'Email phrase to learn: "I think we may have got our wires crossed — I understood that..."',
    ],
  },
  // ---------------- PAGE 6: FILL THE GAP ----------------
  {
    type: 'gap',
    title: 'Fill the Gap',
    emoji: '✏️',
    intro: 'Choose the best idiom for each situation. Think about the meaning AND the situation.',
    quiz: [
      { prompt: 'The bank rejected our loan application. We\'re ______.', options: ['back to square one', 'cutting corners', 'the last straw'], answer: 0, explanation: 'You must start again — "back to square one".' },
      { prompt: 'I thought you were bringing the drinks, and you thought I was! We ______.', options: ['dropped the ball', 'got our wires crossed', 'learned the hard way'], answer: 1, explanation: 'A misunderstanding — "got our wires crossed".' },
      { prompt: 'The cheap phone charger broke after two days. That\'s what happens when companies ______.', options: ['cut corners', 'make a mountain out of a molehill', 'go back to square one'], answer: 0, explanation: 'Doing things cheaply with bad quality — "cut corners".' },
      { prompt: 'My neighbour played loud music every night for a month. Last night he started at 2 a.m. — ______. I called the landlord.', options: ['back to square one', 'the last straw', 'wires crossed'], answer: 1, explanation: 'The final problem you can\'t accept — "the last straw".' },
      { prompt: 'It\'s just one small spelling mistake in the email. Don\'t ______!', options: ['cut corners', 'drop the ball', 'make a mountain out of a molehill'], answer: 2, explanation: 'Don\'t treat a small problem as a big one — "make a mountain out of a molehill".' },
      { prompt: 'Who was supposed to book the meeting room? Someone ______, and now there\'s nowhere to meet.', options: ['dropped the ball', 'learned the hard way', 'got the last straw'], answer: 0, explanation: 'Someone failed to do their job — "dropped the ball".' },
      { prompt: 'I never wore sunscreen, until I got a terrible sunburn in Thailand. I ______.', options: ['got my wires crossed', 'learned the hard way', 'went back to square one'], answer: 1, explanation: 'Learned from a painful experience — "learned the hard way".' },
    ],
    teacherNotes: [
      'Self-study: the student completes all 7 and checks their score.',
      'In class: after each answer, ask the student to tell a short story from their own life with the same idiom.',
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
      { q: 'Tell me about something you learned the hard way.', model: 'I learned the hard way that you should always back up your files. In my last year of university, my laptop broke and I lost my whole final project. I had to start again — back to square one!' },
      { q: 'Have you ever got your wires crossed with someone? What happened?', model: 'Yes! My friend and I agreed to meet "at the station" at 7. I waited at the train station, and she waited at the bus station! We got our wires crossed, and we both waited for an hour.' },
      { q: 'What was "the last straw" that made you change something in your life — a job, a phone, an apartment?', model: 'My old phone was very slow, and the battery only lasted half a day. The last straw was when it turned off in the middle of an important video call. I bought a new phone the next day!' },
      { q: 'Do you know anyone who makes a mountain out of a molehill? Give an example.', model: 'My uncle makes a mountain out of a molehill about everything. If dinner is ten minutes late, he acts like it\'s a disaster! But he\'s very kind, so we just laugh.' },
      { q: 'At work or school, how do you say sorry when you drop the ball?', model: 'I think it\'s best to be honest. I usually say something like, "I\'m really sorry, I dropped the ball on this. I\'ll fix it today." People respect you more when you admit your mistakes.' },
    ],
    teacherNotes: [
      'Encourage longer answers — ask follow-up questions like "What did you do next?" or "What did you learn?"',
      'Correction focus: listen for "square zero", "a mountain out of a hill", and "the last stick".',
      'Recycling: bonus question with a Lesson 6 idiom: "Have you ever burned the midnight oil because you dropped the ball?"',
      'Work English: ask the student to write a short apology email using "drop the ball" or "got our wires crossed".',
    ],
  },
  // ---------------- PAGE 8: REVIEW ----------------
  {
    type: 'review',
    title: 'Review Quiz',
    emoji: '🏆',
    intro: 'Let\'s see what you remember! This quiz has 6 questions about today\'s idioms, plus 1 question from Lesson 5 and 1 question from Lesson 6.',
    quiz: [
      { prompt: 'Which idiom is a POLITE way to describe a misunderstanding without blaming anyone?', options: ['You dropped the ball.', 'We got our wires crossed.', 'That\'s the last straw.'], answer: 1, explanation: '"We got our wires crossed" = we misunderstood each other. It doesn\'t blame anyone.' },
      { prompt: 'Which sentence is correct?', options: ['We\'re back to square zero.', 'We\'re back to square one.', 'We\'re back to the first square.'], answer: 1, explanation: 'Always "back to square ONE".' },
      { prompt: '"The last straw" comes from an old proverb about...', options: ['a horse and a cart', 'a camel\'s back', 'a farmer\'s field'], answer: 1, explanation: '"The straw that broke the camel\'s back" — Arabic and Chinese have the same proverb!' },
      { prompt: 'Where is "Don\'t make a mountain out of a molehill" a BAD choice?', options: ['Joking with a friend who is worried about a tiny scratch', 'Speaking to an upset customer', 'Talking to your brother about a small mistake'], answer: 1, explanation: 'To an upset customer, it sounds rude — like their problem doesn\'t matter.' },
      { prompt: 'In Portuguese, making a small problem big is "fazer tempestade em copo d\'água". What does it mean?', options: ['make a storm in a glass of water', 'drown in the sea', 'make a dome out of a seed'], answer: 0, explanation: '"Make a storm in a glass of water." (The dome and seed is Arabic!)' },
      { prompt: 'The builders used cheap materials to finish faster. They...', options: ['cut corners', 'learned the hard way', 'got their wires crossed'], answer: 0, explanation: '"Cut corners" = do something cheaply or quickly, with worse quality.' },
      { prompt: 'From Lesson 5: "I had a bad cold, but now I\'m ______."', options: ['under the weather', 'on the mend', 'run-down'], answer: 1, explanation: '"On the mend" = getting better. (Lesson 5)' },
      { prompt: 'From Lesson 6: "I tried to read the contract, but ______."', options: ['it was all Greek to me', 'I passed with flying colours', 'I was the teacher\'s pet'], answer: 0, explanation: '"It\'s all Greek to me" = I don\'t understand it. (Lesson 6)' },
    ],
    teacherNotes: [
      'Self-study: the student takes the quiz and screenshots the summary card.',
      'In class: do the quiz quickly, then ask the student to use each idiom in a new sentence without looking.',
      'Next lesson preview: Lesson 8 is "Move the Goalposts" — sport and football idioms. Ask: "What is your favourite sport? Which team do you support?"',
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
export default function IdiomsBackToSquareOnePage() {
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
