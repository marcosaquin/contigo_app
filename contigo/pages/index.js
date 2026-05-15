import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import { getEntries, saveEntry, getStreak, getWeekData } from '../lib/storage'

const MOODS = [
  { v: 1, emoji: '😞', label: 'Muy mal', chipBg: '#FCEBEB', chipColor: '#A32D2D' },
  { v: 2, emoji: '😕', label: 'Mal', chipBg: '#FAEEDA', chipColor: '#BA7517' },
  { v: 3, emoji: '😐', label: 'Regular', chipBg: '#F1EFE8', chipColor: '#5F5E5A' },
  { v: 4, emoji: '🙂', label: 'Bien', chipBg: '#E1F5EE', chipColor: '#0F6E56' },
  { v: 5, emoji: '😄', label: 'Muy bien', chipBg: '#EEEDFE', chipColor: '#3C3489' },
]

const TAGS = ['Ansiedad', 'Tristeza', 'Cansancio', 'Soledad', 'Enojo', 'Miedo', 'Estrés', 'Calma', 'Gratitud', 'Motivación']

const CHECKS = [
  'Tristeza o vacío la mayor parte del día',
  'Dificultad para dormir o duermo demasiado',
  'Pérdida de interés en cosas que antes disfrutaba',
  'Preocupaciones que no puedo controlar',
  'Cansancio constante aunque duerma',
  'Sentirme desconectado/a de los demás',
  'Pensamientos de hacerme daño',
]

function Icon({ name }) {
  const icons = {
    pencil: <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />,
    chat: <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />,
    chart: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />,
    medical: <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />,
    send: <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />,
    check: <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />,
    alert: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />,
    phone: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />,
    external: <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />,
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
      {icons[name]}
    </svg>
  )
}

function Toast({ msg, show }) {
  return <div className={`toast${show ? ' show' : ''}`}>{msg}</div>
}

