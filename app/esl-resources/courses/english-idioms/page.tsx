'use client'
import Link from 'next/link'

const LESSONS = [
  { id: 'breaking-the-ice', title: 'Breaking the Ice', emoji: '🧊', description: 'Meeting new people — break the ice, hit it off, small world', available: true },
  { id: 'spill-the-beans', title: 'Spill the Beans', emoji: '🫘', description: 'Food idioms — spill the beans, bread and butter, not my cup of tea', available: true },
  { id: 'over-the-moon', title: 'Over the Moon', emoji: '🌙', description: 'Happiness and emotions — on cloud nine, down in the dumps', available: true },
  { id: 'costs-an-arm-and-a-leg', title: 'Costs an Arm and a Leg', emoji: '💸', description: 'Money — break the bank, tighten your belt, a rip-off', available: true },
  { id: 'under-the-weather', title: 'Under the Weather', emoji: '🤒', description: 'Health — under the weather, on the mend, as right as rain', available: true },
  { id: 'hit-the-books', title: 'Hit the Books', emoji: '📚', description: 'Study and learning — it\'s all Greek to me, pass with flying colours', available: true },
  { id: 'back-to-square-one', title: 'Back to Square One', emoji: '🔁', description: 'Problems and mistakes — drop the ball, the last straw', available: true },
  { id: 'move-the-goalposts', title: 'Move the Goalposts', emoji: '⚽', description: 'Sport and football — a level playing field, an own goal', available: false },
  { id: 'head-over-heels', title: 'Head Over Heels', emoji: '💞', description: 'Relationships — see eye to eye, tie the knot, bury the hatchet', available: false },
  { id: 'once-in-a-blue-moon', title: 'Once in a Blue Moon', emoji: '🔵', description: 'Time — in the nick of time, call it a day, time flies', available: false },
]

const COLOR = '#7c3aed'

export default function EnglishIdiomsCoursePage() {
  const available = LESSONS.filter(l => l.available).length

  return (
    <main style={{ background: '#f4f6fa', minHeight: '100vh' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #2e1065 0%, #7c3aed 60%, #8b5cf6 100%)', padding: '56px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Link href="/esl-resources/courses" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '20px' }}>← All Courses</Link>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '64px' }}>💬</div>
            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '12px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>B1 Intermediate</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>10 Lessons</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px' }}>45–60 min each</span>
              </div>
              <h1 style={{ color: 'white', fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>English Idioms in Real Life</h1>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '15px', margin: 0, lineHeight: '1.6', maxWidth: '560px' }}>The idioms native speakers actually use — through stories, culture and practice. Follow five friends from around the world as they start a new life in London, and compare every idiom with your own language.</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
            {['Story dialogues', 'Self-check quizzes', 'Your language\'s version', 'Teacher notes', 'Pause & resume audio'].map(f => (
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
              <Link key={lesson.id} href={`/esl-resources/courses/english-idioms/${lesson.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px 24px', borderBottom: idx < LESSONS.length - 1 ? '1px solid #f3f4f6' : 'none', transition: 'background 0.15s', cursor: 'pointer' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#f5f3ff' }}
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
