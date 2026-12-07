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
    title: 'Call Me Mike',
    emoji: '🏢',
    reading: `On your first day at a company in Seattle, you meet the CEO in the kitchen. He is wearing jeans and a T-shirt, making his own coffee. "Hi, I'm Mike," he says. "Welcome to the team! My door's always open."

For many people from Japan, Korea, China, Saudi Arabia, or Mexico, this can be a shock. In many cultures, the boss is addressed with a title, sits in a separate office, and is not someone you chat with in the kitchen.

North American workplaces — especially in tech, startups, and creative industries — often look "flat". People use first names with everyone, including senior managers. Offices may be open-plan, with no private rooms. Junior staff are encouraged to share ideas in meetings and even to disagree with their managers.

But here is the important twist: a flat office does not mean there is no hierarchy. The boss still makes the final decision, still decides your pay and promotion, and still expects respect. The hierarchy is hidden, not gone.

At the same time, North American workplaces have many formal rules — about harassment, discrimination, safety, privacy, and behaviour. Human Resources (HR) departments are powerful, and breaking these rules can cost someone their job.

So the North American office is a mix: very casual on the surface, but with serious rules underneath. In this lesson, you will learn how to navigate both.`,
    vocab: [
      { word: 'Senior', definition: 'Having a high position or more experience in a company.' },
      { word: 'Open-plan', definition: 'An office with one big space and no separate rooms or walls.' },
      { word: 'Hierarchy', definition: 'A system where people have different levels of power and importance.' },
      { word: 'Navigate', definition: 'To find your way through a difficult situation.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'How do you address your boss in your country? Would you feel comfortable calling the CEO "Mike"?',
      'Do you prefer open-plan offices or private offices? Why?',
    ],
  },
  {
    title: 'The Hidden Hierarchy',
    emoji: '🪜',
    reading: `If everyone uses first names and the CEO wears jeans, how do you know who has power? In North America, the signs are more subtle.

Who speaks last. In meetings, senior people often let others talk first, then summarise and decide: "Great discussion, everyone. Let's go with option B."

Who decides. Everyone can share ideas, but the manager still makes the final call. When your boss says, "Let's go with option B," the discussion is over — even if you disagree.

Job titles. Titles like "Director", "VP" (Vice President), and "Senior Manager" are not used when speaking to people, but they matter a lot on email signatures, LinkedIn, and organisational charts.

"Suggestions" from the boss. When your manager says, "You might want to look at this," or "It would be great if you could...", it is usually an instruction, not a suggestion. (Remember the Feedback Sandwich lesson!)

Disagreeing politely. Disagreeing with your boss in a meeting is generally acceptable, but the style matters. Use soft language: "I see your point. Have we considered...?" or "Can I play devil's advocate for a moment?" Once a decision is made, North Americans expect you to support it — "disagree and commit".

Compared to Asia: In Japan or Korea, juniors may stay quiet in meetings and share ideas privately. In North America, staying silent may be seen as having no ideas. Compared to Latin America: Mexico and Brazil often have clearer, more personal hierarchies, with the boss as a respected "patrón". North American managers present themselves more as coaches than commanders — but they are still the boss.`,
    vocab: [
      { word: 'Subtle', definition: 'Not obvious; difficult to notice.' },
      { word: 'Make the call', definition: 'To make the final decision.' },
      { word: 'Devil\'s advocate', definition: 'Someone who argues the opposite side to test an idea.' },
      { word: 'Commit', definition: 'To give your full support to something.' },
    ],
    phrases: [
      { en: 'My door\'s always open.', local: '👉 What it means: You can come to me with problems. (But book a time for big topics!)', phonetic: '', note: 'A real invitation — but don\'t interrupt constantly.' },
      { en: 'Let\'s go with option B.', local: '👉 What it means: Decision made. The discussion is finished.', phonetic: '', note: 'Now it\'s time to support the decision.' },
      { en: 'Can I play devil\'s advocate?', local: '👉 What it means: I\'m going to disagree, to test the idea.', phonetic: '', note: 'A safe way to challenge an idea, even your boss\'s.' },
      { en: 'It would be great if you could...', local: '👉 What it means: Please do this. (It\'s an instruction.)', phonetic: '', note: 'Polite words, but the task is not optional.' },
    ],
    discussion: [
      'How do you know who is the most important person in a meeting in your country?',
      'Would you feel comfortable disagreeing with your boss in a meeting?',
      'Practise: Use "Can I play devil\'s advocate?" to politely challenge the AI\'s idea.',
    ],
  },
  {
    title: 'HR and the Rules',
    emoji: '📘',
    reading: `Almost every medium or large North American company has a Human Resources (HR) department and an employee handbook — a document full of workplace rules. New employees often have to read it, sign it, and complete online training.

Some of the most important rules are about harassment and discrimination. In the USA, federal laws such as Title VII of the Civil Rights Act of 1964 make it illegal for employers to discriminate because of race, colour, religion, sex, or national origin. Other laws protect people based on age (40 and over) and disability. Canada has similar protections in its human rights laws, in each province and at the federal level.

What does this mean in daily work life?

Comments about appearance. Saying "You look beautiful today" or commenting on someone's body or weight can be seen as inappropriate at work. Comments about clothes are safer: "Nice jacket!"

Personal questions. Questions about age, marriage, pregnancy, religion, or plans to have children are avoided, especially in job interviews. They may be normal small talk in some countries, but in North America, they can create legal problems.

Jokes. Jokes about race, religion, gender, or nationality can lead to complaints and even firing.

Physical contact. Beyond a handshake, touching colleagues — hugs, a hand on the shoulder — is generally avoided unless you know the person well.

Reporting. If someone breaks the rules, employees are encouraged to report it to their manager or HR. Companies take this seriously, because they can be sued.`,
    vocab: [
      { word: 'Handbook', definition: 'A book of rules and information for employees.' },
      { word: 'Harassment', definition: 'Behaviour that makes someone feel threatened, uncomfortable, or offended, often repeated.' },
      { word: 'Discriminate', definition: 'To treat someone unfairly because of who they are.' },
      { word: 'Sue', definition: 'To take legal action against a person or company to get money or justice.' },
    ],
    phrases: [
      { en: 'Let\'s loop in HR.', local: '👉 What it means: This is serious. Human Resources needs to know.', phonetic: '', note: '"Loop in" = include someone in a conversation.' },
      { en: 'That\'s not appropriate.', local: '👉 What it means: You have broken a workplace rule. Stop.', phonetic: '', note: 'A strong warning, even if it sounds calm.' },
      { en: 'I\'m not comfortable with that.', local: '👉 What it means: Please stop — this crosses a line for me.', phonetic: '', note: 'A clear, professional way to set a boundary.' },
      { en: 'Please complete your compliance training by Friday.', local: '👉 What it means: Required online training about company rules. Not optional!', phonetic: '', note: '"Compliance" = following laws and rules.' },
    ],
    discussion: [
      'Which rule on this page is most different from your country?',
      'Are there common small-talk questions in your country that could be a problem in North America?',
      'Practise: Ask the AI which topics are safe and unsafe for small talk at work.',
    ],
  },
  {
    title: 'Dress Codes and Office Life',
    emoji: '👔',
    reading: `What should you wear to work in North America? The honest answer: it depends on the industry and the city.

Business formal: Suits and ties. Still common in banking, law, and some government jobs, especially in New York, Toronto, or Washington, D.C.

Business casual: The most common style. Trousers or chinos, a shirt or blouse, no tie. Jeans are sometimes allowed.

Casual: In tech companies, especially in Silicon Valley, Seattle, or Austin, jeans, T-shirts, and sneakers are normal — even for executives.

"Casual Friday" is a tradition in many offices: on Fridays, employees can dress more casually than usual.

A good rule: when you start a new job, dress a little more formally than you think you need, then watch what your colleagues wear. For an interview, dress one level more formal than the daily office style.

Other parts of office life:

The kitchen. Many offices have a shared kitchen, often with free coffee, tea, and sometimes snacks. Clean up after yourself! Leaving dirty cups in the sink is a common reason for annoyed emails.

Celebrations. Offices often celebrate birthdays with a cake, and sometimes have a "potluck", where everyone brings a dish to share.

Smells. Strong-smelling food (like fish or durian) heated in the shared microwave can cause complaints. Many people also avoid strong perfume.

Personal space. North Americans usually stand about an arm's length apart when talking — further than in Latin America or the Middle East, and similar to many parts of Asia.`,
    vocab: [
      { word: 'Dress code', definition: 'Rules about what clothes people should wear.' },
      { word: 'Chinos', definition: 'Casual cotton trousers, often beige.' },
      { word: 'Potluck', definition: 'A meal where every guest brings a dish to share.' },
      { word: 'Personal space', definition: 'The area around a person that they feel is their own.' },
    ],
    phrases: [
      { en: 'The dress code is business casual.', local: '👉 What it means: No suit or tie needed, but look neat and professional.', phonetic: '', note: 'When in doubt, a shirt and smart trousers are safe.' },
      { en: 'Feel free to dress down on Fridays.', local: '👉 What it means: You can wear casual clothes on Fridays.', phonetic: '', note: '"Dress down" = wear less formal clothes; "dress up" = more formal.' },
      { en: 'Friendly reminder to clean up the kitchen!', local: '👉 What it means: Someone left a mess, and people are annoyed.', phonetic: '', note: '"Friendly reminder" often means "this is the second time!"' },
      { en: 'We\'re having a potluck on Friday.', local: '👉 What it means: Please bring some food to share.', phonetic: '', note: 'A great chance to bring a dish from your country!' },
    ],
    discussion: [
      'What do people wear to work in your country? Is it more or less formal than North America?',
      'What dish from your country would you bring to an office potluck?',
      'Practise: Ask the AI what you should wear on your first day at a new job.',
    ],
  },
  {
    title: 'Hybrid Work and Slack',
    emoji: '💻',
    reading: `Since the COVID-19 pandemic, the way North Americans work has changed a lot. Many office workers now work "hybrid" — some days in the office and some days at home. Others are fully remote. In recent years, many large companies have asked employees to return to the office more often, and this is a hot topic of debate.

Working remotely brings its own culture and language:

Slack and Microsoft Teams. Many companies use chat tools instead of (or as well as) email. Messages are short and informal. Emojis and reactions (👍 ✅ 👀) are common, even with managers. "👀" often means "I'm looking at it."

Status and availability. People show if they are online, in a meeting, or away. Replying within a few hours during work time is usually expected.

Video calls. Turning your camera on is often expected in small meetings. Being on time matters just as much online. Mute your microphone when you are not speaking!

Time zones. The USA has several main time zones (Eastern, Central, Mountain, Pacific), and Canada has six, including Newfoundland's unusual half-hour time zone. Always write the time zone: "3 p.m. ET" (Eastern Time) or "10 a.m. PT" (Pacific Time).

Async work. "Async" (asynchronous) means people don't need to be online at the same time. Instead of a meeting, someone might record a short video or write a document for others to read later.

Boundaries. Many people try to protect their personal time — they may not reply in the evening or at weekends. Remember Ontario's "right to disconnect" law from Lesson 2!`,
    vocab: [
      { word: 'Hybrid', definition: 'A mix of two things — here, working partly at home and partly in the office.' },
      { word: 'Remote', definition: 'Working from home or another place, not the office.' },
      { word: 'Asynchronous', definition: 'Not happening at the same time.' },
      { word: 'Boundary', definition: 'A limit that shows what is acceptable to you.' },
    ],
    phrases: [
      { en: 'You\'re on mute!', local: '👉 What it means: We can\'t hear you — turn on your microphone.', phonetic: '', note: 'Probably the most common sentence of the 2020s!' },
      { en: 'Let\'s take this offline.', local: '👉 What it means: Let\'s discuss this later, separately — not in this meeting.', phonetic: '', note: 'Used when a topic is too long or only involves a few people.' },
      { en: 'Ping me if you need anything.', local: '👉 What it means: Send me a quick chat message.', phonetic: '', note: '"Ping" = send a short message.' },
      { en: 'I\'m OOO next week.', local: '👉 What it means: I\'m Out Of Office — on holiday or away.', phonetic: '', note: 'Many people set an automatic "OOO" email reply.' },
    ],
    discussion: [
      'Do you prefer working from home, in the office, or hybrid? Why?',
      'Do you use emojis in work messages? With your boss too?',
      'Practise: Write a short Slack message to the AI asking for help with a task.',
    ],
  },
  {
    title: 'Inclusive Language',
    emoji: '🤝',
    reading: `North American workplaces are very diverse. People come from many countries, cultures, and religions. Because of this, many companies pay attention to "inclusive language" — words that make everyone feel welcome.

Here are some common examples you may notice:

"Hi everyone" or "Hi team" instead of "Hi guys". "Guys" is still very common in casual speech, but some people prefer more neutral greetings in emails.

"Partner" or "spouse" instead of assuming someone has a husband or wife. If you don't know, ask about "your family" or "your weekend" instead.

Job titles without gender: "chairperson" or "chair", "firefighter", "police officer", "salesperson", "flight attendant".

"Happy Holidays" in December, because colleagues may celebrate Christmas, Hanukkah, Kwanzaa, or nothing at all.

Pronouns. Some people add their pronouns (like "she/her" or "he/him") to their email signature or video-call name. This is common in some workplaces and less common in others.

People's names. Learn to pronounce colleagues' names correctly. It's fine to ask: "How do you pronounce your name?" Many international employees appreciate this — and you can ask others to say your name correctly too!

Attitudes to these topics differ across North America. Some people strongly support inclusive language; others feel it has gone too far. As a newcomer, the safest approach is to watch how your colleagues speak and follow the style of your workplace.`,
    vocab: [
      { word: 'Diverse', definition: 'Including many different types of people or things.' },
      { word: 'Inclusive', definition: 'Including and welcoming everyone.' },
      { word: 'Neutral', definition: 'Not supporting or showing any side; here, not male or female.' },
      { word: 'Newcomer', definition: 'A person who has recently arrived somewhere.' },
    ],
    phrases: [
      { en: 'How do you pronounce your name?', local: '👉 What it means: I want to say your name correctly. (Respectful!)', phonetic: '', note: 'Always appreciated — and you can teach people your name too.' },
      { en: 'Hi team!', local: '👉 What it means: Hello everyone. (A safe, friendly email greeting.)', phonetic: '', note: 'Works for any group, any gender.' },
      { en: 'Any plans with your family this weekend?', local: '👉 What it means: Friendly small talk that doesn\'t assume anything personal.', phonetic: '', note: 'Safer than "your wife" or "your husband".' },
      { en: 'Let\'s make sure everyone has a chance to speak.', local: '👉 What it means: Some people are talking too much — let others speak.', phonetic: '', note: 'Managers say this to include quieter team members.' },
    ],
    discussion: [
      'Is there a similar idea of "inclusive language" in your language?',
      'How do you feel when people pronounce your name incorrectly?',
      'Practise: Teach the AI how to pronounce your name, and ask about its "weekend".',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. What went wrong, and what should the person do?

Situation 1: Mr. Johnson
Takumi, from Japan, starts a job in Austin. He calls his manager "Mr. Johnson" every day. After a week, his manager says, "Please, just call me Dave!" But Takumi still feels uncomfortable. What should he do?

Situation 2: The Silent Expert
Seo-yeon, from Korea, has excellent ideas but never speaks in team meetings because her manager is there. In her review, her manager says, "I'd love to hear more from you in meetings." What advice would you give her?

Situation 3: The Compliment
Rodrigo, from Mexico, tells a female colleague in Toronto, "You look very beautiful today — that dress is perfect for your figure." She looks uncomfortable and later mentions it to her manager. Why was this a problem? What could he have said instead?

Situation 4: Option B
In a meeting in New York, the team discusses two options. Fatima, from Saudi Arabia, strongly prefers option A. The manager says, "Thanks, everyone. Let's go with option B." After the meeting, Fatima continues to tell colleagues that option B is a mistake. What does North American culture expect her to do?

Situation 5: The Late-Night Message
Li Na, from China, works remotely for a company in Vancouver. She sends messages to her team at 11 p.m. and is surprised that nobody replies until the next morning. Her manager then tells her, "You don't need to work so late!" What is happening?`,
    vocab: [
      { word: 'Figure', definition: 'Here: the shape of a person\'s body.' },
      { word: 'Expert', definition: 'A person with special skill or knowledge.' },
      { word: 'Prefer', definition: 'To like one thing more than another.' },
      { word: 'Mention', definition: 'To speak or write about something briefly.' },
    ],
    phrases: [],
    discussion: [
      'Which situation would be most difficult for you? Why?',
      'In Situation 3, what is a safe compliment Rodrigo could give?',
      'In Situation 2, practise with the AI: share an idea in a "meeting" using soft language.',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

Flat on the surface: First names for everyone, open-plan offices, casual clothes, and bosses who say "My door's always open." Juniors are encouraged to share ideas and even disagree.

The hidden hierarchy: The boss still makes the final call. Watch who speaks last and who decides. "It would be great if you could..." is an instruction. Disagree politely, then "disagree and commit".

HR and the rules: Laws in the USA and Canada protect people from harassment and discrimination. Avoid comments about appearance and bodies, personal questions about age, marriage, religion, or children, and risky jokes. Keep physical contact to a handshake.

Dress codes and office life: Business formal, business casual, or casual — it depends on the industry and city. Dress a little more formally at first. Clean up in the kitchen, enjoy potlucks, and respect personal space.

Hybrid work: Slack and Teams, emojis, camera on, mute when not speaking, and always include the time zone. Respect people's evenings and weekends.

Inclusive language: "Hi team", "partner", gender-neutral job titles, "Happy Holidays", and learning to pronounce names correctly. Watch your colleagues and follow your workplace's style.

The big idea: The North American office is casual on the outside, but with serious rules on the inside. Understanding both will help you feel comfortable and stay out of trouble.`,
    vocab: [
      { word: 'Surface', definition: 'The outside part of something; what you see first.' },
      { word: 'Risky', definition: 'Possibly dangerous or likely to cause problems.' },
      { word: 'Respect', definition: 'To treat someone or something with care and consideration.' },
      { word: 'Trouble', definition: 'Problems or difficulties.' },
    ],
    phrases: [],
    discussion: [
      'What is the biggest difference between a North American office and an office in your country?',
      'Would you enjoy working in a "flat" office? Why or why not?',
      'Compare workplace hierarchy in Asia, Latin America, and North America.',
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

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is "Flat Offices, Big Rules — workplace hierarchy, HR rules, dress codes, hybrid work and inclusive language in the USA and Canada". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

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

export default function FlatOfficesBigRulesPage() {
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
            <div style={{ fontSize: '64px', flexShrink: 0 }}>🏢</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 7 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>Flat Offices, Big Rules</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>Open offices, hidden hierarchy, HR rules and hybrid work</p>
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