// ─── HOY TAB ────────────────────────────────────────────────────────────────
function HoyTab({ onSaved }) {
  const [mood, setMood] = useState(null)
  const [tags, setTags] = useState([])
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)

  const toggleTag = t => setTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  const handleSave = () => {
    if (!mood) return
    setSaving(true)
    setTimeout(() => {
      saveEntry({ mood, tags, text })
      setMood(null); setTags([]); setText('')
      setSaving(false)
      onSaved()
    }, 300)
  }

  const moodColors = { 1: '#A32D2D', 2: '#BA7517', 3: '#5F5E5A', 4: '#0F6E56', 5: '#3C3489' }

  return (
    <div className="screen">
      {mood === 1 && (
        <div className="alert danger">
          <span className="alert-icon">⚠️</span>
          <div>
            <div className="alert-title">Estamos aquí contigo</div>
            <div className="alert-text">Cuando todo se siente muy pesado, hablar ayuda. Usa el chat o llama al <strong>800 320 600</strong> (gratis, 24/7) si los pensamientos se vuelven difíciles.</div>
          </div>
        </div>
      )}
      {mood === 2 && (
        <div className="alert warning">
          <span className="alert-icon">💛</span>
          <div>
            <div className="alert-title">Los días difíciles existen</div>
            <div className="alert-text">Registrar cómo te sientes es el primer paso. Si esto se repite varios días, considera hablar con alguien.</div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-label">¿Cómo te sientes hoy?</div>
        <div className="mood-grid">
          {MOODS.map(m => (
            <button
              key={m.v}
              className={`mood-btn${mood === m.v ? ` selected-${m.v}` : ''}`}
              onClick={() => setMood(m.v)}
            >
              <span className="mood-emoji">{m.emoji}</span>
              <span className="mood-label">{m.label}</span>
            </button>
          ))}
        </div>

        <div className="card-label">¿Qué está presente?</div>
        <div className="tag-row">
          {TAGS.map(t => (
            <button key={t} className={`tag-btn${tags.includes(t) ? ' selected' : ''}`} onClick={() => toggleTag(t)}>{t}</button>
          ))}
        </div>

        <textarea
          rows={4}
          placeholder="Escribe lo que necesitas... aquí todo es válido. Nadie te va a juzgar."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button className="btn-primary" onClick={handleSave} disabled={!mood || saving}>
          {saving ? 'Guardando...' : '✓ Guardar entrada'}
        </button>
      </div>
    </div>
  )
}

// ─── CHAT TAB ───────────────────────────────────────────────────────────────
function ChatTab({ todayMood }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hola 👋 Estoy aquí para escucharte. Puedes contarme lo que quieras — no hay nada malo que decir aquí.' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')

    const userMsg = { role: 'user', content: text }
    const newHistory = [...messages, userMsg]
    setMessages(newHistory)
    setLoading(true)

    try {
      const moodLabel = todayMood ? MOODS.find(m => m.v === todayMood)?.label : null
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory,
          moodContext: moodLabel ? `${moodLabel} (${todayMood}/5)` : null
        })
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'Algo salió mal, inténtalo de nuevo.' }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Hubo un error de conexión. ¿Puedes intentarlo de nuevo?' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="screen">
      <div className="card">
        <div className="card-title">Habla con alguien</div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
          Escribe lo que sientes — aquí no hay juicios. Si en algún momento necesitas ayuda urgente, llama al <strong>800 320 600</strong> (gratis, 24/7).
        </p>

        <div className="chat-area">
          {messages.map((m, i) => (
            <div key={i} className={`bubble ${m.role === 'assistant' ? 'ai' : 'user'}`}>
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="bubble ai loading">
              <div className="typing-dots">
                <div className="dot" /><div className="dot" /><div className="dot" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="chat-input-row">
          <input
            type="text"
            placeholder="Escribe aquí..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button className="send-btn" onClick={send} aria-label="Enviar">
            <Icon name="send" />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── PROGRESO TAB ────────────────────────────────────────────────────────────
function ProgresoTab() {
  const [entries, setEntries] = useState([])
  const [weekData, setWeekData] = useState([])
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    setEntries(getEntries())
    setWeekData(getWeekData())
    setStreak(getStreak())
  }, [])

  const avg = entries.length
    ? (entries.reduce((s, e) => s + e.mood, 0) / entries.length).toFixed(1)
    : '—'

  const barColor = v => v >= 4 ? '#1D9E75' : v >= 3 ? '#888780' : v >= 2 ? '#EF9F27' : v > 0 ? '#E24B4A' : '#e5e3dc'

  return (
    <div className="screen">
      <div className="metric-row">
        <div className="metric"><div className="metric-value">{entries.length}</div><div className="metric-label">entradas</div></div>
        <div className="metric"><div className="metric-value">{avg}</div><div className="metric-label">ánimo prom.</div></div>
        <div className="metric"><div className="metric-value">{streak}</div><div className="metric-label">días seguidos</div></div>
      </div>

      <div className="card">
        <div className="card-label">Últimos 7 días</div>
        <div className="mini-chart">
          {weekData.map((d, i) => (
            <div key={i} className="bar" style={{ height: d.avg ? `${Math.max(8, d.avg / 5 * 52)}px` : '4px', background: barColor(d.avg) }} />
          ))}
        </div>
        <div className="chart-labels">
          {weekData.map((d, i) => <div key={i} className="chart-label">{d.label}</div>)}
        </div>
      </div>

      <div className="card">
        <div className="card-label">Entradas recientes</div>
        {entries.length === 0 ? (
          <div className="empty-state">
            <span className="big-icon">📓</span>
            <p>Aún no hay entradas.<br />Empieza registrando cómo estás hoy.</p>
          </div>
        ) : entries.slice(0, 10).map(e => {
          const m = MOODS.find(x => x.v === e.mood)
          const date = new Date(e.date).toLocaleDateString('es-CL', { day: 'numeric', month: 'short' })
          return (
            <div key={e.id} className="entry-item" data-mood={e.mood}>
              <div className="entry-header">
                <span className="entry-date">{date}</span>
                <span className="entry-mood-chip" style={{ background: m.chipBg, color: m.chipColor }}>
                  {m.emoji} {m.label}
                </span>
              </div>
              {e.text
                ? <div className="entry-text">{e.text}</div>
                : <div className="entry-text" style={{ fontStyle: 'italic', color: 'var(--text-hint)' }}>Sin nota escrita</div>
              }
              {e.tags?.length > 0 && (
                <div className="entry-tags">{e.tags.map(t => <span key={t} className="entry-tag">{t}</span>)}</div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── ORIENTACIÓN TAB ─────────────────────────────────────────────────────────
function OrientacionTab() {
  const [checked, setChecked] = useState(new Set())

  const toggle = i => {
    setChecked(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const n = checked.size
  const crisis = checked.has(6)
  const pct = Math.round(n / CHECKS.length * 100)

  const alertBox = () => {
    if (crisis) return { type: 'danger', icon: '⚠️', title: 'Necesitas apoyo ahora', text: 'Si tienes pensamientos de hacerte daño, llama ahora al 800 320 600. Están disponibles las 24 horas, es gratis y confidencial. No tienes que pasar por esto solo/a.' }
    if (n >= 5) return { type: 'danger', icon: '🩺', title: 'Te recomendamos buscar ayuda profesional', text: 'Estás marcando varias señales importantes. Consultar con un psicólogo o psiquiatra es cuidarte — no es un signo de debilidad.' }
    if (n >= 3) return { type: 'warning', icon: '💛', title: 'Considera hablar con alguien', text: 'Hay algunas señales que vale la pena revisar. No esperes a que se acumule más.' }
    if (n > 0) return { type: 'success', icon: '✅', title: 'Sigue cuidándote', text: 'Pocas señales por ahora. Continúa registrando tu estado — el seguimiento ayuda a detectar cambios.' }
    return null
  }

  const box = alertBox()

  return (
    <div className="screen">
      <div className="card">
        <div className="card-title">Señales de alerta</div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
          Marca lo que has experimentado en las últimas 2 semanas:
        </p>
        <div className="check-list">
          {CHECKS.map((text, i) => (
            <div key={i} className={`check-item${checked.has(i) ? ' checked' : ''}`} onClick={() => toggle(i)}>
              <div className="check-circle">
                {checked.has(i) && <Icon name="check" />}
              </div>
              <span className="check-text">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {box && (
        <div className={`alert ${box.type}`} style={{ marginBottom: '1rem' }}>
          <span className="alert-icon">{box.icon}</span>
          <div>
            <div className="alert-title">{box.title}</div>
            <div className="alert-text">{box.text}</div>
          </div>
        </div>
      )}

      {n > 0 && (
        <div style={{ marginBottom: '1rem', padding: '0 4px' }}>
          <div className="help-bar"><div className="help-fill" style={{ width: `${pct}%` }} /></div>
          <p style={{ fontSize: 11, color: 'var(--text-hint)', textAlign: 'right', marginTop: 4 }}>{n} de {CHECKS.length} señales</p>
        </div>
      )}

      <div className="card">
        <div className="card-title">¿Psicólogo o psiquiatra?</div>
        <div className="alert info" style={{ marginBottom: '1rem' }}>
          <span className="alert-icon">💡</span>
          <div>
            <div className="alert-title">No esperes a "estar muy mal"</div>
            <div className="alert-text">La salud mental es como la salud física — es mejor prevenir que curar. No necesitas una crisis para buscar ayuda.</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
          <strong style={{ color: 'var(--text)', fontWeight: 600 }}>Psicólogo/a:</strong> para hablar, procesar emociones y cambiar patrones de pensamiento.<br /><br />
          <strong style={{ color: 'var(--text)', fontWeight: 600 }}>Psiquiatra:</strong> cuando los síntomas son intensos o duran mucho tiempo. Puede recetar medicación si es necesario.
        </p>

        <div className="sep" />
        <div className="card-label">Líneas de ayuda — Chile</div>

        <a className="resource-btn" href="tel:800320600">
          <div className="resource-icon" style={{ background: '#FCEBEB', fontSize: 22 }}>🚨</div>
          <div>
            <div className="resource-title">Fono Salud 800 320 600</div>
            <div className="resource-sub">Crisis y urgencias — gratis, 24/7</div>
          </div>
          <Icon name="phone" />
        </a>
        <a className="resource-btn" href="tel:6003607777">
          <div className="resource-icon" style={{ background: '#E1F5EE', fontSize: 22 }}>🏥</div>
          <div>
            <div className="resource-title">Orientación 600 360 7777</div>
            <div className="resource-sub">Salud mental — gratuito</div>
          </div>
          <Icon name="phone" />
        </a>
        <a className="resource-btn" href="https://www.saludable.gob.cl/salud-mental/" target="_blank" rel="noopener noreferrer">
          <div className="resource-icon" style={{ background: '#EEEDFE', fontSize: 22 }}>🇨🇱</div>
          <div>
            <div className="resource-title">Minsal — Salud Mental Chile</div>
            <div className="resource-sub">Recursos y centros de atención pública</div>
          </div>
          <Icon name="external" />
        </a>
      </div>
    </div>
  )
}

// ─── ROOT COMPONENT ──────────────────────────────────────────────────────────
export default function Home() {
  const [tab, setTab] = useState('hoy')
  const [streak, setStreak] = useState(0)
  const [toast, setToast] = useState({ msg: '', show: false })
  const [todayMood, setTodayMood] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    setStreak(getStreak())
    const entries = getEntries()
    if (entries.length) {
      const last = entries[0]
      const isToday = new Date(last.date).toDateString() === new Date().toDateString()
      if (isToday) setTodayMood(last.mood)
    }
  }, [])

  const showToast = msg => {
    clearTimeout(toastTimer.current)
    setToast({ msg, show: true })
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2400)
  }

  const handleSaved = () => {
    setStreak(getStreak())
    showToast('✓ Entrada guardada')
    const entries = getEntries()
    if (entries.length) setTodayMood(entries[0].mood)
  }

  const navItems = [
    { id: 'hoy', icon: 'pencil', label: 'Hoy' },
    { id: 'chat', icon: 'chat', label: 'Chat' },
    { id: 'progreso', icon: 'chart', label: 'Progreso' },
    { id: 'orientacion', icon: 'medical', label: 'Orientación' },
  ]

  return (
    <>
      <Head>
        <title>Contigo — Tu espacio seguro</title>
        <meta name="description" content="Diario emocional y acompañamiento para cuando no la estás pasando bien." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#534AB7" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💙</text></svg>" />
      </Head>

      <div className="app-shell">
        <header className="header">
          <div className="header-brand">
            <div className="brand-icon">💙</div>
            <span className="brand-name">Contigo</span>
          </div>
          {streak > 0 && (
            <span className="streak-pill">🔥 {streak} {streak === 1 ? 'día' : 'días'}</span>
          )}
        </header>

        <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {tab === 'hoy' && <HoyTab onSaved={handleSaved} />}
          {tab === 'chat' && <ChatTab todayMood={todayMood} />}
          {tab === 'progreso' && <ProgresoTab />}
          {tab === 'orientacion' && <OrientacionTab />}
        </main>

        <nav className="bottom-nav">
          {navItems.map(n => (
            <button
              key={n.id}
              className={`nav-item${tab === n.id ? ' active' : ''}`}
              onClick={() => setTab(n.id)}
              aria-label={n.label}
            >
              <Icon name={n.icon} />
              {n.label}
            </button>
          ))}
        </nav>
      </div>

      <Toast msg={toast.msg} show={toast.show} />
    </>
  )
}
