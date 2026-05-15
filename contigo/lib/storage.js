const KEY = 'contigo_entries'

export function getEntries() {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function saveEntry(entry) {
  const entries = getEntries()
  const newEntry = { id: Date.now(), date: new Date().toISOString(), ...entry }
  entries.unshift(newEntry)
  localStorage.setItem(KEY, JSON.stringify(entries))
  return newEntry
}

export function getStreak() {
  const entries = getEntries()
  if (!entries.length) return 0
  let streak = 1
  for (let i = 0; i < entries.length - 1; i++) {
    const a = new Date(entries[i].date)
    const b = new Date(entries[i + 1].date)
    const diffDays = (a - b) / (1000 * 60 * 60 * 24)
    if (diffDays < 1.5) streak++
    else break
  }
  return streak
}

export function getWeekData() {
  const entries = getEntries()
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
  const result = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toDateString()
    const dayEntries = entries.filter(e => new Date(e.date).toDateString() === key)
    const avg = dayEntries.length
      ? dayEntries.reduce((s, e) => s + e.mood, 0) / dayEntries.length
      : 0
    result.push({ label: days[d.getDay()], avg })
  }
  return result
}
