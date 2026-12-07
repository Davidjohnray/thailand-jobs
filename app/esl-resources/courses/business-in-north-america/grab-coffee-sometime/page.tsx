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
    title: 'Friendly Is Not the Same as Friends',
    emoji: '😊',
    reading: `On your first day at a new job in Los Angeles, everyone is incredibly friendly. People smile, ask about your home country, tell you about their families, and say, "We should grab coffee sometime!" You feel very welcome. But a month later, nobody has actually invited you for coffee. Did you do something wrong?

Probably not. This is one of the most confusing parts of North American culture for many visitors.

Researchers sometimes describe two kinds of cultures using fruit. In "peach" cultures, like the USA, people are soft and friendly on the outside — they chat easily with strangers and share personal stories quickly. But there is a hard stone in the middle: real, close friendship takes time and is harder to reach.

In "coconut" cultures, like Germany, Russia, or parts of Asia, people seem more reserved on the outside. They don't smile at strangers or chat easily. But once you break through the hard shell, friendships are often deep and loyal very quickly.

Neither style is better. But misunderstandings happen. Someone from a coconut culture may think Americans are "fake" or "superficial". An American may think people from coconut cultures are "cold" or "unfriendly". In fact, both are just following their own cultural rules.

In this lesson, you will learn to decode friendly phrases that aren't real invitations, understand American enthusiasm, discover Canadian politeness, and learn how to turn friendly colleagues into real friends.`,
    vocab: [
      { word: 'Incredibly', definition: 'Extremely; very much.' },
      { word: 'Reserved', definition: 'Not showing your feelings or opinions easily.' },
      { word: 'Superficial', definition: 'Not deep or serious; only on the surface.' },
      { word: 'Decode', definition: 'To find the real meaning of something that is not clear.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'Is your culture more of a "peach" or a "coconut"? Give an example.',
      'Have you ever felt that someone was friendly but not really your friend? What happened?',
    ],
  },
  {
    title: 'Invitations That Aren\'t Invitations',
    emoji: '☕',
    reading: `Some of the friendliest phrases in American English are not real invitations. They are polite, warm ways to end a conversation or show that you like someone.

"We should grab coffee sometime!"
"Let's get together soon!"
"You should come over sometime."
"Let's do lunch one day."
"Drop by anytime!"

The person is being sincere — they do like you! But they are not making a specific plan. It is a bit like saying "Have a nice day."

How can you tell the difference between a friendly phrase and a real invitation? Look for details. A real invitation usually has a specific time, place, or plan:

"Are you free for coffee on Thursday at 3?"
"We're having a barbecue on Saturday. Can you come?"
"I'll send you a calendar invite for lunch next week."

If there is no date, no time, and no follow-up, it is probably just a friendly phrase.

So what should you do? Reply in the same friendly way: "Yes, that would be great!" If you really want to meet, take the first step and make it specific: "I'd love to! Are you free next Tuesday?" Most people will happily say yes — or suggest another day.

Don't feel hurt if the "sometime" never comes. And don't take it personally if an American colleague who was very friendly at a party doesn't remember all the details of your conversation the next day!`,
    vocab: [
      { word: 'Sincere', definition: 'Honest; really meaning what you say.' },
      { word: 'Specific', definition: 'Clear and exact.' },
      { word: 'Barbecue', definition: 'A party or meal where food is cooked outside over a fire.' },
      { word: 'Take it personally', definition: 'To feel hurt because you think something was about you.' },
    ],
    phrases: [
      { en: 'We should grab coffee sometime!', local: '👉 What it means: I like you and this was a nice conversation. (Not a real plan... yet.)', phonetic: '', note: 'If you want a real coffee, suggest a day and time.' },
      { en: 'Drop by anytime!', local: '👉 What it means: You are welcome — but please message before you come.', phonetic: '', note: 'Don\'t really arrive unannounced!' },
      { en: 'Let\'s keep in touch!', local: '👉 What it means: It was nice meeting you. (Maybe we\'ll connect on LinkedIn.)', phonetic: '', note: 'Follow up with a LinkedIn request or short email if you want to.' },
      { en: 'Are you free Thursday at 3?', local: '👉 What it means: This IS a real invitation — it has a day and time!', phonetic: '', note: 'Reply with a clear yes or no, and put it in your calendar.' },
    ],
    discussion: [
      'Are there friendly phrases in your language that are not real invitations?',
      'How would you feel if someone said "Let\'s grab coffee" and then never invited you?',
      'Practise: Turn "We should grab coffee sometime" into a real plan with the AI.',
    ],
  },
  {
    title: 'Awesome! Amazing! Great Job!',
    emoji: '🎉',
    reading: `North Americans — especially Americans — use a lot of enthusiastic, positive language. Many visitors are surprised by how often they hear words like "awesome", "amazing", "fantastic", and "incredible".

"How was your weekend?" — "Awesome!"
"I finished the report." — "Amazing, thank you!"
"Here's your coffee." — "Perfect!"

This enthusiasm is part of the culture. It does not always mean something is truly extraordinary. "Awesome" can simply mean "good" or "OK, thanks". Because positive words are used so often, they can lose some of their power. So when an American says something is "fine" or "OK", it might actually mean they are not very happy!

Compliments are also common, even between strangers. "I love your shoes!" "Great presentation!" "Your English is so good!"

How should you respond to a compliment? In many Asian cultures, the polite response is to deny it: "No, no, my English is very bad." In North America, this can make the conversation feel awkward, as if you are disagreeing with the person. A simple, warm "Thank you!" is the best answer. You can add something: "Thank you — I've been practising a lot!"

Giving compliments is a good way to build connection, but keep them about things people choose — clothes, work, ideas, effort — not about someone's body or appearance, especially at work.

Canadians are also positive and friendly, though some people say they are a little less dramatic than Americans!`,
    vocab: [
      { word: 'Enthusiastic', definition: 'Showing a lot of excitement and interest.' },
      { word: 'Extraordinary', definition: 'Very unusual or special; much more than normal.' },
      { word: 'Compliment', definition: 'Something nice you say to praise someone.' },
      { word: 'Deny', definition: 'To say that something is not true.' },
    ],
    phrases: [
      { en: 'Awesome!', local: '👉 What it means: Good! / Great! / OK, thanks! (Not always "amazing".)', phonetic: '', note: 'Very common, especially among younger Americans.' },
      { en: 'It\'s fine. / It\'s OK.', local: '👉 What it means: Sometimes "I\'m not very happy with it".', phonetic: '', note: 'Because positive words are so common, "fine" can sound negative!' },
      { en: 'Your English is so good!', local: '👉 What it means: A compliment — accept it!', phonetic: '', note: 'Reply: "Thank you! I\'ve been working hard on it." Don\'t say "No, it\'s terrible."' },
      { en: 'Great job, everyone!', local: '👉 What it means: Thanks for your work. (Said often — even for normal work.)', phonetic: '', note: 'Positive feedback is part of North American work culture.' },
    ],
    discussion: [
      'How do people respond to compliments in your culture? Is it polite to say "thank you" or to deny it?',
      'Do you think using positive words very often is a good or bad thing? Why?',
      'Practise: Give the AI a compliment about their work — and accept a compliment back!',
    ],
  },
  {
    title: 'Canada — The Polite Neighbours',
    emoji: '🇨🇦',
    reading: `Canadians have a worldwide reputation for being extremely polite — and Canadians often joke about it themselves!

The most famous example is the word "sorry". Canadians say "sorry" all the time — when they bump into someone, when someone bumps into them, when they ask a question, or when they need to pass someone in a corridor. It is often less an apology and more a way of saying "excuse me" or being considerate.

Saying sorry is so common that several Canadian provinces, including Ontario and British Columbia, have "Apology Acts". These laws say that saying sorry after an accident is not automatically an admission that you are legally responsible. People can be polite without worrying about legal problems!

Canadian English has a few other famous features. Many Canadians end sentences with "eh?" — "Nice day, eh?" — which works like "isn't it?" or "right?". Coffee is a big part of daily life: at Tim Hortons, Canada's famous coffee chain, a "double-double" means a coffee with two creams and two sugars.

In business, Canadians are generally friendly, polite, and a little more indirect than Americans. They may soften criticism more and avoid strong, aggressive language. Many Canadians also value compromise and teamwork.

One important tip: Canadians are not Americans! Many Canadians are proud of the differences between the two countries — in culture, politics, healthcare, and even spelling ("colour", "centre"). Calling a Canadian "American" can annoy them. You will learn more in Lesson 9: "Canada Is Not the USA".`,
    vocab: [
      { word: 'Reputation', definition: 'The opinion that people generally have about someone or something.' },
      { word: 'Considerate', definition: 'Thinking about other people\'s feelings and needs.' },
      { word: 'Admission', definition: 'The act of saying that something bad is true, for example that you are guilty.' },
      { word: 'Compromise', definition: 'An agreement where each side accepts less than it wanted.' },
    ],
    phrases: [
      { en: 'Sorry! (when passing someone)', local: '👉 What it means: Excuse me. (Not a real apology.)', phonetic: '', note: 'You can say "Sorry!" or "No worries!" back.' },
      { en: 'Nice day, eh?', local: '👉 What it means: Nice day, isn\'t it? ("Eh" asks you to agree.)', phonetic: '', note: 'Reply: "Yeah, beautiful!" — don\'t worry about the "eh".' },
      { en: 'A double-double, please.', local: '👉 What it means: Coffee with two creams and two sugars. (Classic Tim Hortons order.)', phonetic: '', note: 'Ordering this is a fun way to show you know Canadian culture!' },
      { en: 'That might be a bit of a challenge.', local: '👉 What it means: That is probably a problem. (Canadian politeness!)', phonetic: '', note: 'Canadians often soften bad news — listen carefully.' },
    ],
    discussion: [
      'How often do people say "sorry" in your language? When do they say it?',
      'Do you think it\'s a good idea to have laws like the "Apology Acts"? Why?',
      'Is there a neighbouring country people often confuse with yours? How do people feel about it?',
    ],
  },
  {
    title: 'Turning Colleagues into Friends',
    emoji: '🤝',
    reading: `So how do you move from "friendly colleague" to real friend or strong business contact in North America? Here are some practical tips.

Be specific. As you learned, "sometime" rarely happens. Suggest a real plan: "There's a great ramen place near the office — want to try it on Friday?"

Follow up. After meeting someone at an event, send a short message or LinkedIn request within a day or two: "Great meeting you at the conference yesterday! I'd love to hear more about your project." North Americans appreciate initiative.

Join in. Many offices have social activities — happy hour (after-work drinks, often with non-alcoholic options), team lunches, sports teams, volunteering days, or book clubs. Saying yes, even sometimes, helps you build relationships.

Use shared interests. North Americans often build friendships around activities: running clubs, hiking groups, cooking classes, or watching sports together.

Ask for a "coffee chat". In business, it is very normal to ask someone more senior for a 20-minute coffee chat to learn about their career. Most people are happy to help — and it can lead to useful contacts.

Be patient and consistent. Real friendships take time everywhere. Keep saying hello, remembering small details, and showing interest. Little by little, the "peach stone" opens.

And remember: you don't need to drink alcohol to join social events. Ordering a soft drink or mocktail is completely normal, and nobody will pressure you.`,
    vocab: [
      { word: 'Initiative', definition: 'The ability to act and make decisions without being told.' },
      { word: 'Happy hour', definition: 'A time after work when people meet for drinks, often at lower prices.' },
      { word: 'Volunteering', definition: 'Doing work to help others without being paid.' },
      { word: 'Mocktail', definition: 'A non-alcoholic drink that looks like a cocktail.' },
    ],
    phrases: [
      { en: 'Want to grab lunch on Friday?', local: '👉 What it means: A real invitation — specific day, real plan!', phonetic: '', note: 'This is how to turn "sometime" into something.' },
      { en: 'Would you have 20 minutes for a coffee chat?', local: '👉 What it means: I\'d like to learn from your experience. (Very normal in business!)', phonetic: '', note: 'Offer to pay for their coffee — and keep to the 20 minutes.' },
      { en: 'Are you coming to happy hour?', local: '👉 What it means: Join us for after-work drinks — it\'s social, not compulsory.', phonetic: '', note: 'Soft drinks are fine. Even 30 minutes shows you are part of the team.' },
      { en: 'Great meeting you yesterday!', local: '👉 What it means: I want to stay in contact. (A good follow-up message.)', phonetic: '', note: 'Send within 24–48 hours of meeting someone new.' },
    ],
    discussion: [
      'How do people make friends at work in your country?',
      'Would you feel comfortable asking a senior person for a "coffee chat"? Why or why not?',
      'Practise: Ask the AI for a 20-minute coffee chat in a polite, professional way.',
    ],
  },
  {
    title: 'Saying No — North American Style',
    emoji: '🙅',
    reading: `North Americans are generally more direct than people in many Asian cultures. But they also like to say no in a friendly, positive way — especially to invitations.

Here are some common ways to decline politely:

"I'd love to, but I already have plans that night."
"Thanks so much for the invite! I can't make it this time, but have fun!"
"Can I take a rain check?"

"Take a rain check" comes from baseball. When a game was cancelled because of rain, fans got a "rain check" — a ticket to come back another day. Today, it means: "I can't come now, but I'd like to do it another time." It is a very friendly way to say no.

Notice that North Americans often give a short reason — but not a long explanation. "I already have plans" is enough. You don't need to explain what the plans are.

At work, saying no can be more direct, but people still try to be positive and offer an alternative: "I can't take on this project right now, but I could help next month." or "I don't think I can finish it by Friday. Could Monday work?"

What about the indirect "no" you learned in Business in Asia? Some North American phrases are indirect too. "Let me think about it" or "That's an interesting idea" can sometimes be a soft no — especially from Canadians. Listen for enthusiasm: if someone really likes your idea, they will usually say so clearly: "I love it! Let's do it!"`,
    vocab: [
      { word: 'Decline', definition: 'To politely say no to an offer or invitation.' },
      { word: 'Make it', definition: 'Here: to be able to attend an event.' },
      { word: 'Alternative', definition: 'Another possible choice.' },
      { word: 'Take on', definition: 'To accept a job or responsibility.' },
    ],
    phrases: [
      { en: 'Can I take a rain check?', local: '👉 What it means: Not this time — but I\'d like to do it another time.', phonetic: '', note: 'From baseball. A friendly, positive "no".' },
      { en: 'I\'d love to, but...', local: '👉 What it means: No — but I\'m saying it kindly.', phonetic: '', note: 'Add a short reason: "...I already have plans."' },
      { en: 'Let me think about it.', local: '👉 What it means: Sometimes a real "maybe" — sometimes a soft "no".', phonetic: '', note: 'If they don\'t follow up, it was probably a no.' },
      { en: 'That\'s an interesting idea.', local: '👉 What it means: Often "I\'m not convinced". Real excitement sounds like "I love it!"', phonetic: '', note: 'Listen to the tone and energy, not just the words.' },
    ],
    discussion: [
      'How do people say no to invitations in your culture? Do they give reasons?',
      'Is "Can I take a rain check?" a good way to say no? Would it work in your language?',
      'Practise: The AI invites you to a party. Say no politely, North American style.',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. What is really happening, and what should the person do?

Situation 1: The Coffee That Never Came
Aiko, from Japan, met a friendly American colleague at a company event in Denver. The colleague said, "We should totally grab coffee sometime!" Three weeks later, nothing has happened. Aiko thinks maybe she said something wrong. What is really happening? What could Aiko do?

Situation 2: The Compliment
At a meeting in Toronto, a Canadian manager tells Jun-ho, from Korea, "Your presentation was excellent!" Jun-ho replies, "No, no, it was very bad. I made many mistakes." The manager looks confused and a little uncomfortable. What should Jun-ho have said?

Situation 3: The "Fine" Feedback
Paulo, from Brazil, shows his new marketing idea to his American boss in Miami. She says, "Hmm. It's fine." Paulo is happy and starts working on it. A week later, she asks him to change almost everything. What did Paulo miss?

Situation 4: The Drop-By
A neighbour in Boston tells Nasser, from Saudi Arabia, "Drop by anytime!" On Sunday morning, Nasser knocks on the neighbour's door with a box of dates as a gift. The neighbour is still in his pyjamas and looks surprised. What went wrong? How could Nasser handle it next time?

Situation 5: The Happy Hour
Mei, from China, has been invited to her team's Friday happy hour three times. She doesn't drink alcohol and doesn't know what to say, so she always says she is busy. Now her colleagues have stopped inviting her. What could she do?`,
    vocab: [
      { word: 'Event', definition: 'A planned occasion, such as a party or meeting.' },
      { word: 'Confused', definition: 'Not able to understand something clearly.' },
      { word: 'Pyjamas', definition: 'Clothes you wear in bed.' },
      { word: 'Dates', definition: 'Here: sweet brown fruits from a palm tree.' },
    ],
    phrases: [],
    discussion: [
      'Which situation shows the biggest misunderstanding? Why?',
      'In Situation 5, what exactly could Mei say to her team? Practise it with the AI.',
      'Have you ever misunderstood friendly words from someone from another culture?',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

Friendly is not friends: The USA is often called a "peach" culture — soft and friendly on the outside, with close friendship harder to reach. "Coconut" cultures seem reserved at first, but friendships can become deep quickly. Neither is better.

Invitations that aren't invitations: "We should grab coffee sometime!", "Let's get together soon!", and "Drop by anytime!" are friendly phrases, not specific plans. Real invitations have a day, time, or place. If you want to meet, make it specific yourself.

Enthusiasm and compliments: Words like "awesome" and "amazing" are used often, so "fine" can actually sound negative. Accept compliments with a simple "Thank you!" rather than denying them.

Canada: Canadians are known for politeness — "sorry" often means "excuse me". Some provinces have "Apology Acts". Canadians may say "eh?", order a "double-double", and soften bad news. Don't call Canadians Americans!

Turning colleagues into friends: Be specific, follow up, join social events (soft drinks are fine), use shared interests, ask for coffee chats, and be patient.

Saying no: Be positive and give a short reason. "I'd love to, but..." and "Can I take a rain check?" are friendly ways to decline. "That's an interesting idea" or "Let me think about it" can sometimes be a soft no.`,
    vocab: [
      { word: 'Specific', definition: 'Clear and exact.' },
      { word: 'Soften', definition: 'To make something gentler or less direct.' },
      { word: 'Patient', definition: 'Able to wait calmly without getting annoyed.' },
      { word: 'Positive', definition: 'Hopeful, confident, and showing good feelings.' },
    ],
    phrases: [],
    discussion: [
      'Is your culture more like a "peach" or a "coconut"? Has this lesson changed how you see North Americans?',
      'Compare making friends in North America, Latin America and Asia. Which is easiest for you?',
      'If you moved to the USA or Canada, what would you do in your first month to make real friends?',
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

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is ""We Should Grab Coffee Sometime" — North American friendliness vs friendship, invitations that are not real invitations, compliments, Canadian politeness, building relationships and saying no politely". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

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

export default function GrabCoffeeSometimePage() {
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
            <div style={{ fontSize: '64px', flexShrink: 0 }}>☕</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 3 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>{'"We Should Grab Coffee Sometime"'}</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>Friendliness, friendship and Canadian politeness</p>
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
