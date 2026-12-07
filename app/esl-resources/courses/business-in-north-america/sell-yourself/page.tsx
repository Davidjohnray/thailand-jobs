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
    title: 'Don\'t Hide Your Light',
    emoji: '🎤',
    reading: `In the Business in Asia course, you learned the Japanese saying: "The nail that sticks out gets hammered down." In many Asian cultures, modesty is a virtue. You let your work speak for itself, you give credit to the team, and you don't talk too much about your own success.

In North America, especially in the USA, the rules are different. If you don't talk about your achievements, people may not know about them — and they may assume you don't have any! Many Americans grow up learning to "sell themselves": to describe their skills confidently in job interviews, at networking events, and in performance reviews.

This doesn't mean North Americans like arrogant people. Nobody likes someone who brags all the time. The skill is to describe your achievements clearly, with facts and examples, in a positive but honest way.

Compare these two answers to "What did you do in your last job?":

"I was just a member of the marketing team. We did some campaigns."
"I led a team of four on our social media campaign, which increased online sales by 30% in six months."

In many cultures, the first answer sounds polite and humble. In North America, the second answer sounds professional and confident — and it is much more likely to get you the job.

In this lesson, you will learn how to sell yourself in a North American way: the elevator pitch, the résumé, LinkedIn, the job interview — and how to sound confident without sounding arrogant.`,
    vocab: [
      { word: 'Modesty', definition: 'Not talking too much about your own abilities or success.' },
      { word: 'Virtue', definition: 'A good quality in a person\'s character.' },
      { word: 'Achievement', definition: 'Something good that you have succeeded in doing.' },
      { word: 'Brag', definition: 'To talk too proudly about yourself.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'In your culture, is it polite to talk about your own achievements? Why or why not?',
      'Which answer about the marketing job sounds better to you? Why?',
    ],
  },
  {
    title: 'The Elevator Pitch',
    emoji: '🛗',
    reading: `Imagine you step into an elevator (a lift) and the CEO of the company you want to work for is standing next to you. You have about 30 seconds before the doors open. What do you say?

That is the idea behind the elevator pitch: a short, clear introduction of who you are, what you do, and what value you bring. North Americans use elevator pitches at networking events, conferences, job fairs, and even at parties when someone asks, "So, what do you do?"

A good elevator pitch has four parts:

1. Who you are: "Hi, I'm Yuki Tanaka."
2. What you do: "I'm a data analyst specialising in retail."
3. Your value or a short success: "Last year, I helped my company reduce delivery costs by 15%."
4. A connection or question: "I saw your company is expanding into Asia — I'd love to hear more about that."

The best pitches are short, natural, and focused on how you can help — not just a list of your job titles. Practise yours until you can say it without reading, but don't make it sound memorised.

Many visitors feel uncomfortable at first. Talking about yourself to a stranger can feel strange or even rude. But in North America, a confident pitch is a sign of professionalism. People are happy to hear it — and they will often give you their own pitch in return.

Top tip: Prepare two versions — a 30-second version for quick meetings and a 1-minute version for longer conversations.`,
    vocab: [
      { word: 'Elevator', definition: 'American English for "lift" — a machine that carries people between floors.' },
      { word: 'Value', definition: 'Here: how useful or important you are to someone.' },
      { word: 'Expand', definition: 'To grow larger, for example by opening in new places.' },
      { word: 'Memorised', definition: 'Learned by heart, word for word.' },
    ],
    phrases: [
      { en: 'So, what do you do?', local: '👉 What it means: Give me your short elevator pitch — your job and what you\'re good at.', phonetic: '', note: 'Answer in 30 seconds, then ask them the same question.' },
      { en: 'Tell me a bit about yourself.', local: '👉 What it means: Your professional story — not your family or hobbies (unless they ask).', phonetic: '', note: 'Present → past → future: "Now I\'m... Before that... Next I want to..."' },
      { en: 'Here\'s my card — let\'s connect on LinkedIn.', local: '👉 What it means: I\'d like to stay in professional contact.', phonetic: '', note: 'Send a LinkedIn request within 24 hours.' },
      { en: 'That\'s really impressive!', local: '👉 What it means: A friendly, polite reaction to your pitch. (Not always a job offer!)', phonetic: '', note: 'Say "Thank you!" and ask about them.' },
    ],
    discussion: [
      'Have you ever had to introduce yourself professionally in 30 seconds? How did it go?',
      'Which part of the elevator pitch would be the hardest for you?',
      'Practise: Give the AI your 30-second elevator pitch and ask for feedback.',
    ],
  },
  {
    title: 'The North American Résumé',
    emoji: '📄',
    reading: `In the USA and Canada, a job application usually needs a résumé — a one- or two-page summary of your work experience, education, and skills. (In the USA, "CV" usually means a longer academic document for professors and researchers.)

A North American résumé is very different from those in many other countries. Here is what NOT to include:

No photo. Including a photo can actually hurt your chances.
No age or date of birth.
No marital status or number of children.
No religion, nationality, or ethnicity.
No height, weight, or health information.

Why? Laws in the USA and Canada protect people from discrimination based on things like age, religion, race, and gender. Many companies don't want to see this information, so they cannot be accused of using it unfairly. Your résumé should only show what you can DO.

What SHOULD you include?
Contact details: name, phone, email, LinkedIn, and city.
A short professional summary (2–3 lines).
Work experience, starting with the most recent job.
Achievements with numbers: "Increased sales by 25%", "Managed a budget of $200,000", "Trained 12 new employees".
Strong action verbs: led, created, improved, launched, reduced, organised.
Education and relevant skills, including languages — they are a big advantage!

Keep it clear, simple, and easy to read quickly. Many recruiters spend less than a minute on each résumé, and many companies use software to scan résumés for keywords from the job advert.`,
    vocab: [
      { word: 'Résumé', definition: 'A short document listing your work experience, education and skills, used to apply for jobs.' },
      { word: 'Discrimination', definition: 'Treating a person unfairly because of their age, gender, religion, race, etc.' },
      { word: 'Recruiter', definition: 'A person whose job is to find people for jobs.' },
      { word: 'Keyword', definition: 'An important word that people or computers look for in a text.' },
    ],
    phrases: [
      { en: 'Please submit your résumé and cover letter.', local: '👉 What it means: Send your résumé AND a one-page letter explaining why you want this job.', phonetic: '', note: 'Write a new cover letter for each job — not a copy.' },
      { en: 'Results-driven professional...', local: '👉 What it means: A very common résumé phrase — almost too common!', phonetic: '', note: 'Show results with numbers instead of just saying it.' },
      { en: 'Increased customer satisfaction by 20%.', local: '👉 What it means: A strong, measurable achievement — exactly what recruiters want.', phonetic: '', note: 'Start each bullet point with an action verb.' },
      { en: 'References available upon request.', local: '👉 What it means: I can give you names of past managers who will recommend me.', phonetic: '', note: 'Many people now leave this line out — it is expected.' },
    ],
    discussion: [
      'What information is usually on a résumé or CV in your country? Is a photo normal?',
      'Do you think it is a good idea to remove age and photos from résumés? Why or why not?',
      'Practise: Tell the AI about one achievement from your work or studies, using a number.',
    ],
  },
  {
    title: 'LinkedIn and Networking',
    emoji: '💼',
    reading: `In North America, many jobs are never advertised publicly. They are filled through networking — personal contacts and recommendations. And the most important tool for professional networking is LinkedIn.

A strong LinkedIn profile has:
A professional photo — friendly, clear, with a simple background.
A headline that describes what you do: "Marketing Specialist | Social Media | Bilingual English–Japanese".
An "About" section — like a written elevator pitch.
Your experience, with achievements, just like your résumé.
Skills, and recommendations from colleagues or managers.

When you send a connection request to someone you don't know well, always add a short personal message: "Hi Sarah, I enjoyed your talk at the conference today about e-commerce in Asia. I'd love to connect."

North Americans also use "informational interviews" or "coffee chats". You ask someone who works in a company or industry you are interested in for 15–20 minutes of their time to learn about their career. You do NOT ask for a job directly — you ask for advice. Many people are happy to help, and these conversations can lead to job opportunities later.

Networking events, industry meetups, alumni groups (people from your university), and professional associations are also very common.

For many people from Asian cultures, contacting strangers can feel uncomfortable or too forward. But in North America, it is normal and expected — as long as you are polite, specific, and respect people's time.`,
    vocab: [
      { word: 'Advertise', definition: 'To tell the public about something, such as a job.' },
      { word: 'Headline', definition: 'Here: the short description under your name on a profile.' },
      { word: 'Alumni', definition: 'People who studied at the same school or university.' },
      { word: 'Forward', definition: 'Here: too confident or direct in a way that may seem rude.' },
    ],
    phrases: [
      { en: 'I\'d love to pick your brain.', local: '👉 What it means: I\'d like to ask you for advice and learn from your experience.', phonetic: '', note: 'Common, friendly, but a bit casual. "I\'d love to hear your advice" is more formal.' },
      { en: 'Open to work', local: '👉 What it means: A LinkedIn sign showing that you are looking for a new job.', phonetic: '', note: 'You can show it publicly or only to recruiters.' },
      { en: 'Let me know if I can ever return the favor.', local: '👉 What it means: Thank you — and I want to help you too. (Networking is two-way!)', phonetic: '', note: 'A good line to end a thank-you message.' },
      { en: 'Who else would you recommend I talk to?', local: '👉 What it means: Can you introduce me to more people? (A great networking question.)', phonetic: '', note: 'Ask this at the end of a coffee chat.' },
    ],
    discussion: [
      'Do you use LinkedIn? How popular is it in your country?',
      'Would you feel comfortable sending a message to a stranger to ask for career advice?',
      'Practise: Write a LinkedIn connection message with the AI.',
    ],
  },
  {
    title: 'The Job Interview',
    emoji: '🧑‍💼',
    reading: `A North American job interview often follows a familiar pattern. Here are the key parts — and how to handle them.

"Tell me about yourself." This is usually the first question. Give a 1–2 minute professional summary: your current role, key experience and achievements, and why you are interested in this job. Don't start with where you were born!

Behavioural questions. Many interviews ask: "Tell me about a time when you..." — solved a problem, worked in a team, handled conflict. Use the STAR method:
Situation: the background.
Task: what you needed to do.
Action: what YOU did.
Result: what happened — with numbers if possible.

"What is your greatest weakness?" Choose a real but small weakness and show how you are improving it: "I used to find public speaking difficult, so I joined a presentation club. Now I present to clients every month."

Questions about salary. You may be asked, "What are your salary expectations?" Research the market range first. Some places in the USA and Canada now require companies to show salary ranges in job adverts.

Illegal questions. In the USA and Canada, interviewers should not ask about your age, religion, marital status, children, or nationality. If they do, you can politely redirect: "I'm not sure how that relates to the role, but I can tell you about my experience..."

"Do you have any questions for us?" Always say yes! Ask about the team, the challenges of the role, or what success looks like in the first six months.

After the interview, send a short thank-you email within 24 hours.`,
    vocab: [
      { word: 'Behavioural', definition: 'Connected with the way someone acts or behaves.' },
      { word: 'Conflict', definition: 'A disagreement or argument between people.' },
      { word: 'Salary range', definition: 'The lowest and highest amount of money a job might pay.' },
      { word: 'Redirect', definition: 'To change the direction or topic of something.' },
    ],
    phrases: [
      { en: 'What\'s your greatest weakness?', local: '👉 What it means: Show you are self-aware and working to improve. (Not a trick!)', phonetic: '', note: 'Never say "I have no weaknesses" or "I\'m a perfectionist".' },
      { en: 'Tell me about a time when...', local: '👉 What it means: Give a real example from your experience — use the STAR method.', phonetic: '', note: 'Situation → Task → Action → Result.' },
      { en: 'Do you have any questions for us?', local: '👉 What it means: Show interest! Saying "No" can look like you don\'t care.', phonetic: '', note: 'Prepare 2–3 good questions before the interview.' },
      { en: 'We\'ll be in touch.', local: '👉 What it means: We\'ll contact you if... maybe. (Not a yes or a no.)', phonetic: '', note: 'Send a thank-you email, then follow up after about a week if you hear nothing.' },
    ],
    discussion: [
      'How are job interviews different in your country?',
      'What would you say if an interviewer asked about your age or marital status?',
      'Practise: Ask the AI to interview you with "Tell me about yourself" and one STAR question.',
    ],
  },
  {
    title: 'Confident, Not Arrogant',
    emoji: '⚖️',
    reading: `Selling yourself in North America is a balance. Too modest, and people won't notice your skills. Too boastful, and people will find you arrogant. How do you find the middle?

Use facts, not just adjectives. "I'm the best salesperson" sounds arrogant. "I had the highest sales in my region last year" is a fact — confident, but not boastful.

Use "I" for your work, and "we" for the team. In many Asian cultures, people say "we" for everything. In North American interviews, the interviewer wants to know what YOU did. Try: "Our team launched a new app. I was responsible for the user testing, and I found three major problems before launch."

Show enthusiasm. North Americans like energy and passion. "I'm really excited about this role because..." sounds positive and natural.

Be proud, but thank others. "I'm proud of that project — and I learned a lot from my manager" shows both confidence and good teamwork.

Admit what you don't know. Confidence also means being honest: "I haven't used that software yet, but I learn quickly — I learned Salesforce in two weeks in my last job."

Avoid putting yourself down. "My English is bad", "I'm just an assistant", or "I'm not very good at this" can make people believe you! Try "I'm still improving my English" or "As an assistant, I managed..."

Remember: North Americans expect you to promote yourself a little. If you are very modest, they won't think you are polite — they may think you are not confident or not qualified.`,
    vocab: [
      { word: 'Boastful', definition: 'Talking too proudly about yourself.' },
      { word: 'Adjective', definition: 'A word that describes a noun, like "good" or "fast".' },
      { word: 'Enthusiasm', definition: 'A strong feeling of excitement and interest.' },
      { word: 'Qualified', definition: 'Having the skills or education needed for a job.' },
    ],
    phrases: [
      { en: 'I\'m a team player.', local: '👉 What it means: A very common, overused phrase. It doesn\'t prove anything!', phonetic: '', note: 'Better: give a real example of working well in a team.' },
      { en: 'I\'m proud of what we achieved.', local: '👉 What it means: Confident AND team-focused. A great balance.', phonetic: '', note: 'Follow with what YOU did specifically.' },
      { en: 'I\'m a quick learner.', local: '👉 What it means: I don\'t have this skill yet, but I can learn it. (Show proof!)', phonetic: '', note: 'Add an example: "I learned Excel macros in one month."' },
      { en: 'Don\'t sell yourself short!', local: '👉 What it means: You\'re being too modest — talk about your achievements!', phonetic: '', note: 'Something an American friend or mentor might tell you.' },
    ],
    discussion: [
      'Do you usually say "I" or "we" when you talk about your work? Why?',
      'Where is the line between confident and arrogant in your culture?',
      'Practise: Tell the AI about an achievement — confidently, but not arrogantly.',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. What went wrong — or what should the person do?

Situation 1: The Modest Candidate
In a job interview in Toronto, Takumi, from Japan, is asked about his biggest success. He says, "I didn't do much. My team did everything. I just helped a little." In reality, he led the project. He doesn't get the job. Why? What should he have said?

Situation 2: The Photo Résumé
Seo-yeon, from Korea, sends her résumé to 30 companies in the USA. It includes a photo, her date of birth, her height, and her parents' jobs. She gets no replies. What should she change?

Situation 3: The Silent Networker
Rafael, from Brazil, goes to a networking event in Austin. He feels shy and stands near the food all evening. When someone finally asks, "So, what do you do?", he says, "Oh, I'm in marketing," and nothing more. The conversation ends quickly. How could he prepare better?

Situation 4: The Personal Question
In an interview in Chicago, the interviewer asks Aisha, from Saudi Arabia, "Are you married? Are you planning to have children soon?" Aisha feels uncomfortable. What can she say?

Situation 5: The "No Questions" Ending
At the end of an interview in San Diego, the interviewer asks Wang Lei, from China, "Do you have any questions for us?" He says, "No, thank you. You explained everything very clearly." He thinks this is polite. The interviewer writes "not very interested" in her notes. What could Wang Lei have asked?`,
    vocab: [
      { word: 'Candidate', definition: 'A person who is applying for a job.' },
      { word: 'In reality', definition: 'What is actually true.' },
      { word: 'Networker', definition: 'A person who meets people to make professional contacts.' },
      { word: 'Interviewer', definition: 'The person who asks the questions in an interview.' },
    ],
    phrases: [],
    discussion: [
      'Which situation would be the most difficult for you? Why?',
      'In Situation 1, what exactly should Takumi have said? Practise it with the AI using the STAR method.',
      'In Situation 5, write three good questions Wang Lei could ask.',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

Selling yourself: In North America, talking clearly about your achievements is expected and professional. If you are too modest, people may not notice your skills. Use facts, examples and numbers.

The elevator pitch: A 30-second introduction — who you are, what you do, your value, and a connection or question. Practise it until it sounds natural.

The résumé: One or two pages. No photo, age, marital status, religion, or nationality — laws protect against discrimination. Include achievements with numbers and strong action verbs. Languages are a big advantage.

LinkedIn and networking: Many jobs are found through contacts. Build a professional profile, add personal messages to connection requests, and ask for coffee chats or informational interviews — ask for advice, not jobs.

The job interview: Prepare "Tell me about yourself", use the STAR method for "Tell me about a time when...", choose a real but small weakness, research salary ranges, politely redirect illegal questions, always ask questions at the end, and send a thank-you email.

Confident, not arrogant: Use facts, not just adjectives. Use "I" for your work and "we" for the team. Show enthusiasm, admit what you don't know, and don't put yourself down.

Compared to Asia, where modesty is often a virtue, North America rewards clear self-promotion. Compared to Latin America, it relies less on personal connections and more on formal applications — but networking is still very important.`,
    vocab: [
      { word: 'Expected', definition: 'Thought to be normal or necessary.' },
      { word: 'Profile', definition: 'A description of a person, for example on a website.' },
      { word: 'Research', definition: 'To study something carefully to find information.' },
      { word: 'Reward', definition: 'To give something good to someone because of their behaviour.' },
    ],
    phrases: [],
    discussion: [
      'Which part of "selling yourself" is the most different from your culture?',
      'Do you think North American-style self-promotion would work in your country? Why or why not?',
      'Prepare your elevator pitch and say it to the AI. What feedback do you get?',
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

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is "Sell Yourself — self-promotion, elevator pitches, résumés, LinkedIn and job interviews in the USA and Canada". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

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

export default function SellYourselfPage() {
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
            <div style={{ fontSize: '64px', flexShrink: 0 }}>🎤</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 4 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>Sell Yourself</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>Elevator pitches, résumés, LinkedIn and interviews</p>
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
