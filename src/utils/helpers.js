export function goalPercent(goals) {
  if (!goals || goals.length === 0) return 0
  return Math.round((goals.filter(g => g.done).length / goals.length) * 100)
}

export function stageColor(stage) {
  const map = {
    'Idea': 'var(--stage-idea)',
    'Validation': 'var(--stage-val)',
    'Build': 'var(--stage-build)',
    'Launch': 'var(--stage-launch)',
    'Growth': 'var(--stage-growth)',
    'Scale/Exit': 'var(--stage-scale)',
    'Killed': 'var(--text-tertiary)',
  }
  return map[stage] || 'var(--text-tertiary)'
}

export function stageBg(stage) {
  const map = {
    'Idea': 'var(--stage-idea-bg)',
    'Validation': 'var(--stage-val-bg)',
    'Build': 'var(--stage-build-bg)',
    'Launch': 'var(--stage-launch-bg)',
    'Growth': 'var(--stage-growth-bg)',
    'Scale/Exit': 'var(--stage-scale-bg)',
    'Killed': 'rgba(255,255,255,0.06)',
  }
  return map[stage] || 'rgba(255,255,255,0.06)'
}

export function priorityColor(p) {
  if (p === 'High') return 'var(--pri-high)'
  if (p === 'Low') return 'var(--pri-low)'
  return 'var(--pri-mid)'
}
export function priorityBg(p) {
  if (p === 'High') return 'var(--pri-high-bg)'
  if (p === 'Low') return 'var(--pri-low-bg)'
  return 'var(--pri-mid-bg)'
}

export function statusDot(s) {
  if (s === 'Done') return 'var(--success)'
  if (s === 'Doing') return 'var(--pri-mid)'
  return 'var(--text-tertiary)'
}

export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
}

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}
