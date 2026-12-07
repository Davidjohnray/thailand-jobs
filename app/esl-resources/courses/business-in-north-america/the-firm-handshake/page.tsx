'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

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

const COLOR = '#1d4ed8'
const COLORS = { main: '#1d4ed8', dark: '#172554', light: '#3b82f6', pale: '#eff6ff', border: '#bfdbfe' }

const PAGES = [
  {
    title: 'First Impressions in North America',
    emoji: '🤝',
    reading: `You arrive for your first meeting at a technology company in Chicago. The manager walks towards you, smiles widely, looks you straight in the eye, and gives you a strong handshake. "Hi! I'm Mike. Great to meet you! How are you?" Before you can answer the question, he is already walking you to the meeting room.

Welcome to business in North America — the United States and Canada.

Compared to much of Asia, North American business culture is informal, fast, and friendly on the surface. People use first names immediately, even with senior managers. They smile a lot, make strong eye contact, and start with a few minutes of light small talk before getting down to business.

Compared to Latin America, North Americans are friendly but less physical. A handshake is the standard greeting — kisses on the cheek and hugs are for close friends and family, not for business partners.

First impressions happen fast here. Many people believe they decide what they think of you in the first few seconds. A weak handshake, avoiding eye contact, or not smiling can make you seem nervous, unfriendly, or even dishonest — even if you are just being polite in your own culture.

In this lesson, you will learn how North Americans greet each other, how to use names, what "How are you?" really means, how to make small talk, and how body language works in the USA and Canada.`,
    vocab: [
      { word: 'Informal', definition: 'Relaxed and friendly, without strict rules or ceremony.' },
      { word: 'Eye contact', definition: 'Looking directly at another person\'s eyes while you talk.' },
      { word: 'Small talk', definition: 'Light, friendly conversation about everyday topics.' },
      { word: 'On the surface', definition: 'How something seems at first, which may be different from the deeper reality.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'How do people greet each other at a first business meeting in your country?',
      'What do you think is the most important part of a good first impression?',
    ],
  },
  {
    title: 'The Handshake and Eye Contact',
    emoji: '✋',
    reading: `In the USA and Canada, the handshake is the standard business greeting for everyone — men and women, young and old, junior and senior.

A good North American handshake is firm, but not painful. It usually lasts two or three seconds, with two or three small up-and-down movements. A weak or "limp" handshake can make you seem shy or uninterested. A very hard handshake can seem aggressive. Aim for the middle.

While you shake hands, make eye contact and smile. In many Asian cultures, lowering your eyes shows respect, especially to a senior person. In North America, it can send the opposite message. Looking away may make people think you are nervous, bored, or hiding something. Strong eye contact shows confidence and honesty.

You do not need to bow. If you bow out of habit, most people will understand — but a handshake is what they expect.

Business people usually stand up to shake hands, even when they are sitting down when someone arrives. They also shake hands again when saying goodbye after a first meeting.

Hugs and cheek kisses are not normal in business, especially at a first meeting. But if you have worked with someone for a long time, they may give you a friendly hug — let the other person start it.

If you do not shake hands with the opposite sex for religious reasons, that is fine. Smile, place your hand on your heart, and say "Nice to meet you." Most North Americans will respect it.`,
    vocab: [
      { word: 'Firm', definition: 'Strong and steady, but not too hard.' },
      { word: 'Limp', definition: 'Soft and weak, without strength.' },
      { word: 'Aggressive', definition: 'Behaving in a forceful or threatening way.' },
      { word: 'Out of habit', definition: 'Because you always do it, without thinking.' },
    ],
    phrases: [
      { en: 'Great to meet you!', local: '👉 What it means: A normal, friendly greeting. It doesn\'t mean they think you are "great" — it\'s just polite.', phonetic: '', note: 'Reply: "Great to meet you too!" Say it with a smile and a firm handshake.' },
      { en: 'Let me introduce you to...', local: '👉 What it means: I\'m going to take you to meet someone. Get ready to shake hands!', phonetic: '', note: 'Stand up if you are sitting down.' },
      { en: 'Please, call me Jennifer.', local: '👉 What it means: Use my first name — don\'t call me "Ms. Brown".', phonetic: '', note: 'Using the title after this can feel cold and too formal.' },
      { en: 'It was a pleasure meeting you.', local: '👉 What it means: Goodbye — the meeting is over.', phonetic: '', note: 'Shake hands again and make eye contact as you leave.' },
    ],
    discussion: [
      'In your culture, is it respectful to look directly at a senior person\'s eyes? Why or why not?',
      'Would you find it easy or difficult to give a firm handshake? Why?',
      'If you can\'t shake hands for personal or religious reasons, how would you explain it politely?',
    ],
  },
  {
    title: 'First Names from Day One',
    emoji: '🏷️',
    reading: `One of the biggest surprises for many visitors is how quickly North Americans use first names.

In many companies in the USA and Canada, everyone uses first names — interns, managers, and even the CEO. If the head of the company introduces herself as "Sarah", call her Sarah. Calling her "President Smith" or "Ms. Smith" again and again can create distance and make her feel uncomfortable.

This does not mean there is no hierarchy. Everyone still knows who the boss is! Using first names is about creating a friendly, equal atmosphere — but decisions still come from the top.

When should you use titles? In a first email to someone you have never met, "Dear Ms. Johnson" or "Hi Ms. Johnson" is safe. Use "Ms." for women unless you know they prefer "Mrs." — "Ms." does not show if a woman is married. Medical doctors are usually called "Dr." by patients. In very traditional industries, such as law and banking, people may be a little more formal at first.

The golden rule: listen to how the other person introduces themselves. If they say, "Hi, I'm David Miller — call me Dave," then call him Dave! If they reply to your formal email with just their first name, use their first name next time.

Nicknames are common too: Robert becomes Bob or Rob, Katherine becomes Kate or Katie, and William becomes Will or Bill. If you are not sure, ask: "Do you prefer Robert or Rob?"

Many international employees choose an English nickname. That is your choice — it is also perfectly fine to ask people to use your real name and help them pronounce it.`,
    vocab: [
      { word: 'Intern', definition: 'A student or young person working in a company for a short time to gain experience.' },
      { word: 'Distance', definition: 'Here: a feeling of not being close or friendly with someone.' },
      { word: 'Nickname', definition: 'A short or informal name used instead of someone\'s real name.' },
      { word: 'Pronounce', definition: 'To say a word or name with the correct sounds.' },
    ],
    phrases: [
      { en: 'Just call me Dave.', local: '👉 What it means: Stop using "Mr. Miller" — we are informal here.', phonetic: '', note: 'From now on, use "Dave" — even if he is your boss.' },
      { en: 'Do you prefer Robert or Rob?', local: '👉 What it means: I want to use the name you like. (This is polite, not strange!)', phonetic: '', note: 'A great question when you are not sure about nicknames.' },
      { en: 'It\'s pronounced "Yoo-kee".', local: '👉 What it means: Please say my name correctly — it\'s important to me.', phonetic: '', note: 'Teaching people to say your name is normal and respected.' },
      { en: 'Hi Ms. Johnson, ... / Best, Tom', local: '👉 What it means: Formal first email — then informal sign-off with first name.', phonetic: '', note: 'If she replies "Hi Tom, ... Laura", use "Hi Laura" next time.' },
    ],
    discussion: [
      'Would you feel comfortable calling the CEO of your company by her first name? Why or why not?',
      'Do you use (or would you use) an English nickname? Why?',
      'In your culture, how do people show respect to senior people with names and titles?',
    ],
  },
  {
    title: '"How Are You?" Is Not a Question',
    emoji: '💬',
    reading: `"Hi! How are you?" You will hear this many times every day in North America — from colleagues, shop assistants, waiters, and people in the lift. But here is the secret: it is usually not a real question. It is just another way of saying "Hello."

The expected answer is short and positive: "Good, thanks! How are you?" or "Great, thanks — you?" Then the conversation moves on.

Many visitors make one of two mistakes. The first is to give a long, honest answer: "Actually, I\'m very tired, I didn\'t sleep well, and my back hurts..." This is fine with a close friend, but with a colleague in the corridor, it can make them uncomfortable. The second mistake is not answering at all, which can seem cold.

Other common greetings work in the same way:
"How's it going?" — "Good, how about you?"
"How are you doing?" — "Doing well, thanks!"
"What's up?" — "Not much! You?" (This one is casual — use it with friends and colleagues your age.)
"How was your weekend?" — This one IS a small real question. Give a short, friendly answer: "Great! I went hiking with my family. How about yours?"

Canadians use all of these, and you may also hear "How's it going, eh?" in some parts of Canada.

If someone really wants to know how you are — for example, a close colleague who knows you have been ill — they will usually show it: "How are you feeling? Are you better?"`,
    vocab: [
      { word: 'Shop assistant', definition: 'A person whose job is to help customers in a shop.' },
      { word: 'Expected', definition: 'What people think will happen or should happen.' },
      { word: 'Corridor', definition: 'A long passage inside a building, with doors to rooms.' },
      { word: 'Casual', definition: 'Relaxed and informal.' },
    ],
    phrases: [
      { en: 'How are you?', local: '👉 What it means: Hello! (Usually not a real question.)', phonetic: '', note: 'Answer: "Good, thanks! How are you?" Keep it short and positive.' },
      { en: 'What\'s up?', local: '👉 What it means: Hi! (Casual.) It doesn\'t mean "look up"!', phonetic: '', note: 'Answer: "Not much! You?"' },
      { en: 'How\'s it going?', local: '👉 What it means: Hello, how are things? (Friendly, casual.)', phonetic: '', note: 'Answer: "Pretty good, thanks. How about you?"' },
      { en: 'Have a good one!', local: '👉 What it means: Goodbye — have a good day/evening/weekend.', phonetic: '', note: 'Answer: "You too!" — very common in shops and offices.' },
    ],
    discussion: [
      'What do people say instead of "hello" in your language? Do they ask questions that are not real questions?',
      'How do you feel when someone asks "How are you?" and doesn\'t wait for the answer?',
      'Practise: Greet the AI like a North American colleague in a corridor.',
    ],
  },
  {
    title: 'Small Talk 101',
    emoji: '☕',
    reading: `Before most meetings, phone calls, and video calls in North America, there are two to five minutes of small talk. It is short — much shorter than in Latin America — but it is important. Small talk shows that you are friendly and relaxed, and it builds a little connection before business starts.

Safe topics for small talk:
The weather — especially in Canada, where winter is a national conversation topic!
The weekend — "Did you do anything fun this weekend?"
Travel — "How was your flight?"
Sports — American football, baseball, and basketball in the USA; ice hockey in Canada.
Food and restaurants — "Have you tried any good restaurants here?"
Films, TV series, and the local city.

Topics to avoid, especially with people you don't know well:
Salary and money — "How much do you earn?" is very rude.
Age, weight, and appearance — "How old are you?" or "You look tired" can offend.
Marital status and children — "Why aren't you married?" is too personal.
Religion and politics — these can be very sensitive, especially in the USA.

A good small talk technique is to ask open questions and show interest. Follow up on the answer: "Oh, you went skiing? Where did you go?" Share a little about yourself too.

North Americans also like to end small talk clearly before business: "OK, shall we get started?" or "Alright, let's dive in." When you hear this, it's time to focus on the meeting.`,
    vocab: [
      { word: 'Connection', definition: 'A relationship or feeling of understanding between people.' },
      { word: 'Appearance', definition: 'The way someone looks.' },
      { word: 'Marital status', definition: 'Whether a person is married, single, divorced, etc.' },
      { word: 'Open question', definition: 'A question that needs more than a "yes" or "no" answer.' },
    ],
    phrases: [
      { en: 'Did you do anything fun this weekend?', local: '👉 What it means: Let\'s chat for a minute before we start.', phonetic: '', note: 'Give a short, positive answer and ask the same question back.' },
      { en: 'Crazy weather we\'re having, huh?', local: '👉 What it means: Let\'s talk about something safe and friendly.', phonetic: '', note: 'The weather is the safest small talk topic in North America.' },
      { en: 'OK, shall we get started? / Let\'s dive in.', local: '👉 What it means: Small talk is over — business starts now.', phonetic: '', note: 'Stop chatting and focus on the meeting.' },
      { en: 'That\'s a great question!', local: '👉 What it means: Often just a polite way to start an answer — not always a compliment.', phonetic: '', note: 'Don\'t be surprised if they say it to every question!' },
    ],
    discussion: [
      'Which small talk topics are safe in your country? Which are not?',
      'Is it rude to ask someone\'s age or salary in your culture?',
      'Practise: Make two minutes of small talk with the AI before a business meeting.',
    ],
  },
  {
    title: 'Personal Space and Body Language',
    emoji: '🧍',
    reading: `North Americans usually like more personal space than people in Latin America or the Middle East — and sometimes less than people in Japan or Korea.

In business, people usually stand about an arm's length apart — around 60 to 90 centimetres. If you stand closer, the other person may step back. They are not being unfriendly; they just feel more comfortable with more space.

Touching is limited in business. A handshake is fine. A light touch on the arm or a pat on the shoulder may happen between colleagues who know each other well. But hugging, touching someone's face or hair, or holding someone's arm while talking can make people uncomfortable — and in some workplaces, it can even lead to a complaint.

Smiling is very important. North Americans smile a lot — at colleagues, customers, and even strangers. A serious face that is normal in some cultures can look unfriendly or unhappy here.

Some other body language tips:
Thumbs up and "OK" signs are positive in North America.
Pointing at a person with one finger can seem rude, but pointing at objects is fine.
Sitting with one ankle on your knee is normal and relaxed, even in business.
Nodding means "yes" or "I understand" — and North Americans nod a lot while listening.
Crossing your arms can look defensive or closed, even if you are just cold!

Canadians follow very similar rules to Americans, though some people say Canadians are a little more reserved.`,
    vocab: [
      { word: 'Personal space', definition: 'The area around your body that you feel belongs to you.' },
      { word: 'Arm\'s length', definition: 'The distance from your shoulder to your hand.' },
      { word: 'Complaint', definition: 'A statement that you are unhappy or that something is wrong.' },
      { word: 'Defensive', definition: 'Showing that you feel attacked or want to protect yourself.' },
    ],
    phrases: [
      { en: '(Stepping back slightly while talking)', local: '👉 What it means: You are standing a little too close for me.', phonetic: '', note: 'Don\'t follow them — give them a little more space.' },
      { en: '(A big smile with a "Hey!")', local: '👉 What it means: Friendly politeness — not necessarily friendship.', phonetic: '', note: 'Smile back! A serious face can seem unfriendly.' },
      { en: 'Thumbs up 👍', local: '👉 What it means: Great! / OK! / Good job!', phonetic: '', note: 'Positive in North America (but rude in some other countries).' },
      { en: 'Uh-huh / Mm-hmm (with nodding)', local: '👉 What it means: I\'m listening, keep going.', phonetic: '', note: 'Like Japanese "aizuchi" — it doesn\'t always mean "I agree".' },
    ],
    discussion: [
      'How close do people stand when they talk in your country? Compare with North America.',
      'Do people in your culture smile at strangers? Why or why not?',
      'Which North American body language rule would be hardest for you to follow?',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. Something has gone wrong — or is about to. What should the person do?

Situation 1: The Gentle Handshake
Kenji, from Japan, meets an American client in New York. He bows slightly, gives a soft handshake, and looks down at the floor to show respect. Later, the client tells a colleague that Kenji "seemed nervous and not very confident". What happened? What could Kenji do next time?

Situation 2: The Title
Ji-hoon, from Korea, starts a new job in Toronto. His manager says, "Hi, I'm Rachel — welcome to the team!" For three weeks, Ji-hoon calls her "Manager Thompson". She looks a little uncomfortable every time. Why? What should he do?

Situation 3: The Long Answer
Mariana, from Brazil, is getting coffee in the office kitchen in Chicago. A colleague says, "Hey Mariana, how are you?" Mariana tells him about her difficult week, her sick cat, and her problems with her landlord. After a few minutes, her colleague looks at his watch and leaves quickly. What went wrong?

Situation 4: The Personal Question
At a networking event in San Francisco, Wei, from China, meets a woman who works in marketing. Trying to be friendly, he asks, "How old are you? Are you married? How much do you earn?" She smiles politely and walks away. Why? What would be better small talk?

Situation 5: Standing Close
Carlos, from Mexico, is talking to an American colleague at a conference. He stands close and touches his colleague's arm while he speaks. His colleague keeps stepping back. Carlos thinks his colleague doesn't like him. What is really happening?`,
    vocab: [
      { word: 'Confident', definition: 'Feeling sure about yourself and your abilities.' },
      { word: 'Landlord', definition: 'A person who rents a house or flat to someone.' },
      { word: 'Networking event', definition: 'A meeting where people go to make business contacts.' },
      { word: 'Conference', definition: 'A large formal meeting where people discuss a topic.' },
    ],
    phrases: [],
    discussion: [
      'Which situation would be the most uncomfortable for you? Why?',
      'Choose one situation. Practise the correct greeting or small talk with the AI.',
      'Have you ever made a first-impression mistake in another culture?',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

First impressions: North American business culture is informal, fast, and friendly on the surface. First impressions are made quickly.

The handshake: Firm (not too soft, not too hard), two or three seconds, with eye contact and a smile. Stand up to shake hands. Eye contact shows confidence and honesty. Hugs and kisses are not normal in business.

First names: Use first names quickly, even with senior managers — if they introduce themselves that way. Use "Ms." in a first formal email. Ask about nicknames. It is fine to teach people how to pronounce your name.

"How are you?": Usually just a greeting. Answer "Good, thanks! How are you?" Keep it short and positive. "What's up?" — "Not much!" "Have a good one!" — "You too!"

Small talk: Two to five minutes before business. Safe topics: weather, weekend, travel, sports, food. Avoid: salary, age, weight, marital status, religion, and politics. "Let's dive in" means small talk is over.

Body language: Stand about an arm's length apart. Smile a lot. Limited touching. Nodding means "I'm listening". Crossing arms can look defensive.

Compared to Asia, North Americans are more informal and direct. Compared to Latin America, they are less physical and get to business faster.`,
    vocab: [
      { word: 'Surface', definition: 'The outside or top layer of something.' },
      { word: 'Senior', definition: 'Having a higher position or more experience.' },
      { word: 'Sensitive', definition: 'Likely to upset people, so you need to be careful.' },
      { word: 'Physical', definition: 'Connected with the body, such as touching.' },
    ],
    phrases: [],
    discussion: [
      'What is the biggest difference between first meetings in North America and in your country?',
      'Compare greetings in North America, Latin America, and Asia. Which style do you prefer?',
      'What advice would you give a friend going to a business meeting in the USA or Canada for the first time?',
      'What was the most useful thing you learned in this lesson?',
    ],
  },
]

async function fetchTranslation(text: string, lang: string, type: 'word' | 'question' | 'message'): Promise<string> {
  const systems: Record<string, string> = {
    word: `You are a language learning assistant. Translate this English vocabulary entry to ${lang}. Return ONLY the translated word and a brief explanation in ${lang} (max 25 words). No extra text, no English.`,
    question: `You are a translator. Translate this English discussion question to ${lang}. Return ONLY the translated question. No extra text.`,
    message: `You are a translator. Translate this English text to ${lang}. Return ONLY the translation. No extra text.`,
  }
  const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: systems[type], messages: [{ role: 'user', content: text }] }) })
  const data = await res.json()
  return data.content || ''
}

