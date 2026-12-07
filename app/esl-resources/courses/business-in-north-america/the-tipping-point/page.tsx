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
    title: 'Why Does Tipping Exist?',
    emoji: '💵',
    reading: `You have just finished a business lunch in New York. The bill says $80. You pay exactly $80, thank the waiter, and leave. Outside, your American colleague looks embarrassed. "Uh... you forgot the tip," she says quietly.

For many visitors, tipping is one of the most confusing parts of North American life. In Japan and South Korea, tipping is not part of the culture, and it can even feel strange or rude. In China and many parts of Asia, it is uncommon. In Brazil, a service charge of around 10% is often already added to restaurant bills. In Mexico, tipping is common, but usually a little lower than in the USA.

In the USA, tipping is not really optional. Here is why. Under US federal law, restaurants can pay "tipped workers" as little as $2.13 per hour, as long as tips bring their total pay up to at least the normal minimum wage. If tips are not enough, the employer must pay the difference — but in practice, many servers depend on tips for most of their income. Some states, like California, require the full minimum wage for tipped workers too, but tipping is still expected everywhere.

In Canada, the situation is a little different. In most provinces, servers are paid the full minimum wage, so tips are extra rather than the main income. (Ontario, for example, removed its lower wage for alcohol servers in 2022.) But tipping is still a strong social custom, and Canadians tip almost as much as Americans.

So in North America, a tip is not really a "bonus for great service". For many workers, it is part of their salary.`,
    vocab: [
      { word: 'Tip', definition: 'Extra money you give to someone who has served you, like a waiter or driver.' },
      { word: 'Optional', definition: 'Something you can choose to do or not do.' },
      { word: 'Minimum wage', definition: 'The lowest amount of pay per hour that the law allows.' },
      { word: 'Custom', definition: 'A traditional way of behaving in a society.' },
    ],
    phrases: [] as { en: string; local: string; phonetic: string; note: string }[],
    discussion: [
      'Do people tip in your country? How much, and for which services?',
      'How would you feel if you forgot to tip in the USA and your colleague told you?',
    ],
  },
  {
    title: 'How Much Should You Tip?',
    emoji: '🧮',
    reading: `Tipping amounts in North America change over time, and people often disagree! But here is a general guide that most people would accept.

Sit-down restaurant: 15–20% of the bill before tax. 18–20% is now very common in big US cities. Under 15% usually means the service was poor.

Bar: About $1–2 per drink, or 15–20% if you have a tab.

Taxi or rideshare (Uber, Lyft): Around 10–20%. Many people tip in the app after the ride.

Hotel: A few dollars per bag for the bellhop, and a few dollars per night for housekeeping (often left on the pillow or desk with a note).

Hairdresser or barber: Around 15–20%.

Food delivery: Often 15–20%, or at least a few dollars.

Coffee shop or takeout counter: Optional. Some people leave small change or a dollar in the tip jar.

A simple trick for calculating a 20% tip: move the decimal point one place to the left (that's 10%), then double it. For an $80 bill: 10% = $8, so 20% = $16.

In Canada, tips of 15–18% are common in restaurants, and 20% for excellent service.

Important: Tips are usually calculated on the amount before tax, but many people simply use the total — nobody will complain if you tip a little more!`,
    vocab: [
      { word: 'Tab', definition: 'A record of what you have ordered in a bar, which you pay at the end.' },
      { word: 'Rideshare', definition: 'A service like Uber or Lyft where you book a car ride with an app.' },
      { word: 'Housekeeping', definition: 'The hotel staff who clean the rooms.' },
      { word: 'Tip jar', definition: 'A container on a counter where customers can leave small tips.' },
    ],
    phrases: [
      { en: 'Keep the change.', local: '👉 What it means: You can keep the extra money as a tip.', phonetic: '', note: 'Useful when paying cash, e.g. in a taxi.' },
      { en: 'Can we get the check, please?', local: '👉 What it means: We are ready to pay. (USA)', phonetic: '', note: 'Americans say "check". Canadians usually say "bill".' },
      { en: 'Could we have the bill, please?', local: '👉 What it means: We are ready to pay. (Canada)', phonetic: '', note: 'In North America, the waiter usually won\'t bring it until you ask — or until you finish.' },
      { en: 'Service was great — thanks so much!', local: '👉 What it means: I\'m happy, and I\'ll leave a good tip.', phonetic: '', note: 'Friendly words plus a good tip = perfect.' },
    ],
    discussion: [
      'Calculate a 20% tip for a bill of $65. What about 15%?',
      'Do you think 20% is too much? Why or why not?',
      'Practise: Ask the AI for the check and talk about the tip at the end of a meal.',
    ],
  },
  {
    title: 'Tip Screens and Hidden Costs',
    emoji: '📱',
    reading: `In recent years, many North Americans have started to complain about "tip creep" or "tipflation". Today, when you pay with a card at a coffee shop, bakery, or even a self-service machine, a screen often appears asking: "Would you like to add a tip? 18% — 20% — 25% — Custom — No Tip".

Many people feel pressure to choose a tip, especially when the worker is watching. But at counter-service places, tipping is still generally optional. It is acceptable to press "No Tip" or "Custom" and choose a smaller amount. In a sit-down restaurant with table service, however, you should tip.

There are other costs that surprise visitors too:

Sales tax is not included in the price. In most of the USA, the price you see on the shelf or the menu does not include tax. Tax is added when you pay, and the rate is different in each state and city. A few states — Oregon, Delaware, Montana, New Hampshire, and Alaska — have no statewide sales tax (although some local taxes exist in Alaska).

Canada has taxes too. There is a federal Goods and Services Tax (GST) of 5%. Some provinces add their own sales tax, and several, like Ontario, combine them into one Harmonized Sales Tax (HST). Again, the tax is usually added at the checkout.

"Gratuity included". Some restaurants automatically add a tip — often for large groups of six or more. Check your bill! If you see "gratuity" or "service charge", you usually don't need to tip again.

So the real price of your $15 lunch might be closer to $20 after tax and tip!`,
    vocab: [
      { word: 'Pressure', definition: 'A feeling that you must do something because others expect it.' },
      { word: 'Counter service', definition: 'When you order and collect food at a counter, without a waiter.' },
      { word: 'Sales tax', definition: 'A tax added to the price of things you buy.' },
      { word: 'Gratuity', definition: 'A formal word for a tip.' },
    ],
    phrases: [
      { en: 'Gratuity included.', local: '👉 What it means: The tip is already in the bill. You don\'t need to tip again.', phonetic: '', note: 'Always check for this, especially in big groups.' },
      { en: 'Plus tax.', local: '👉 What it means: The real price will be higher. Tax is added when you pay.', phonetic: '', note: 'Example: "It\'s $49.99 plus tax."' },
      { en: 'It\'s on the house.', local: '👉 What it means: It\'s free — the restaurant is paying.', phonetic: '', note: 'You may still leave a tip to say thank you.' },
      { en: 'Is service included?', local: '👉 What it means: Do I need to add a tip, or is it already in the bill?', phonetic: '', note: 'A safe question to ask if you\'re not sure.' },
    ],
    discussion: [
      'How do you feel about tip screens? Would you press "No Tip"?',
      'Are prices in your country shown with or without tax? Which system do you prefer?',
      'Practise: Ask the AI whether service is included in your bill.',
    ],
  },
  {
    title: 'The Business Meal',
    emoji: '🍽️',
    reading: `Business meals in North America are usually shorter and more focused than in Latin America, Asia, or the Middle East. Here is what to expect.

Breakfast and lunch meetings are very common. A business lunch often lasts about an hour. Some people even have "working lunches" with sandwiches in the office. Long dinners with many courses are less common, although they happen with important clients.

Business talk starts quickly. After a few minutes of small talk, people often talk about business — sometimes before the food arrives. This is very different from countries like Mexico, Brazil, or Saudi Arabia, where business may only be discussed at the end, or not at all at the first meal.

Who pays? Usually, the person who invited pays — "It's on me" or "My treat". If a company is hosting a client, the host usually pays. Between colleagues of equal level, people often "split the check" or each pay for their own meal ("go Dutch"). Asking for separate checks is normal and not rude in North America.

Fighting for the bill. In China, Korea, and many other cultures, people may compete politely to pay. In North America, this happens less. If someone says, "I've got this," a simple "Thank you! Next one's on me" is perfect.

Alcohol. A glass of wine or a beer at a business dinner is acceptable, but getting drunk is a serious mistake. At lunch, many people don't drink alcohol at all. Never pressure someone to drink — it is completely normal to order water or a soft drink.

Expense accounts. Many employees can pay for business meals with a company card or ask the company to pay them back. Keep your receipt!`,
    vocab: [
      { word: 'Host', definition: 'The person who invites guests and takes care of them.' },
      { word: 'Split the check', definition: 'To divide the cost of a meal between people.' },
      { word: 'Expense account', definition: 'Money a company provides for work costs like meals and travel.' },
      { word: 'Receipt', definition: 'A piece of paper that shows what you paid for.' },
    ],
    phrases: [
      { en: 'It\'s on me. / My treat.', local: '👉 What it means: I will pay for everyone.', phonetic: '', note: 'Respond: "Thank you! Next one\'s on me."' },
      { en: 'Should we split it?', local: '👉 What it means: Shall we each pay part of the bill?', phonetic: '', note: 'Very common and not rude between colleagues.' },
      { en: 'Let\'s grab lunch and talk it over.', local: '👉 What it means: A business meeting over lunch — expect to discuss work.', phonetic: '', note: 'Prepare as you would for a meeting.' },
      { en: 'I\'ll expense it.', local: '👉 What it means: My company will pay for this meal.', phonetic: '', note: 'So don\'t feel bad if they pay!' },
    ],
    discussion: [
      'In your country, who usually pays at a business meal?',
      'Is it rude to split the bill in your culture? Why or why not?',
      'Practise: You are at the end of a lunch with the AI. Decide politely who will pay.',
    ],
  },
  {
    title: 'Gifts and Thank-You Notes',
    emoji: '🎁',
    reading: `In many Asian and Middle Eastern cultures, gifts are an important part of business relationships. In North America, business gifts are much less important — and sometimes they can even cause problems.

Many companies have strict rules. Employees may only accept gifts below a certain value, and government workers often cannot accept gifts at all. These rules exist to prevent bribery and conflicts of interest. An expensive gift may make your North American contact feel uncomfortable, or they may have to give it back.

Small gifts are fine. If you are visiting from abroad, a small gift from your home country — like tea, sweets, or a local craft — is usually welcomed. North Americans often open gifts immediately, in front of you, and say how much they like them. This is different from Japan, China, or Korea, where gifts are often opened later in private.

Holiday gifts. At the end of the year, companies sometimes send clients a small gift basket, chocolates, or a card. Many say "Happy Holidays" instead of "Merry Christmas", because people celebrate different holidays.

Thank-you notes are very important. After a job interview, a business meal, or a meeting, a short thank-you email (or sometimes a handwritten card) is expected. Send it within 24 hours. For example:

"Hi Mark, thank you for lunch today — it was great to learn more about your team's plans. I'll send over the proposal by Friday. Best, Yuki"

This small action shows professionalism and helps build the relationship. In North America, a thank-you note is often more valuable than a gift!`,
    vocab: [
      { word: 'Bribery', definition: 'Giving money or gifts to someone to influence them dishonestly.' },
      { word: 'Conflict of interest', definition: 'A situation where personal benefits could affect someone\'s professional decisions.' },
      { word: 'Craft', definition: 'Something made skilfully by hand.' },
      { word: 'Handwritten', definition: 'Written by hand with a pen, not typed.' },
    ],
    phrases: [
      { en: 'You really shouldn\'t have!', local: '👉 What it means: Thank you so much! (It doesn\'t mean you made a mistake.)', phonetic: '', note: 'A polite, happy response to a gift.' },
      { en: 'I\'m afraid I can\'t accept this.', local: '👉 What it means: Company rules don\'t allow me to take this gift.', phonetic: '', note: 'Don\'t feel offended — it\'s about the rules, not you.' },
      { en: 'Just wanted to say thanks for...', local: '👉 What it means: A short, friendly thank-you message.', phonetic: '', note: 'A perfect start to a thank-you email.' },
      { en: 'Happy Holidays!', local: '👉 What it means: A greeting for the end-of-year holiday season, for all religions.', phonetic: '', note: 'Safe for business cards and emails in December.' },
    ],
    discussion: [
      'How important are business gifts in your country?',
      'How would you feel if someone opened your gift immediately in front of you?',
      'Practise: Write a short thank-you email to the AI after a business lunch.',
    ],
  },
  {
    title: 'Money Talk: What Not to Ask',
    emoji: '🤐',
    reading: `North Americans talk about money in some ways but avoid it in others. Knowing the difference will help you avoid awkward moments.

Usually OK to talk about:
Prices of everyday things: "This coffee was $7! Can you believe it?"
Deals and discounts: "I got these shoes on sale for half price!"
Business numbers at work: budgets, sales targets, prices for clients.

Usually NOT OK to ask:
Someone's salary: "How much do you earn?" is very personal. (However, many US states and Canadian provinces now require job ads to show a salary range, so this is changing a little.)
How much someone paid for their house or car.
How much money someone has, or their debts.

In some cultures, like China, asking about salary or the price of an apartment is fairly normal among friends. In North America, it can make people very uncomfortable.

Negotiating your salary. However, when you get a job offer, it is normal and expected to negotiate politely. Many North American employers expect candidates to ask for more. You can say: "Thank you so much for the offer! Based on my experience and the market rate, I was hoping for something closer to $X. Is there any flexibility?" This is not rude — it is business.

Asking about prices in business. With clients and suppliers, it is completely normal to discuss price directly: "What's your best price?" or "Is that negotiable?"`,
    vocab: [
      { word: 'Awkward', definition: 'Uncomfortable or embarrassing.' },
      { word: 'Salary range', definition: 'The lowest and highest pay that a job might offer.' },
      { word: 'Negotiate', definition: 'To discuss something to reach an agreement, often about money.' },
      { word: 'Flexibility', definition: 'The ability to change or be changed easily.' },
    ],
    phrases: [
      { en: 'Is there any flexibility?', local: '👉 What it means: Can you offer more money (or a lower price)?', phonetic: '', note: 'A polite way to start negotiating.' },
      { en: 'That\'s a bit outside my budget.', local: '👉 What it means: That\'s too expensive for me.', phonetic: '', note: 'Softer than "That\'s too expensive."' },
      { en: 'I\'d rather not say.', local: '👉 What it means: That question is too personal. Please don\'t ask again.', phonetic: '', note: 'Polite, but a clear signal to change the topic.' },
      { en: 'We\'re in the same ballpark.', local: '👉 What it means: Our numbers are close — we can probably agree.', phonetic: '', note: 'A baseball expression. "Ballpark figure" = a rough estimate.' },
    ],
    discussion: [
      'Is it normal to ask about someone\'s salary in your country?',
      'Would you feel comfortable negotiating your salary? Why or why not?',
      'Practise: Negotiate a job offer with the AI using "Is there any flexibility?"',
    ],
  },
  {
    title: 'What Would You Do?',
    emoji: '🤔',
    reading: `Read each situation carefully. What went wrong, and what should the person do?

Situation 1: The Missing Tip
Kenji, from Japan, has dinner with an American client in Boston. The bill is $120. Kenji pays exactly $120 and adds nothing. The waiter looks unhappy, and the client seems embarrassed. What should Kenji have done, and how much should he have added?

Situation 2: The Fight for the Bill
At the end of a lunch in Vancouver, Wei, from China, grabs the bill and insists on paying. His Canadian colleague says, "No, no, it's on me — I invited you." Wei keeps insisting, again and again. The atmosphere becomes uncomfortable. What should Wei do?

Situation 3: The Expensive Gift
Abdullah, from Saudi Arabia, gives his new American business partner a very expensive watch to celebrate their deal. The partner looks worried and says, "This is very kind, but I'm afraid I can't accept this." Abdullah feels offended. Why did this happen?

Situation 4: The Surprise Total
Larissa, from Brazil, orders a $14.99 lunch in Chicago. When she pays, the total is much higher than she expected — and then the card machine asks her to add a tip. She is confused and a little angry. Explain what happened.

Situation 5: The Personal Question
At a networking event in Toronto, Min-jun, from Korea, asks a new contact: "How much is your salary at that company?" The contact laughs nervously and says, "Oh, I'd rather not say." What went wrong, and what could Min-jun ask instead?`,
    vocab: [
      { word: 'Insist', definition: 'To say firmly that something must happen.' },
      { word: 'Atmosphere', definition: 'The feeling or mood in a place.' },
      { word: 'Offended', definition: 'Upset because someone was rude or disrespectful.' },
      { word: 'Nervously', definition: 'In a worried or uncomfortable way.' },
    ],
    phrases: [],
    discussion: [
      'Which situation could happen to you? Why?',
      'In Situation 1, how much should Kenji tip? Calculate 18% and 20%.',
      'In Situation 2, practise with the AI: accept the offer to pay in a polite way.',
    ],
  },
  {
    title: 'Review & Final Discussion',
    emoji: '✅',
    reading: `Let us review what you have learned in this lesson.

Why tipping exists: In the USA, tipped workers can legally be paid as little as $2.13 per hour, so tips are often a big part of their income. In most of Canada, servers get the full minimum wage, but tipping is still a strong custom.

How much to tip: Restaurants 15–20% (18–20% is common in US cities). Bars $1–2 per drink. Taxis and rideshares around 10–20%. Hotel staff a few dollars. Counter service is optional.

Tip screens and hidden costs: At counter-service places, "No Tip" or a custom amount is acceptable. Sales tax is usually added at checkout, and it varies by state and province. Check for "gratuity included" before tipping again.

The business meal: Shorter and more focused than in Asia or Latin America. Business talk starts early. The person who invites usually pays. Splitting the check is normal. Drink alcohol moderately, or not at all.

Gifts and thank-you notes: Expensive gifts can cause problems because of company rules. Small gifts from your country are welcome, and are often opened immediately. Send a thank-you email within 24 hours.

Money talk: Prices and deals are fine to discuss. Salary, house prices, and personal wealth are usually private. But negotiating a job offer or a business price politely is normal and expected.

Remember the key words: "check" (USA) vs "bill" (Canada), "It's on me", "split the check", "gratuity included", and "plus tax".`,
    vocab: [
      { word: 'Varies', definition: 'Is different in different situations or places.' },
      { word: 'Moderately', definition: 'Not too much; in a reasonable amount.' },
      { word: 'Wealth', definition: 'A large amount of money or property.' },
      { word: 'Expected', definition: 'Thought of as normal or necessary.' },
    ],
    phrases: [],
    discussion: [
      'Do you think tipping is a good system? What are the advantages and disadvantages?',
      'Compare business meals in North America, Asia, and Latin America. Which style do you prefer?',
      'If a North American visited your country, what advice would you give them about money and paying?',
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

  const SYSTEM = `You are a thoughtful English conversation partner helping a B1 intermediate student practise discussion skills. The reading topic is "The Tipping Point — tipping, sales tax, paying the bill, business meals and gifts in the USA and Canada". The current discussion question is: "${question}". Keep responses to 2-3 sentences. Use clear, accessible B1-level English. End with one probing follow-up question. If the student makes a significant grammar error, gently correct it using "💡 Quick tip: ..." at the very end. Be intellectually engaging and encouraging.`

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

export default function TheTippingPointPage() {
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
            <div style={{ fontSize: '64px', flexShrink: 0 }}>💵</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>Lesson 6 of 10</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 minutes</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: '0 0 6px', lineHeight: '1.3' }}>The Tipping Point</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>Tipping, paying the bill and business meals</p>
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
