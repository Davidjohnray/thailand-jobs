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
    title: 'How North Americans Give Feedback',
    emoji: '🥪',
    reading: `Your American manager reviews your report and says: "This is a great start! I really like the structure. Maybe we could look at the data section again — it might need a bit more detail. But overall, nice work!"

What did your manager really mean? Many people from other cultures would think: "She liked it. Just a few small changes." But in reality, your manager may be telling you that the data section has a serious problem and needs to be rewritten.

North American feedback can be confusing because it is direct in some ways and indirect in others. Americans are often direct about facts, deadlines, and decisions. But when they give criticism, they usually wrap it in positive language. They want to motivate people and protect the relationship.

In her well-known book "The Culture Map", business professor Erin Meyer describes how Americans often give three positive comments before a negative one — and describe even small successes with big words like "great" and "excellent". Compared to them, people from the Netherlands, Germany, or Israel give negative feedback much more directly. People from Japan, Thailand, or Indonesia may give it even more indirectly than Americans — sometimes through a third person.

This lesson will help you understand the North American style: the famous "feedback sandwich", the hidden meanings behind positive words, how Canadians are often even softer, and how to give and receive feedback successfully.`,
    vocab: [
      { word: 'Feedback', definition: 'Comments about how well or badly someone has done something.' },
      { word: 'Criticism', definition: 'Comments about what is wrong with something.' },
      { word: 'Wrap', definition: 'To cover something completely, like a present in paper.' },
      { word: 'Motivate', definition: 'To make someone want to do something or work harder.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'How do managers give negative feedback in your country? Directly or indirectly?',
      'What do you think the manager in the example really meant?',
    ],
  },
  {
    title: 'The Feedback Sandwich',
    emoji: '🍞',
    reading: `The "feedback sandwich" is one of the most famous ways North American managers give criticism. Like a sandwich, it has three layers:

Top slice of bread: something positive.
The filling: the criticism or problem.
Bottom slice of bread: something positive again.

For example:
"Your presentation was really well organised, and your slides looked great. (Positive) I think some parts were a little too long, and we lost the audience's attention near the end. (Criticism) But you clearly know the topic very well, and the client liked your energy. (Positive)"

The idea is to make criticism easier to hear, so the person stays motivated and doesn't feel attacked.

But the sandwich has a problem: sometimes people only taste the bread! A listener from another culture might hear "well organised", "looked great", "know the topic very well", and "the client liked your energy" — and completely miss the important message in the middle.

Many management experts now criticise the sandwich for exactly this reason. Some companies prefer clearer methods, like describing the situation, the behaviour, and its impact. But the sandwich is still very common in everyday North American workplaces.

So when you receive feedback in North America, always listen carefully for the filling — the part after "but", "however", "maybe", or "I wonder if". That is usually the real message.`,
    vocab: [
      { word: 'Layer', definition: 'One level of something that has several levels on top of each other.' },
      { word: 'Filling', definition: 'The food inside a sandwich, cake, or pie.' },
      { word: 'Attacked', definition: 'Criticised strongly or treated aggressively.' },
      { word: 'Impact', definition: 'The effect that something has.' },
    ],
    phrases: [
      { en: 'This is a great start!', local: '👉 What it means: It needs a lot more work.', phonetic: '', note: 'Ask: "What are the most important things to change?"' },
      { en: 'Overall, nice work — just a few small things.', local: '👉 What it means: Good, but those "small things" may be important. Fix them.', phonetic: '', note: 'Make a list of every "small thing" they mention.' },
      { en: 'I wonder if we could...', local: '👉 What it means: I want you to change this. (A polite instruction.)', phonetic: '', note: 'It sounds like a question, but it is often a request.' },
      { en: 'You might want to consider...', local: '👉 What it means: You should do this.', phonetic: '', note: '"Might want to" is soft, but the advice is serious.' },
    ],
    discussion: [
      'Have you ever received a "feedback sandwich"? Did you understand the real message?',
      'Do you think the feedback sandwich is a good method? Why or why not?',
      'Practise: Give the AI a "feedback sandwich" about a colleague\'s presentation.',
    ],
  },
  {
    title: 'Decoding American Feedback',
    emoji: '🔍',
    reading: `Because North Americans use so much positive language, the meaning of feedback often depends on what is NOT said, and on small changes in the words.

Here is a rough guide to what common phrases may really mean in a North American workplace:

"This is amazing! I love it!" — They really like it.
"This is great." — Good. Maybe a few small changes.
"This is good." — It's OK. Some changes are probably needed.
"This is fine." — Not very good. They expected more.
"This is interesting." — They are not sure, or they don't like it.
"Let's talk about this." — There is a problem to discuss.
"Can you walk me through your thinking?" — They don't understand it, or they don't agree.
"I'd like to see some changes before we move forward." — It's not ready.

Notice the pattern: positive words are so common that "fine" and "good" can sound weak. Real enthusiasm sounds very enthusiastic!

Body language and tone of voice also help. A big smile and an excited voice usually mean real approval. A pause, a short "Hmm", or a slow "OK..." usually means doubt.

If you are not sure, it is completely acceptable — and professional — to ask directly: "Thanks! Is there anything you'd like me to change?" or "On a scale of 1 to 10, how ready is this?" North Americans usually appreciate the question and will give you a clearer answer.`,
    vocab: [
      { word: 'Rough guide', definition: 'General advice that is not exact but is useful.' },
      { word: 'Pattern', definition: 'A regular way in which something happens.' },
      { word: 'Approval', definition: 'The feeling that something is good or acceptable.' },
      { word: 'Doubt', definition: 'A feeling of not being sure about something.' },
    ],
    phrases: [
      { en: 'This is fine.', local: '👉 What it means: Not great. They expected more.', phonetic: '', note: 'Ask what would make it better.' },
      { en: 'Can you walk me through your thinking?', local: '👉 What it means: I don\'t understand or don\'t agree. Explain your reasons.', phonetic: '', note: 'Stay calm and explain step by step.' },
      { en: 'Let\'s put a pin in that.', local: '👉 What it means: Let\'s stop discussing this for now (and maybe come back later).', phonetic: '', note: 'Often used when an idea is not accepted yet.' },
      { en: 'Love it!', local: '👉 What it means: Real approval — they truly like it!', phonetic: '', note: 'Strong, enthusiastic words usually mean real enthusiasm.' },
    ],
    discussion: [
      'Which phrase surprised you most? Why?',
      'In your language, are there words that sound positive but are actually negative?',
      'Practise: Ask the AI for clear feedback using "On a scale of 1 to 10..."',
    ],
  },
  {
    title: 'Canada, the World, and You',
    emoji: '🌍',
    reading: `How direct is North American feedback compared to the rest of the world? Imagine a scale from very direct to very indirect.

Very direct: In the Netherlands, Germany, Israel, and Russia, negative feedback is often given clearly and without much "bread": "This report has three mistakes. Please fix them."

In the middle: The USA is somewhere in the middle. Americans can be very direct about decisions and deadlines, but they usually soften criticism with positive language.

A little more indirect: Canada is often seen as slightly more indirect and polite than the USA. A Canadian manager might say, "This might need a little bit more work," when an American manager might say, "This needs more work." Canadians often use words like "maybe", "perhaps", "a little bit", and "just" to soften criticism.

Very indirect: In Japan, Korea, Thailand, Indonesia, and parts of China, negative feedback may be very indirect — given privately, through hints, or through a third person, so that nobody loses face. Saudi Arabia and many Middle Eastern cultures also value politeness and avoiding public criticism.

Latin American countries like Mexico and Brazil are often warm and indirect with criticism, especially with people they have a good relationship with.

So, if you are from Japan or Korea, North American feedback may feel quite direct. If you are from the Netherlands or Germany, it may feel too soft and unclear! Knowing where you are on the scale — and where the other person is — helps you understand each other.`,
    vocab: [
      { word: 'Scale', definition: 'A range of levels from low to high.' },
      { word: 'Soften', definition: 'To make something less strong or less direct.' },
      { word: 'Hint', definition: 'Something that suggests an idea without saying it directly.' },
      { word: 'Lose face', definition: 'To be embarrassed or lose respect in front of others.' },
    ],
    phrases: [
      { en: 'It might just need a little bit more work.', local: '👉 What it means (Canada): It needs more work. Maybe quite a lot!', phonetic: '', note: 'Canadian softeners: just, a little bit, maybe, perhaps.' },
      { en: 'To be honest...', local: '👉 What it means: Get ready — direct criticism is coming.', phonetic: '', note: 'This phrase often comes before a negative opinion.' },
      { en: 'I\'m going to be really direct with you.', local: '👉 What it means: This is serious. Listen carefully.', phonetic: '', note: 'North Americans warn you before being very direct.' },
      { en: 'No offense, but...', local: '👉 What it means: I\'m about to say something that might offend you.', phonetic: '', note: '(American spelling: "offense"; Canadian/British: "offence".)' },
    ],
    discussion: [
      'Where is your culture on the scale from very direct to very indirect?',
      'Would North American feedback feel too direct or too soft for you? Why?',
      'Have you ever worked with someone much more direct or indirect than you? What happened?',
    ],
  },
  {
    title: 'Receiving Feedback Well',
    emoji: '👂',
    reading: `In North American workplaces, feedback is a regular part of work life. Many companies have formal performance reviews once or twice a year, regular one-to-one meetings ("1:1s") with managers, and sometimes "360-degree feedback", where your manager, colleagues, and team all give feedback about you.

Here is how to receive feedback well, North American style:

Listen without interrupting. Even if you disagree, let the person finish.

Say thank you. "Thanks for the feedback — that's really helpful." This shows maturity and professionalism.

Don't take it personally. Feedback is about your work, not about you as a person. In North America, receiving criticism calmly is seen as a strength.

Ask clarifying questions. "Can you give me an example?" or "What would a great version look like?" helps you understand exactly what to change.

Don't over-apologise. One "Sorry about that" is fine. Apologising many times can make you look less confident.

Show improvement. Use the feedback, and tell your manager later: "I worked on what you said about my presentations. How did today's one go?"

Self-evaluation. Many performance reviews ask you to rate yourself first. In some Asian cultures, people give themselves low scores to be modest. In North America, this can hurt you — your manager may believe your score! Be honest, and give yourself credit for your real achievements.`,
    vocab: [
      { word: 'Performance review', definition: 'A meeting where a manager discusses how well an employee has done their job.' },
      { word: 'Maturity', definition: 'Behaving in a calm and sensible way, like an adult.' },
      { word: 'Clarify', definition: 'To make something clearer and easier to understand.' },
      { word: 'Evaluation', definition: 'A judgement about how good or bad something is.' },
    ],
    phrases: [
      { en: 'Thanks for the feedback — that\'s really helpful.', local: '👉 What it means: I accept your comments professionally. (Even if they hurt a little!)', phonetic: '', note: 'Perfect first response to any feedback.' },
      { en: 'Can you give me an example?', local: '👉 What it means: Help me understand exactly what to change.', phonetic: '', note: 'A professional, not rude, question.' },
      { en: 'Let\'s set up a 1:1.', local: '👉 What it means: Let\'s have a private one-to-one meeting.', phonetic: '', note: 'Many managers have weekly or monthly 1:1s with each team member.' },
      { en: 'You exceeded expectations.', local: '👉 What it means: Great performance review — you did better than expected!', phonetic: '', note: 'A common rating in formal reviews: "meets", "exceeds" or "below expectations".' },
    ],
    discussion: [
      'How do you usually react when someone criticises your work?',
      'Do you think rating yourself in a performance review is a good idea? How would you rate yourself?',
      'Practise: The AI gives you some feedback. Respond in a professional way.',
    ],
  },
  {
    title: 'Giving Feedback to North Americans',
    emoji: '🗣️',
    reading: `What if you need to give feedback to a North American colleague — or even your boss? Here are some useful strategies.

Choose the right time and place. Give critical feedback in private, not in front of the team — just like in Asia and Latin America.

Ask first. "Can I give you some feedback about the meeting?" This simple question is very common and makes people feel respected.

Start with something real and positive. You don't need a full sandwich, but a genuine positive comment helps: "I thought your opening was really strong."

Be specific. "The presentation was too long" is vague. "We ran ten minutes over time, so we didn't have time for questions" is clear and useful.

Use "I" statements. "I felt confused when the numbers changed" sounds less like an attack than "You confused everyone."

Suggest, don't command. "What if we tried..." or "Maybe next time we could..." works better than "You must..."

Feedback to your boss ("managing up"). In North America, it is usually acceptable to give your manager feedback — politely and privately. Many managers ask for it: "Is there anything I could do better to support you?" This is a real question! A respectful, honest answer can improve your working relationship.

Positive feedback matters too. North Americans give lots of praise — and appreciate receiving it. "Thanks for your help with the report — it saved me hours" is a small comment with a big impact.`,
    vocab: [
      { word: 'Strategy', definition: 'A plan or method for achieving something.' },
      { word: 'Genuine', definition: 'Real and sincere, not fake.' },
      { word: 'Vague', definition: 'Not clear or detailed.' },
      { word: 'Praise', definition: 'Words that show you admire or approve of someone.' },
    ],
    phrases: [
      { en: 'Can I give you some feedback?', local: '👉 What it means: I have a comment — maybe a criticism. Is now a good time?', phonetic: '', note: 'Very common and respectful. Wait for "Sure!" before you continue.' },
      { en: 'What if we tried...?', local: '👉 What it means: I think we should do this differently.', phonetic: '', note: 'A soft, collaborative way to suggest a change.' },
      { en: 'Is there anything I could do better to support you?', local: '👉 What it means: (From a manager) Please give me honest feedback — I really want it.', phonetic: '', note: 'Give one or two polite, specific suggestions.' },
      { en: 'Kudos to Sarah for her work on this!', local: '👉 What it means: Public praise — well done, Sarah!', phonetic: '', note: '"Kudos" (from Greek) = praise. Very common in emails and on Slack.' },
    ],
    discussion: [
      'Would you feel comfortable giving feedback to your boss? Why or why not?',
      'Which strategy on this page do you think is the most useful?',
      'Practise: Give the AI polite feedback about a long meeting, using an "I" statement.',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. What is really happening, and what should the person do?

Situation 1: The Missing Filling
Daisuke, from Japan, shows his manager in San Francisco a project plan. She says, "Wow, great work on the timeline! The budget section might need a little more thought. But overall, really solid!" Daisuke changes nothing. Two weeks later, his manager is frustrated: "I asked you to fix the budget!" What did Daisuke miss?

Situation 2: The Low Score
In her first performance review in Toronto, Ha-eun, from Korea, rates herself "2 out of 5" in every category, to be modest. Her manager says, "I'm surprised you feel this way. Let's talk about how we can improve your performance." Ha-eun is shocked. What went wrong?

Situation 3: The Direct Visitor
Lukas, a German engineer, is working with a team in Chicago. In a meeting, he says, "This design is wrong. It won't work." The room goes quiet, and his American colleague looks hurt. How could Lukas say the same thing in a more North American way?

Situation 4: The Over-Apology
Gabriela, from Mexico, receives feedback that her report had some errors. She says "I'm so sorry" six times during the conversation. Her manager says, "Hey, it's OK — it's not a big deal!" How could Gabriela respond more confidently?

Situation 5: Managing Up
Khalid, from Saudi Arabia, works in Houston. His manager asks, "Is there anything I could do better to support you?" Khalid would really like clearer deadlines, but he thinks it would be disrespectful to say so. What should he do?`,
    vocab: [
      { word: 'Timeline', definition: 'A plan showing when each part of a project will happen.' },
      { word: 'Solid', definition: 'Here: good, reliable, and well done.' },
      { word: 'Category', definition: 'A group of things of the same type.' },
      { word: 'Not a big deal', definition: 'Not important or serious.' },
    ],
    phrases: [],
    discussion: [
      'Which situation shows the biggest misunderstanding? Why?',
      'In Situation 3, rewrite Lukas\'s comment in North American style. Practise with the AI.',
      'In Situation 5, what exactly could Khalid say to his manager?',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

North American feedback: Direct about facts and decisions, but criticism is usually softened with positive language to motivate people and protect relationships.

The feedback sandwich: Positive → criticism → positive. Listen carefully for the "filling" — the part after "but", "maybe", or "I wonder if". Some people only hear the bread!

Decoding feedback: "Amazing! I love it!" = real approval. "Good" or "fine" may mean it needs work. "Interesting" may mean "I don't like it". "Can you walk me through your thinking?" = I don't agree or understand. If you're not sure, ask: "On a scale of 1 to 10, how ready is this?"

Canada and the world: The Netherlands and Germany are very direct. The USA is in the middle. Canada is often a little softer, with words like "just", "maybe", and "a little bit". Japan, Korea, and much of Asia are more indirect still.

Receiving feedback: Listen, say thank you, don't take it personally, ask for examples, don't over-apologise, and show improvement. In self-evaluations, be honest — don't rate yourself too low.

Giving feedback: Do it privately, ask first, be specific, use "I" statements, and suggest rather than command. Giving polite feedback to your manager ("managing up") is usually acceptable. And give lots of positive feedback too!`,
    vocab: [
      { word: 'Decode', definition: 'To discover the real meaning of a message.' },
      { word: 'Indirect', definition: 'Not said clearly or openly.' },
      { word: 'Command', definition: 'To tell someone to do something, using authority.' },
      { word: 'Acceptable', definition: 'Allowed or good enough.' },
    ],
    phrases: [],
    discussion: [
      'How is feedback in North America different from feedback in your country?',
      'Compare the "feedback sandwich" with how criticism is given in Asia and Latin America.',
      'What is the best piece of feedback you have ever received? How was it given?',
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

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is "The Feedback Sandwich — how North Americans give and receive feedback and criticism". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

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

export default function TheFeedbackSandwichPage() {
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
            <div style={{ fontSize: '64px', flexShrink: 0 }}>🥪</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 5 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>The Feedback Sandwich</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>How North Americans give and receive criticism</p>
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
