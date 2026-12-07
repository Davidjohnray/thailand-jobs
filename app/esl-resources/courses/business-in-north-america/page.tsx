'use client'
import Link from 'next/link'

const LESSONS = [
  { id: 'the-firm-handshake', title: 'The Firm Handshake', emoji: '🤝', description: 'First impressions, names and small talk', available: true },
  { id: 'time-is-money', title: 'Time Is Money', emoji: '⏱️', description: 'Punctuality, 30-minute meetings, lunch and email', available: true },
  { id: 'grab-coffee-sometime', title: '"We Should Grab Coffee Sometime"', emoji: '☕', description: 'Friendliness, friendship and Canadian politeness', available: true },
  { id: 'sell-yourself', title: 'Sell Yourself', emoji: '🎤', description: 'Self-promotion, elevator pitches, LinkedIn and résumés', available: false },
  { id: 'the-feedback-sandwich', title: 'The Feedback Sandwich', emoji: '🥪', description: 'How North Americans give and receive criticism', available: false },
  { id: 'the-tipping-point', title: 'The Tipping Point', emoji: '💵', description: 'Tipping, paying the bill and business meals', available: false },
  { id: 'flat-offices-big-rules', title: 'Flat Offices, Big Rules', emoji: '🏢', description: 'Open offices, HR, workplace rules and hybrid work', available: false },
  { id: 'hired-and-fired', title: 'Hired and Fired', emoji: '📋', description: 'Job-hopping, notice periods and holidays', available: false },
  { id: 'canada-is-not-the-usa', title: 'Canada Is Not the USA', emoji: '🍁', description: 'Bilingual Canada, Quebec and the cultural mosaic', available: false },
  { id: 'dream-big-fail-fast', title: 'Dream Big, Fail Fast', emoji: '🚀', description: 'Startups, failure, immigrant founders and the American Dream', available: false },
]

const COLOR = '#1d4ed8'

export default function BusinessInNorthAmericaPage() {
  const available = LESSONS.filter(l => l.available).length

  return (
    <main style={{ background: '#f4f6fa', minHeight: '100vh' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #172554 0%, #1d4ed8 60%, #3b82f6 100%)', padding: '56px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Link href="/esl-resources/courses" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '20px' }}>← All Courses</Link>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '64px' }}>🗽</div>
            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>10 Lessons</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>30–60 min each</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>Business in North America</h1>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '15px', margin: 0, lineHeight: '1.6', maxWidth: '560px' }}>Go beyond textbook Business English. Master the firm handshake in New York, survive a 30-minute meeting in Chicago, and decode what Americans and Canadians really mean — real situations, real culture, and the phrases you actually need.</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
            {['Cultural scenarios', 'Real phrases', 'AI conversation partner', 'What they say vs what they mean', 'Pause & resume audio'].map(f => (
              <span key={f} style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', padding: '5px 12px', borderRadius: '20px', color: 'rgba(255,255,255,0.85)', fontSize: '12px', fontWeight: '600' }}>{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Progress */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: '700', color: '#374151' }}>{available} of {LESSONS.length} lessons available</span>
        </div>
        <div style={{ background: '#e5e7eb', borderRadius: '20px', height: '8px', overflow: 'hidden' }}>
          <div style={{ width: `${(available / LESSONS.length) * 100}%`, background: COLOR, height: '100%', borderRadius: '20px', transition: 'width 0.3s' }} />
        </div>
      </div>

      {/* Lesson List */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px 24px 64px' }}>
        <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          {LESSONS.map((lesson, idx) => (
            lesson.available ? (
              <Link key={lesson.id} href={`/esl-resources/courses/business-in-north-america/${lesson.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px 24px', borderBottom: idx < LESSONS.length - 1 ? '1px solid #f3f4f6' : 'none', transition: 'background 0.15s', cursor: 'pointer' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#eff6ff' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'transparent' }}
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: COLOR, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '800', flexShrink: 0 }}>{idx + 1}</div>
                  <div style={{ fontSize: '32px', flexShrink: 0 }}>{lesson.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '16px', fontWeight: '700', color: '#1a1a2e' }}>{lesson.title}</div>
                    <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '3px' }}>{lesson.description}</div>
                  </div>
                  <div style={{ background: COLOR, color: 'white', padding: '10px 20px', borderRadius: '10px', fontSize: '14px', fontWeight: '700', flexShrink: 0 }}>Start →</div>
                </div>
              </Link>
            ) : (
              <div key={lesson.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px 24px', borderBottom: idx < LESSONS.length - 1 ? '1px solid #f3f4f6' : 'none', opacity: 0.45 }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#d1d5db', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '800', flexShrink: 0 }}>{idx + 1}</div>
                <div style={{ fontSize: '32px', flexShrink: 0 }}>{lesson.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#1a1a2e' }}>{lesson.title}</div>
                  <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '3px' }}>{lesson.description}</div>
                </div>
                <span style={{ background: '#f3f4f6', color: '#9ca3af', padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: '700', flexShrink: 0 }}>Coming Soon</span>
              </div>
            )
          ))}
        </div>
      </div>
    </main>
  )
}
