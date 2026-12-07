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
    title: 'Not the 51st State',
    emoji: '🍁',
    reading: `There is one mistake that almost every Canadian has experienced: being called an American. For many Canadians, it is a little annoying — like calling a New Zealander an Australian, or a Korean person Japanese.

At first, Canada and the USA look very similar. People speak English (mostly), drive on the right, use dollars, watch the same TV shows, and shop at many of the same stores. The two countries share the world's longest international border, and each is one of the other's biggest trading partners.

But Canada is a different country with its own history, values, and identity:

Size and people. Canada is the second-largest country in the world by area, but it has only around 41 million people — about one-eighth of the US population. Most Canadians live within a few hundred kilometres of the US border.

Government. Canada is a parliamentary democracy with a Prime Minister. The British monarch is still officially the head of state, because Canada is part of the Commonwealth.

Two official languages. Canada is officially bilingual: English and French.

Health care. Canada has a public health care system, run by each province.

Identity. Many Canadians define themselves partly by how they are different from Americans — often seeing themselves as more polite, more multicultural, and more community-minded.

In this lesson, you will learn about Canadian English, bilingual Canada, how to do business in Quebec (with real French phrases!), and Canada's famous "cultural mosaic".`,
    vocab: [
      { word: 'Identity', definition: 'Who a person or group is; the qualities that make them different.' },
      { word: 'Border', definition: 'The line that separates two countries.' },
      { word: 'Parliamentary democracy', definition: 'A system where the people elect a parliament, and the government comes from it.' },
      { word: 'Bilingual', definition: 'Using or able to speak two languages.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'What did you know about Canada before this lesson?',
      'Are people from your country sometimes confused with people from a neighbouring country? How do they feel?',
    ],
  },
  {
    title: 'Canadian English, Eh?',
    emoji: '🗣️',
    reading: `Canadian English sounds very similar to American English, but there are some important differences.

Spelling. Canadians often use British spellings: "colour", "favourite", "centre", "theatre", "cheque". But they use American spellings for some words, like "organize" and "tire". In business documents, it is good to use Canadian spelling for Canadian clients.

The alphabet. The last letter is "zed" in Canada (and the UK), but "zee" in the USA.

Measurements. Canada officially uses the metric system: kilometres, Celsius, kilograms. But in daily life, many Canadians still give their height in feet and inches and their weight in pounds!

Money words. The Canadian one-dollar coin is called a "loonie" (because it shows a bird called a loon), and the two-dollar coin is a "toonie".

Everyday words:
"Washroom" (Canada) — "restroom" or "bathroom" (USA)
"Toque" — a warm winter hat (USA: "beanie")
"Double-double" — a coffee with two creams and two sugars (made famous by the coffee chain Tim Hortons)
"Eh?" — added at the end of a sentence, like "right?": "Nice day, eh?"

"Sorry". Canadians are famous for saying sorry — even when someone else bumps into them! In Canada, "sorry" is often just a polite way to say "excuse me" or to show sympathy. It doesn't always mean "I made a mistake." Remember the Canadian politeness from Lesson 3.`,
    vocab: [
      { word: 'Metric system', definition: 'A measuring system using metres, kilograms, and litres.' },
      { word: 'Cheque', definition: 'A written order to a bank to pay money (US spelling: "check").' },
      { word: 'Bump into', definition: 'To hit someone or something accidentally while moving.' },
      { word: 'Sympathy', definition: 'Understanding and caring about someone else\'s problems.' },
    ],
    phrases: [
      { en: 'Sorry!', local: '👉 What it means (Canada): Excuse me / Oops / I feel bad for you — not always an apology!', phonetic: '', note: 'Canadians may say it even when it\'s your fault.' },
      { en: 'It\'s cold out, eh?', local: '👉 What it means: It\'s cold, isn\'t it? (Inviting you to agree.)', phonetic: '', note: '"Eh?" works like "right?" — don\'t overuse it as a joke!' },
      { en: 'Where\'s the washroom?', local: '👉 What it means: Where\'s the toilet? (Canada)', phonetic: '', note: 'In the USA: "restroom" or "bathroom".' },
      { en: 'Can I get a double-double?', local: '👉 What it means: A coffee with two creams and two sugars, please.', phonetic: '', note: 'A Canadian classic — especially at Tim Hortons.' },
    ],
    discussion: [
      'Which Canadian word or expression do you like the most?',
      'Is there a word in your language that is used as often as Canadians use "sorry"?',
      'Practise: Have small talk with the AI as a Canadian colleague — about the weather!',
    ],
  },
  {
    title: 'Bilingual Canada',
    emoji: '🇫🇷',
    reading: `Canada has two official languages: English and French. Since the Official Languages Act of 1969, the federal government has provided services in both languages.

French is the first language of around one in five Canadians. Most French speakers live in Quebec, but there are also important French-speaking communities in New Brunswick (the only officially bilingual province), Ontario, and Manitoba.

You can see bilingualism everywhere in Canada:

Product packaging. Food and products sold across Canada have labels in both English and French. Cereal boxes are a famous way that Canadian children see French every day!

Government. Federal government websites, documents, and signs are in both languages. Many senior government jobs require both English and French.

Business. Large national companies often need bilingual staff, especially in customer service, sales, and management. Being bilingual is a big career advantage in Canada.

Education. Many English-speaking Canadian parents send their children to "French immersion" schools, where lessons are taught in French.

But most Canadians are not bilingual. Outside Quebec, the majority of people speak only English (or English plus another language from their family's home country). In Quebec, many people — especially in Montreal — speak both French and English, but in many parts of the province, French is the main language of daily life.

For international business people, a few words of French can make a great impression, especially in Quebec.`,
    vocab: [
      { word: 'Official language', definition: 'A language that a government uses for laws and services.' },
      { word: 'Province', definition: 'One of the main regions that a country like Canada is divided into.' },
      { word: 'Packaging', definition: 'The box, bag, or wrapping that a product is sold in.' },
      { word: 'Immersion', definition: 'Learning a language by using it all the time.' },
    ],
    phrases: [
      { en: 'Hello', local: 'Bonjour', phonetic: 'bon-ZHOOR', note: 'The essential greeting. Use it every time you enter a shop or office in Quebec.' },
      { en: 'Thank you very much', local: 'Merci beaucoup', phonetic: 'mair-SEE boh-KOO', note: 'Always appreciated, even if the conversation continues in English.' },
      { en: 'Do you speak English?', local: 'Parlez-vous anglais?', phonetic: 'par-lay VOO ahn-GLAY', note: 'Asking in French first is much more polite than starting in English.' },
      { en: 'I speak a little French', local: 'Je parle un peu français', phonetic: 'zhuh parl uhn PUH frahn-SAY', note: 'People will usually be happy and switch to help you.' },
    ],
    discussion: [
      'Does your country have more than one official language?',
      'Would you like to learn French? Why or why not?',
      'Practise: Greet the AI in French, then ask in French if it speaks English.',
    ],
  },
  {
    title: 'Doing Business in Quebec',
    emoji: '⚜️',
    reading: `Quebec is Canada's largest province by area and home to around nine million people. Its biggest city, Montreal, is one of the largest French-speaking cities in the world.

Quebec is different from the rest of Canada in many ways. It has its own culture, history, and even its own legal system for private matters (based on French civil law, while the rest of Canada uses English common law).

French is the official language of Quebec. The Charter of the French Language, often called "Bill 101", was passed in 1977, and it was strengthened by another law, Bill 96, in 2022. These laws affect business:

Signs and advertising. French must be the main language on commercial signs, with any other language less prominent.

The workplace. Employees have the right to work in French, and many companies must use French as their normal language of work.

Customers. Businesses must serve customers in French.

Contracts and documents. Many official documents must be available in French.

So if your company wants to do business in Quebec, French is not optional — it is the law.

Business culture. Many people find Quebec's business culture a little closer to Europe than to the USA: relationships matter, business lunches may be longer, and people may greet each other with "la bise" — a light kiss on each cheek — among friends (though a handshake is normal in business).

"Bonjour-Hi!" In Montreal, shop workers often greet customers with "Bonjour-Hi!" — inviting you to choose which language to continue in. If you reply "Bonjour," they will usually continue in French; if you reply "Hi," they may switch to English.`,
    vocab: [
      { word: 'Civil law', definition: 'A legal system based on written codes, used in France and much of Europe and Latin America.' },
      { word: 'Strengthen', definition: 'To make something stronger.' },
      { word: 'Prominent', definition: 'Easy to see; important or noticeable.' },
      { word: 'Commercial', definition: 'Related to business and buying and selling.' },
    ],
    phrases: [
      { en: 'Hello-Hi! (Montreal greeting)', local: 'Bonjour-Hi!', phonetic: 'bon-zhoor HI', note: 'Your reply chooses the language: "Bonjour" for French, "Hi" for English.' },
      { en: 'Have a good day', local: 'Bonne journée', phonetic: 'bun zhoor-NAY', note: 'A friendly goodbye when leaving a shop or meeting.' },
      { en: 'Excuse me', local: 'Excusez-moi', phonetic: 'ex-kew-zay MWAH', note: 'To get attention, or to pass someone politely.' },
      { en: 'Nice to meet you', local: 'Enchanté(e)', phonetic: 'ahn-shahn-TAY', note: 'Add an "e" in writing if you are a woman — the sound is the same.' },
    ],
    discussion: [
      'How would you reply to "Bonjour-Hi!"? Why?',
      'Why do you think Quebec has strong laws to protect the French language?',
      'Practise: Begin a business meeting with the AI using a French greeting, then continue in English.',
    ],
  },
  {
    title: 'Quebec French Survival Guide',
    emoji: '🥖',
    reading: `Quebec French (sometimes called "québécois") is different from the French spoken in France — in pronunciation, in some vocabulary, and in many everyday expressions. People from France and Quebec understand each other, but some words are different, and the accent is very distinctive.

Interestingly, Quebec is often more careful than France about avoiding English words. In France, people say "le week-end" and "un e-mail". In Quebec, people often say "la fin de semaine" and "un courriel". Even stop signs in Quebec say "ARRÊT" instead of "STOP" (France uses "STOP"!).

Here are some useful Quebec expressions:

"Bienvenue" — In France, this means "welcome". In Quebec, it is also the usual reply to "Merci" — like "You're welcome."

"C'est correct" — "It's OK" or "It's fine." Very common in Quebec.

"Tiguidou" — An informal Quebec word meaning "great!" or "perfect!"

"Le dépanneur" — The corner store or convenience store (often called "le dép"). In France, a "dépanneur" is a person who repairs cars!

"Magasiner" — "To go shopping." In France, people say "faire du shopping."

"Le déjeuner" — In Quebec, this means breakfast, and "le dîner" means lunch! In France, "le déjeuner" is lunch and "le dîner" is dinner. Be careful when making a business lunch appointment!

Don't worry about speaking perfectly. Quebecers usually appreciate any effort to speak French. Even "Bonjour" and "Merci" show respect for their language and culture.`,
    vocab: [
      { word: 'Distinctive', definition: 'Easy to recognise because it is different from others.' },
      { word: 'Expression', definition: 'A word or group of words with a particular meaning.' },
      { word: 'Convenience store', definition: 'A small shop that sells food and everyday items, often open late.' },
      { word: 'Effort', definition: 'An attempt to do something, especially something difficult.' },
    ],
    phrases: [
      { en: 'You\'re welcome (Quebec)', local: 'Bienvenue', phonetic: 'byan-veh-NOO', note: 'In France, people usually say "De rien" — in Quebec, "Bienvenue" is common.' },
      { en: 'It\'s OK / It\'s fine', local: 'C\'est correct', phonetic: 'say ko-REKT', note: 'A very Quebec way to say everything is fine.' },
      { en: 'Great! / Perfect! (informal)', local: 'Tiguidou!', phonetic: 'tee-gee-DOO', note: 'Use with colleagues you know — it sounds friendly and local.' },
      { en: 'The weekend', local: 'La fin de semaine', phonetic: 'la fan duh suh-MEN', note: 'France says "le week-end" — Quebec prefers the French words.' },
      { en: 'An email', local: 'Un courriel', phonetic: 'uhn koo-RYEL', note: 'From "courrier électronique" (electronic mail).' },
    ],
    discussion: [
      'Which Quebec expression is your favourite? Why?',
      'Does your language have different words in different countries or regions? Give examples.',
      'Practise: Thank the AI in French, and reply to its thanks the Quebec way.',
    ],
  },
  {
    title: 'The Cultural Mosaic',
    emoji: '🧩',
    reading: `The USA is often described as a "melting pot" — immigrants arrive and gradually "melt" into one American culture. Canada describes itself differently: as a "cultural mosaic", where different cultures keep their own identity, like different coloured pieces in one beautiful picture.

In 1971, Canada became one of the first countries in the world to adopt an official policy of multiculturalism, and this was made law in the Canadian Multiculturalism Act of 1988.

Immigration is a huge part of Canadian life. In the 2021 census, nearly one in four people in Canada was an immigrant — one of the highest rates among large Western countries. In Toronto and Vancouver, the proportion is even higher; Toronto is often described as one of the most multicultural cities in the world. Canada actively recruits skilled immigrants through a points-based system.

What does this mean for business?

Diverse workplaces. You will likely work with colleagues from India, China, the Philippines, the Middle East, Latin America, Africa, and Europe.

Accents are normal. Many Canadians speak English with an accent from another country. You don't need to sound "Canadian" to succeed.

Celebrations. Offices may recognise Diwali, Lunar New Year, Eid, and other festivals.

Indigenous peoples. Canada's Indigenous peoples — First Nations, Inuit, and Métis — lived on the land long before Europeans arrived. Many Canadian meetings, events, and conferences begin with a "land acknowledgement", recognising the traditional Indigenous territory where the meeting is taking place. This has become a common practice, and is an important part of modern Canadian identity.

Of course, the reality is more complicated than the ideal, and immigrants in both countries can face challenges. But diversity is a central part of how Canada sees itself.`,
    vocab: [
      { word: 'Melting pot', definition: 'A place where different cultures mix together to form one culture.' },
      { word: 'Mosaic', definition: 'A picture made from many small pieces of different colours.' },
      { word: 'Census', definition: 'An official count of a country\'s population.' },
      { word: 'Acknowledgement', definition: 'A statement that recognises something is true or important.' },
    ],
    phrases: [
      { en: 'We acknowledge that we are meeting on the traditional territory of...', local: '👉 What it means: A land acknowledgement — showing respect to the Indigenous peoples of this place.', phonetic: '', note: 'Listen respectfully; it often opens events in Canada.' },
      { en: 'Where are you from originally?', local: '👉 What it means: Friendly interest in your background — but some people find it too personal.', phonetic: '', note: 'Better: wait until people share, or ask "Where did you grow up?"' },
      { en: 'Happy Diwali / Happy Lunar New Year / Eid Mubarak!', local: '👉 What it means: Celebrating colleagues\' festivals — normal in diverse Canadian offices.', phonetic: '', note: 'A small greeting shows respect and inclusion.' },
      { en: 'She\'s a new Canadian.', local: '👉 What it means: She recently immigrated to Canada.', phonetic: '', note: 'A common, positive Canadian term for immigrants.' },
    ],
    discussion: [
      'Is your country more like a "melting pot" or a "mosaic"?',
      'Would you like to work in a very multicultural office? What are the advantages and challenges?',
      'Practise: Tell the AI about a festival from your culture and how your office could celebrate it.',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. What went wrong, and what should the person do?

Situation 1: "You Americans..."
At a conference in Singapore, Seung-ho, from Korea, meets a business partner from Calgary. He says, "You Americans are so friendly!" His partner smiles politely and says, "Actually, I'm Canadian." The conversation becomes a little awkward. What could Seung-ho say now?

Situation 2: English Only
Lucas, from Brazil, opens a small office in Montreal for his company. He puts up signs and a website only in English, because "everyone in Montreal speaks English." A few weeks later, he receives a complaint. Why? What should he do?

Situation 3: The Lunch Confusion
Ayumi, from Japan, has learned French in Paris. A client in Quebec City invites her to "dîner" at 12 p.m. She thinks it is a dinner and is confused about the time. What happened?

Situation 4: The Land Acknowledgement
Faisal, from Saudi Arabia, attends a business event in Vancouver. The host begins by saying, "We acknowledge that we are gathered on the traditional territory of the Musqueam, Squamish, and Tsleil-Waututh Nations." Faisal doesn't understand and starts checking his phone. What was happening, and how should he respond?

Situation 5: The Spelling
Wang Fang, from China, writes a proposal for a client in Toronto. She uses American spelling: "color", "center", "favorite". Her Canadian manager says, "Let's change these to Canadian spelling." Wang Fang thinks this is unimportant. Is it?`,
    vocab: [
      { word: 'Conference', definition: 'A large formal meeting where people discuss a topic.' },
      { word: 'Complaint', definition: 'A statement that something is wrong or not acceptable.' },
      { word: 'Gathered', definition: 'Came together in one place.' },
      { word: 'Proposal', definition: 'A document that suggests a plan or business offer.' },
    ],
    phrases: [],
    discussion: [
      'Which situation shows the biggest cultural mistake? Why?',
      'In Situation 1, practise with the AI: how can Seung-ho recover from his mistake?',
      'In Situation 2, what should Lucas change, and why is it important?',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

Not the 51st State: Canada is a separate country with its own identity. It is huge in size but has around 41 million people. Never assume a Canadian is American!

Canadian English: British-style spelling (colour, centre, cheque), "zed", metric measurements, loonies and toonies, washroom, toque, double-double, "eh?", and lots of "sorry" — which often just means "excuse me".

Bilingual Canada: English and French are both official languages. Around one in five Canadians speaks French as a first language. Products have labels in both languages, and bilingual skills are a big career advantage.

Doing business in Quebec: French is the official language of Quebec, protected by laws like Bill 101 and Bill 96. Signs, workplaces, and customer service must use French. Montreal greets you with "Bonjour-Hi!"

Quebec French: Bonjour, merci, bienvenue (you're welcome), c'est correct, tiguidou, la fin de semaine, un courriel, le dépanneur. Remember: in Quebec, "le déjeuner" is breakfast and "le dîner" is lunch!

The cultural mosaic: Canada keeps many cultures side by side, with official multiculturalism since 1971. Nearly a quarter of people are immigrants. Land acknowledgements recognise Indigenous peoples — First Nations, Inuit, and Métis.

The big idea: The USA and Canada are close neighbours and friends — but they are different. Respecting those differences will help you build strong relationships on both sides of the border.`,
    vocab: [
      { word: 'Assume', definition: 'To believe something is true without checking.' },
      { word: 'Side by side', definition: 'Next to each other; together.' },
      { word: 'Neighbour', definition: 'A person or country living next to another (US spelling: "neighbor").' },
      { word: 'Relationship', definition: 'The way two people or groups are connected.' },
    ],
    phrases: [],
    discussion: [
      'What are the three biggest differences between Canada and the USA?',
      'Would you prefer to do business in Toronto, Montreal, or New York? Why?',
      'How is Canada\'s approach to language and culture similar to or different from your country\'s?',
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

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is "Canada Is Not the USA — Canadian English, bilingualism, doing business in Quebec, Quebec French phrases and the cultural mosaic". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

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

export default function CanadaIsNotTheUsaPage() {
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
            <div style={{ fontSize: '64px', flexShrink: 0 }}>🍁</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 9 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>Canada Is Not the USA</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>Canadian English, Quebec French and the cultural mosaic</p>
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
                <span style={{ color: '#92400e', fontWeight: 'bold', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Key Phrases & Quebec French</span>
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