function TranslateBtn({ text, type, lang, onTranslated }: { text: string; type: 'word' | 'question' | 'message'; lang: string; onTranslated: (t: string) => void }) {
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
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
      style={{ background: isDisabled ? '#f3f4f6' : done ? '#f0fdf4' : '#1d4ed815', color: isDisabled ? '#d1d5db' : done ? '#16a34a' : COLOR, border: `1px solid ${isDisabled ? '#e5e7eb' : done ? '#86efac' : '#1d4ed840'}`, padding: '2px 8px', borderRadius: '6px', fontSize: '12px', cursor: isDisabled ? 'not-allowed' : done ? 'default' : 'pointer', fontWeight: '700', flexShrink: 0, transition: 'all 0.2s' }}>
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
      style={{ background: playing ? COLOR : '#1d4ed815', color: playing ? 'white' : COLOR, border: `1px solid ${COLOR}40`, padding: '2px 10px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: '700', flexShrink: 0, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '4px' }}>
      {loading ? '...' : playing ? '⏹ Stop' : '🔊'}
    </button>
  )
}

type Message = { role: 'user' | 'assistant'; content: string; translation?: string }

function ConversationBox({ question, translationLang, speed }: { question: string; translationLang: string; speed: number }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const [interimText, setInterimText] = useState('')
  const [open, setOpen] = useState(false)
  const recognitionRef = useRef<any>(null)
  const transcriptRef = useRef('')

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is "The Firm Handshake — first impressions in the USA and Canada: handshakes, eye contact, first names, "How are you?", small talk topics and body language". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: Message = { role: 'user', content: text.trim() }
    const updated = [...messages, userMsg]
    setMessages(updated); setInput(''); setLoading(true)
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: SYSTEM, messages: updated.map(m => ({ role: m.role, content: m.content })) }) })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.content || 'Sorry, try again.' }])
    } catch { setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error — please try again.' }]) }
    setLoading(false)
  }

  const setMessageTranslation = (idx: number, translation: string) => {
    setMessages(prev => prev.map((m, i) => i === idx ? { ...m, translation } : m))
  }

  const startVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) { alert('Voice input requires Chrome browser.'); return }
    transcriptRef.current = ''
    const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true
    r.onstart = () => { setListening(true); setInterimText('') }
    r.onresult = (e: any) => {
      let final = ''; let interim = ''
      for (let i = 0; i < e.results.length; i++) {
        if (e.results[i].isFinal) { final += e.results[i][0].transcript + ' ' }
        else { interim += e.results[i][0].transcript }
      }
      transcriptRef.current = final; setInterimText(final + interim)
    }
    r.onerror = () => { setListening(false); setInterimText('') }
    r.onend = () => {
      setListening(false)
      const text = transcriptRef.current.trim() || interimText.trim()
      if (text) { setInterimText(''); transcriptRef.current = ''; sendMessage(text) }
      else { setInterimText(''); transcriptRef.current = '' }
    }
    recognitionRef.current = r; r.start()
  }
  const stopVoice = () => { recognitionRef.current?.stop() }
  const currentLang = LANGUAGES.find(l => l.value === translationLang)

  if (!open) return (
    <button onClick={() => setOpen(true)} style={{ marginTop: '8px', width: '100%', background: 'rgba(191,219,254,0.12)', border: '2px dashed rgba(191,219,254,0.45)', borderRadius: '12px', padding: '10px', color: '#bfdbfe', fontWeight: '700', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
      🤖 Practice answering with AI
    </button>
  )

  return (
    <div style={{ marginTop: '8px', background: '#eff6ff', borderRadius: '14px', border: `2px solid ${COLOR}30`, overflow: 'hidden' }}>
      <div style={{ background: COLOR, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: 'white', fontWeight: '700', fontSize: '13px' }}>🤖 AI Conversation Partner</span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={() => setMessages([])} style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '8px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}>🔄 Reset</button>
          <button onClick={() => setOpen(false)} style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '8px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}>✕ Close</button>
        </div>
      </div>
      {messages.length === 0 && <div style={{ padding: '14px 16px', color: '#6b7280', fontSize: '13px', lineHeight: '1.6', borderBottom: `1px solid ${COLORS.border}` }}>💡 Type your answer or tap <strong>🎤 Start Recording</strong> — speak your full answer, then tap <strong>⏹ Stop & Send</strong>.</div>}
      {messages.length > 0 && (
        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '320px', overflowY: 'auto' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{ fontSize: '20px', flexShrink: 0 }}>{m.role === 'user' ? '🧑‍🎓' : '🤖'}</div>
              <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', gap: '4px', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{ background: m.role === 'user' ? COLOR : 'white', color: m.role === 'user' ? 'white' : '#374151', padding: '10px 14px', borderRadius: m.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px', fontSize: '14px', lineHeight: '1.6', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', border: m.role === 'assistant' ? '1px solid #e5e7eb' : 'none' }}>{m.content}</div>
                {m.role === 'assistant' && !m.translation && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShortListenBtn text={m.content} />
                    <TranslateBtn text={m.content} type="message" lang={translationLang} onTranslated={(t) => setMessageTranslation(i, t)} />
                  </div>
                )}
                {m.translation && <div style={{ background: '#eff6ff', border: `1px solid ${COLORS.border}`, borderRadius: '10px', padding: '8px 12px', fontSize: '13px', color: '#374151', lineHeight: '1.5' }}><span style={{ color: COLOR, fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '3px' }}>🌍 {currentLang?.label}</span>{m.translation}</div>}
              </div>
            </div>
          ))}
          {loading && <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><span style={{ fontSize: '20px' }}>🤖</span><div style={{ background: 'white', padding: '10px 14px', borderRadius: '4px 16px 16px 16px', fontSize: '14px', color: '#9ca3af', border: '1px solid #e5e7eb' }}>Thinking...</div></div>}
        </div>
      )}
      <div style={{ padding: '12px 16px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
        <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input) } }} placeholder="Type your answer here..." rows={2} style={{ flex: 1, padding: '10px 12px', borderRadius: '10px', border: '2px solid #e5e7eb', fontSize: '14px', outline: 'none', resize: 'none', fontFamily: 'inherit', lineHeight: '1.5' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button onClick={listening ? stopVoice : startVoice} style={{ background: listening ? '#ef4444' : '#22c55e', color: 'white', border: 'none', width: '42px', height: '42px', borderRadius: '10px', fontSize: '18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: listening ? '0 0 0 4px rgba(239,68,68,0.3)' : 'none', transition: 'all 0.2s' }}>{listening ? '⏹' : '🎤'}</button>
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading} style={{ background: input.trim() && !loading ? COLOR : '#e5e7eb', color: input.trim() && !loading ? 'white' : '#9ca3af', border: 'none', width: '42px', height: '42px', borderRadius: '10px', fontSize: '18px', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>➤</button>
        </div>
      </div>
      {listening && (
        <div style={{ padding: '10px 16px 14px', borderTop: '1px solid #fee2e2', background: '#fef2f2' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', animation: 'pulse 1s infinite', flexShrink: 0 }} /><span style={{ color: '#ef4444', fontSize: '12px', fontWeight: '700' }}>Recording... speak your full answer</span></div>
            <button onClick={stopVoice} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 16px', borderRadius: '10px', fontWeight: '800', fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(239,68,68,0.4)' }}>⏹ Stop & Send</button>
          </div>
          <div style={{ background: 'white', borderRadius: '10px', padding: '10px 14px', fontSize: '14px', color: interimText ? '#374151' : '#9ca3af', lineHeight: '1.6', border: '1px solid #fca5a5', fontStyle: 'italic', minHeight: '40px' }}>{interimText || 'Waiting for speech...'}</div>
        </div>
      )}
    </div>
  )
}

export default function TheFirmHandshakePage() {
  const [currentPage, setCurrentPage] = useState(0)
  const [speed, setSpeed] = useState(0.9)
  const [translationLang, setTranslationLang] = useState('none')
  const [audioState, setAudioState] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const blobUrlRef = useRef<string | null>(null)
  const [vocabTranslations, setVocabTranslations] = useState<Record<string, string>>({})
  const [questionTranslations, setQuestionTranslations] = useState<Record<string, string>>({})
  const [selectedText, setSelectedText] = useState<string | null>(null)
  const [lookupDef, setLookupDef] = useState('')
  const [lookupTranslation, setLookupTranslation] = useState('')
  const [lookupLoading, setLookupLoading] = useState(false)

  const page = PAGES[currentPage]
  const currentLang = LANGUAGES.find(l => l.value === translationLang)

  // Stop ALL audio on page change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.onended = null
      audioRef.current = null
    }
    if (blobUrlRef.current) { URL.revokeObjectURL(blobUrlRef.current); blobUrlRef.current = null }
    setAudioState('idle')
    setVocabTranslations({})
    setQuestionTranslations({})
    setSelectedText(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage])

  // Update playback rate when speed changes
  useEffect(() => {
    if (audioRef.current) { audioRef.current.playbackRate = speed }
  }, [speed])

  // Main page audio: play / pause / resume
  const handlePageAudio = async () => {
    if (audioState === 'playing' && audioRef.current) {
      audioRef.current.pause()
      setAudioState('paused')
      return
    }
    if (audioState === 'paused' && audioRef.current) {
      audioRef.current.play()
      setAudioState('playing')
      return
    }
    // New playback
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null }
    if (blobUrlRef.current) { URL.revokeObjectURL(blobUrlRef.current); blobUrlRef.current = null }
    setAudioState('loading')
    try {
      const res = await fetch('/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: page.reading }) })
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

  // Text highlight lookup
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
  }, [translationLang])

  const handleLookup = async (text: string) => {
    if (!text || text.length < 2) return
    setSelectedText(text); setLookupDef(''); setLookupTranslation(''); setLookupLoading(true)
    // Speak the word
    if (typeof window !== 'undefined') { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = 0.85; window.speechSynthesis.speak(u) }
    const isPhrase = text.includes(' ')
    try {
      if (translationLang === 'none') {
        const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: isPhrase ? 'You are an English dictionary for B1 learners. Respond with ONLY one sentence (max 20 words) explaining what the phrase means. No extra text.' : 'You are an English dictionary for B1 learners. Respond with ONLY one sentence (max 15 words) defining this word. No extra text.', messages: [{ role: 'user', content: isPhrase ? `What does "${text}" mean?` : `Define: "${text}"` }] }) })
        const data = await res.json(); setLookupDef(data.content || 'No definition found.')
      } else {
        const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: `You are a language learning assistant for B1 English students. Respond ONLY with valid JSON (no markdown, no backticks): {"definition": "one simple English sentence max 15 words", "translation": "the word/phrase in ${translationLang} with a brief explanation in ${translationLang}, max 25 words"}`, messages: [{ role: 'user', content: `Word or phrase: "${text}"` }] }) })
        const data = await res.json()
        try { const parsed = JSON.parse(data.content); setLookupDef(parsed.definition || 'No definition found.'); setLookupTranslation(parsed.translation || '') }
        catch { setLookupDef(data.content || 'No definition found.'); setLookupTranslation('') }
      }
    } catch { setLookupDef('Could not load definition.') }
    setLookupLoading(false)
  }

  const goNext = () => { if (currentPage < PAGES.length - 1) setCurrentPage(currentPage + 1) }
  const goPrev = () => { if (currentPage > 0) setCurrentPage(currentPage - 1) }

  return (
    <main style={{ background: '#f4f6fa', minHeight: '100vh', paddingBottom: '100px' }}>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}} @keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>

      {/* HEADER */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.main} 60%, ${COLORS.light} 100%)`, padding: '40px 24px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <Link href="/esl-resources/courses/business-in-north-america" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '16px' }}>← Business in North America</Link>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '64px', flexShrink: 0 }}>🤝</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 1 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>The Firm Handshake</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>First impressions, names and small talk</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
            {['✍️ Highlight any text', '🌍 13-language translation', '🤖 AI conversation partner', '🎤 Push-to-talk voice', '🔊 4-speed audio', '🔊 Pause & resume'].map(f => (
              <span key={f} style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '20px', color: 'rgba(255,255,255,0.85)', fontSize: '11px', fontWeight: '600' }}>{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTROLS BAR */}
      <section style={{ background: 'white', borderBottom: '1px solid #eee', padding: '12px 24px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ color: '#888', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>🔊 Speed:</span>
            {SPEEDS.map(s => (
              <button key={s.value} onClick={() => setSpeed(s.value)} style={{ padding: '3px 10px', borderRadius: '20px', border: '2px solid', borderColor: speed === s.value ? COLOR : '#e5e7eb', background: speed === s.value ? COLOR : 'white', color: speed === s.value ? 'white' : '#555', fontWeight: '700', fontSize: '11px', cursor: 'pointer', transition: 'all 0.2s' }}>{s.label}</button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#888', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>🌍</span>
            <select value={translationLang} onChange={e => { setTranslationLang(e.target.value); setVocabTranslations({}); setQuestionTranslations({}) }} style={{ padding: '4px 10px', borderRadius: '20px', border: '2px solid', borderColor: translationLang !== 'none' ? COLOR : '#e5e7eb', background: translationLang !== 'none' ? COLORS.pale : 'white', color: translationLang !== 'none' ? COLORS.dark : '#555', fontWeight: '700', fontSize: '11px', cursor: 'pointer', outline: 'none' }}>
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
          <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: '600' }}>Page {currentPage + 1} of {PAGES.length}</span>
          <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: '600' }}>{page.emoji} {page.title}</span>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '16px 24px' }}>
        <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>

          {/* Page Title */}
          <div style={{ background: `linear-gradient(135deg, ${COLOR}22, ${COLOR}08)`, borderLeft: `5px solid ${COLOR}`, padding: '20px 24px', display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '36px', flexShrink: 0 }}>{page.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLOR, fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>Page {currentPage + 1}</div>
              <h2 style={{ color: '#1a1a2e', fontSize: '20px', fontWeight: 'bold', margin: 0 }}>{page.title}</h2>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <button onClick={handlePageAudio} style={{ background: audioState === 'playing' ? '#ef4444' : audioState === 'paused' ? '#f59e0b' : COLOR, color: 'white', border: 'none', padding: '8px 16px', borderRadius: '10px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', boxShadow: `0 3px 10px ${audioState === 'playing' ? 'rgba(239,68,68,0.4)' : audioState === 'paused' ? 'rgba(245,158,11,0.4)' : COLOR + '40'}`, transition: 'all 0.2s', minWidth: '120px' }}>
                {audioState === 'loading' ? '⏳ Loading...' : audioState === 'playing' ? '⏸ Pause' : audioState === 'paused' ? '▶ Resume' : '▶ Listen'}
              </button>
              {audioState !== 'idle' && audioState !== 'loading' && (
                <button onClick={() => { if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; audioRef.current = null }; if (blobUrlRef.current) { URL.revokeObjectURL(blobUrlRef.current); blobUrlRef.current = null }; setAudioState('idle') }} style={{ background: 'white', color: '#6b7280', border: '2px solid #e5e7eb', padding: '8px 12px', borderRadius: '10px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>⏹ Stop</button>
              )}
            </div>
          </div>

          {/* Highlight tip */}
          <div style={{ background: COLORS.pale, padding: '8px 28px', borderBottom: `1px solid ${COLORS.border}` }}>
            <span style={{ color: COLORS.dark, fontSize: '12px', fontWeight: '600' }}>✍️ Highlight any word or phrase to hear it and see its meaning{translationLang !== 'none' && <span style={{ color: COLOR }}> + {currentLang?.label} translation</span>}</span>
          </div>

          {/* Reading Content */}
          <div data-passage="true" style={{ padding: '24px 28px 20px', userSelect: 'text', cursor: 'text' }}>
            {page.reading.split('\n\n').map((para, i) => <p key={i} style={{ color: '#374151', fontSize: '16px', lineHeight: '1.85', margin: i === 0 ? '0 0 18px' : '18px 0 0', fontFamily: 'Georgia, serif', whiteSpace: 'pre-line' }}>{para}</p>)}
          </div>

          {/* Vocabulary */}
          <div style={{ margin: '0 28px 20px', background: COLOR + '08', border: `1px solid ${COLOR}25`, borderRadius: '14px', overflow: 'hidden' }}>
            <div style={{ background: COLOR + '18', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${COLOR}20` }}>
              <span style={{ fontSize: '16px' }}>📚</span>
              <span style={{ color: COLOR, fontWeight: 'bold', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Vocabulary</span>
            </div>
            <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {page.vocab.map((v, i) => {
                const vKey = `${currentPage}-${v.word}`
                return (
                  <div key={v.word} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', paddingBottom: i < page.vocab.length - 1 ? '10px' : '0', borderBottom: i < page.vocab.length - 1 ? `1px solid ${COLOR}15` : 'none' }}>
                    <div style={{ background: COLOR, color: 'white', width: '22px', height: '22px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '11px', flexShrink: 0, marginTop: '2px' }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px', flexWrap: 'wrap' }}>
                        <span data-passage="true" style={{ fontWeight: 'bold', color: '#1a1a2e', fontSize: '15px', userSelect: 'text', cursor: 'text' }}>{v.word}</span>
                        <ShortListenBtn text={v.word} />
                        <TranslateBtn text={`Word: "${v.word}"\nDefinition: "${v.definition}"`} type="word" lang={translationLang} onTranslated={(t) => setVocabTranslations(prev => ({ ...prev, [vKey]: t }))} />
                      </div>
                      <span data-passage="true" style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.5', userSelect: 'text', cursor: 'text' }}>{v.definition}</span>
                      {vocabTranslations[vKey] && <div style={{ marginTop: '6px', background: COLORS.pale, border: `1px solid ${COLORS.border}`, borderRadius: '8px', padding: '8px 12px' }}><span style={{ color: COLOR, fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '3px' }}>{currentLang?.label}</span><span style={{ color: '#374151', fontSize: '14px', lineHeight: '1.5' }}>{vocabTranslations[vKey]}</span></div>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Key Phrases (if any) */}
          {page.phrases && page.phrases.length > 0 && (
            <div style={{ margin: '0 28px 20px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '14px', overflow: 'hidden' }}>
              <div style={{ background: '#fef3c7', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #fde68a' }}>
                <span style={{ fontSize: '16px' }}>🗣️</span>
                <span style={{ color: '#92400e', fontWeight: 'bold', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>What They Say vs What They Mean</span>
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {page.phrases.map((p, i) => (
                  <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '14px 16px', border: '1px solid #fde68a' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 'bold', color: '#1a1a2e', fontSize: '15px' }}>"{p.en}"</span>
                      <ShortListenBtn text={p.en} />
                    </div>
                    {p.local && (
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: p.phonetic ? '18px' : '15px', color: '#374151', lineHeight: '1.5', fontWeight: p.phonetic ? 400 : 600 }}>{p.local}</span>
                        {p.phonetic && <span style={{ fontSize: '13px', color: '#92400e', fontStyle: 'italic' }}>({p.phonetic})</span>}
                      </div>
                    )}
                    <div style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.5', fontStyle: 'italic' }}>💡 {p.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Discussion Questions */}
          <div style={{ background: COLORS.dark, padding: '20px 28px', borderRadius: '0 0 20px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '18px' }}>💬</span>
              <span style={{ color: COLORS.border, fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Discussion Questions</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {page.discussion.map((q, qi) => {
                const qKey = `${currentPage}-${qi}`
                return (
                  <div key={qi}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{ background: COLOR, color: 'white', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '13px', flexShrink: 0, marginTop: '1px' }}>{qi + 1}</div>
                      <div style={{ flex: 1 }}>
                        <p data-passage="true" style={{ color: 'rgba(255,255,255,0.88)', fontSize: '15px', lineHeight: '1.6', margin: '0 0 6px', userSelect: 'text', cursor: 'text' }}>{q}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <TranslateBtn text={q} type="question" lang={translationLang} onTranslated={(t) => setQuestionTranslations(prev => ({ ...prev, [qKey]: t }))} />
                        </div>
                        {questionTranslations[qKey] && <div style={{ marginTop: '8px', background: 'rgba(29,78,216,0.15)', border: '1px solid rgba(29,78,216,0.3)', borderRadius: '10px', padding: '10px 14px' }}><span style={{ color: COLORS.border, fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '3px' }}>{currentLang?.label}</span><span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', lineHeight: '1.6' }}>{questionTranslations[qKey]}</span></div>}
                      </div>
                    </div>
                    <div style={{ marginLeft: '42px' }}><ConversationBox question={q} translationLang={translationLang} speed={speed} /></div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION BAR */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #e5e7eb', padding: '12px 24px', zIndex: 150, boxShadow: '0 -4px 16px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={goPrev} disabled={currentPage === 0} style={{ background: currentPage === 0 ? '#f3f4f6' : COLOR, color: currentPage === 0 ? '#d1d5db' : 'white', border: 'none', padding: '12px 24px', borderRadius: '12px', fontWeight: '700', fontSize: '14px', cursor: currentPage === 0 ? 'not-allowed' : 'pointer', transition: 'all 0.2s', minWidth: '120px' }}>
            ← Previous
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#374151' }}>Page {currentPage + 1} of {PAGES.length}</div>
            <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>{page.title}</div>
          </div>
          <button onClick={goNext} disabled={currentPage === PAGES.length - 1} style={{ background: currentPage === PAGES.length - 1 ? '#f3f4f6' : COLOR, color: currentPage === PAGES.length - 1 ? '#d1d5db' : 'white', border: 'none', padding: '12px 24px', borderRadius: '12px', fontWeight: '700', fontSize: '14px', cursor: currentPage === PAGES.length - 1 ? 'not-allowed' : 'pointer', transition: 'all 0.2s', minWidth: '120px' }}>
            Next →
          </button>
        </div>
      </div>

      {/* WORD LOOKUP POPUP */}
      {selectedText && (
        <div style={{ position: 'fixed', bottom: '80px', left: 0, right: 0, zIndex: 200, animation: 'slideUp 0.25s ease' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '16px 20px', boxShadow: '0 -8px 32px rgba(0,0,0,0.15)', border: `2px solid ${COLORS.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '18px', fontWeight: '900', color: '#1a1a2e', fontFamily: 'Georgia, serif' }}>"{selectedText}"</span>
                  <ShortListenBtn text={selectedText} />
                </div>
                <button onClick={() => setSelectedText(null)} style={{ background: '#f3f4f6', border: 'none', width: '28px', height: '28px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', flexShrink: 0 }}>✕</button>
              </div>
              {lookupLoading ? (
                <div style={{ background: COLORS.pale, borderRadius: '10px', padding: '12px 16px', border: `1px solid ${COLORS.border}`, color: '#9ca3af', fontSize: '14px' }}>Looking up...</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ background: COLORS.pale, borderRadius: '10px', padding: '12px 16px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.dark, fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>📖 Definition</div>
                    <span style={{ color: '#374151', fontSize: '15px', lineHeight: '1.5' }}>{lookupDef}</span>
                  </div>
                  {translationLang !== 'none' && lookupTranslation && (
                    <div style={{ background: COLORS.pale, borderRadius: '10px', padding: '12px 16px', border: `1px solid ${COLOR}60` }}>
                      <div style={{ color: COLOR, fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>{currentLang?.label}</div>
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
