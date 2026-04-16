import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { formatDate, stageBg, stageColor } from '../utils/helpers.js'
import './Reviews.css'

export default function Reviews() {
  const { state, dispatch } = useApp()
  const [tab, setTab] = useState('weekly')
  const [showHistory, setShowHistory] = useState(false)

  const activeBizs = state.businesses.filter(b => !b.killed)

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-title">Reviews</div>
          <div className="topbar-sub">Stay accountable</div>
        </div>
        <button
          className="icon-btn"
          onClick={() => setShowHistory(v => !v)}
          aria-label="Toggle history"
          title="View past reviews"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
            <polyline points="8,4.5 8,8 10.5,10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      <div className="reviews-body">
        {showHistory ? (
          <ReviewHistory reviews={state.reviews} businesses={state.businesses} onBack={() => setShowHistory(false)} />
        ) : (
          <>
            <div className="review-tabs">
              <button
                className={`review-tab${tab === 'weekly' ? ' active' : ''}`}
                onClick={() => setTab('weekly')}
              >
                Weekly
              </button>
              <button
                className={`review-tab${tab === 'monthly' ? ' active' : ''}`}
                onClick={() => setTab('monthly')}
              >
                Monthly
              </button>
            </div>

            {tab === 'weekly' ? (
              <WeeklyForm businesses={activeBizs} dispatch={dispatch} />
            ) : (
              <MonthlyForm businesses={activeBizs} dispatch={dispatch} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

function WeeklyForm({ businesses, dispatch }) {
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - now.getDay())
  const weekLabel = weekStart.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

  const [entries, setEntries] = useState(() =>
    businesses.map(b => ({ bizId: b.id, name: b.name, moved: '', stuck: '' }))
  )
  const [saved, setSaved] = useState(false)

  function update(idx, field, val) {
    setEntries(prev => prev.map((e, i) => i === idx ? { ...e, [field]: val } : e))
  }

  function handleSave() {
    dispatch({
      type: 'ADD_REVIEW',
      reviewType: 'weekly',
      weekOf: weekStart.toISOString(),
      entries,
    })
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="review-saved">
        <div className="review-saved-icon">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="var(--accent)" strokeWidth="2" />
            <polyline points="9,16 14,21 23,11" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="review-saved-title">Check-in saved</div>
        <div className="review-saved-sub">Week of {weekLabel}</div>
        <button className="btn btn-secondary" style={{ marginTop: 20 }} onClick={() => setSaved(false)}>
          Edit
        </button>
      </div>
    )
  }

  if (businesses.length === 0) {
    return (
      <div className="empty-state" style={{ paddingTop: 32 }}>
        <div className="empty-state-title">No ventures yet</div>
        <div className="empty-state-sub">Add a business first to start your weekly check-in</div>
      </div>
    )
  }

  return (
    <div>
      <div className="notice notice-accent" style={{ marginBottom: 16 }}>
        Week of {weekLabel}
      </div>
      {entries.map((entry, idx) => (
        <div key={entry.bizId} className="review-biz-block">
          <div className="review-biz-name">{entry.name}</div>
          <div className="form-field">
            <label className="form-label">What moved forward?</label>
            <textarea
              rows={3}
              value={entry.moved}
              onChange={e => update(idx, 'moved', e.target.value)}
              placeholder="What progressed this week?"
            />
          </div>
          <div className="form-field">
            <label className="form-label">What is stuck or blocked?</label>
            <textarea
              rows={3}
              value={entry.stuck}
              onChange={e => update(idx, 'stuck', e.target.value)}
              placeholder="What needs unblocking?"
            />
          </div>
        </div>
      ))}
      <button className="btn btn-primary btn-full" style={{ marginTop: 8 }} onClick={handleSave}>
        Save check-in
      </button>
    </div>
  )
}

function MonthlyForm({ businesses, dispatch }) {
  const now = new Date()
  const monthLabel = now.toLocaleString('default', { month: 'long', year: 'numeric' })

  const [entries, setEntries] = useState(() =>
    businesses.map(b => ({
      bizId: b.id,
      name: b.name,
      goalNotes: b.goals.map(g => ({ goalId: g.id, text: g.text, done: g.done, why: '' })),
      decision: 'Push',
      reflection: '',
    }))
  )
  const [bestBiz, setBestBiz] = useState('')
  const [saved, setSaved] = useState(false)

  function updateEntry(idx, field, val) {
    setEntries(prev => prev.map((e, i) => i === idx ? { ...e, [field]: val } : e))
  }
  function updateGoalWhy(entryIdx, goalIdx, why) {
    setEntries(prev => prev.map((e, i) => {
      if (i !== entryIdx) return e
      return {
        ...e,
        goalNotes: e.goalNotes.map((g, gi) => gi === goalIdx ? { ...g, why } : g)
      }
    }))
  }

  function handleSave() {
    dispatch({
      type: 'ADD_REVIEW',
      reviewType: 'monthly',
      monthOf: now.toISOString(),
      entries: entries.map(e => ({ ...e, bestBiz })),
    })
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="review-saved">
        <div className="review-saved-icon">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="var(--accent)" strokeWidth="2" />
            <polyline points="9,16 14,21 23,11" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="review-saved-title">Monthly review saved</div>
        <div className="review-saved-sub">{monthLabel}</div>
        <button className="btn btn-secondary" style={{ marginTop: 20 }} onClick={() => setSaved(false)}>
          Edit
        </button>
      </div>
    )
  }

  if (businesses.length === 0) {
    return (
      <div className="empty-state" style={{ paddingTop: 32 }}>
        <div className="empty-state-title">No ventures yet</div>
        <div className="empty-state-sub">Add a business first to start your monthly review</div>
      </div>
    )
  }

  return (
    <div>
      <div className="notice notice-accent" style={{ marginBottom: 16 }}>
        Monthly review — {monthLabel}
      </div>

      {entries.map((entry, idx) => (
        <div key={entry.bizId} className="review-biz-block">
          <div className="review-biz-name">{entry.name}</div>

          {entry.goalNotes.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div className="form-label" style={{ marginBottom: 8 }}>Goal review</div>
              {entry.goalNotes.map((g, gi) => (
                <div key={g.goalId} className="monthly-goal-row">
                  <div className={`monthly-goal-text${g.done ? ' done' : ''}`}>{g.text}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
                    <span className={`pill ${g.done ? 'goal-done-pill' : 'goal-miss-pill'}`}>
                      {g.done ? 'Done' : 'Missed'}
                    </span>
                    {!g.done && (
                      <input
                        value={g.why}
                        onChange={e => updateGoalWhy(idx, gi, e.target.value)}
                        placeholder="Why?"
                        style={{ flex: 1, fontSize: 13, padding: '6px 10px' }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="form-field">
            <label className="form-label">Decision for next month</label>
            <select value={entry.decision} onChange={e => updateEntry(idx, 'decision', e.target.value)}>
              <option>Push</option>
              <option>Pause</option>
              <option>Pivot</option>
              <option>Kill</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Key reflection</label>
            <textarea
              rows={3}
              value={entry.reflection}
              onChange={e => updateEntry(idx, 'reflection', e.target.value)}
              placeholder="Main lesson or insight this month..."
            />
          </div>
        </div>
      ))}

      {businesses.length > 1 && (
        <div className="form-field">
          <label className="form-label">Best performing business this month</label>
          <select value={bestBiz} onChange={e => setBestBiz(e.target.value)}>
            <option value="">— Select —</option>
            {businesses.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      )}

      <button className="btn btn-primary btn-full" style={{ marginTop: 8 }} onClick={handleSave}>
        Save monthly review
      </button>
    </div>
  )
}

function ReviewHistory({ reviews, businesses, onBack }) {
  if (reviews.length === 0) {
    return (
      <div>
        <button className="add-inline-btn" style={{ marginBottom: 16 }} onClick={onBack}>
          ← Back to check-in
        </button>
        <div className="empty-state">
          <div className="empty-state-title">No reviews yet</div>
          <div className="empty-state-sub">Complete your first weekly or monthly review to see history here</div>
        </div>
      </div>
    )
  }
  return (
    <div>
      <button className="add-inline-btn" style={{ marginBottom: 16 }} onClick={onBack}>
        ← Back to check-in
      </button>
      <div className="section-label">Past reviews</div>
      {reviews.map(r => (
        <div key={r.id} className="card" style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
              {r.type === 'weekly' ? 'Weekly' : 'Monthly'} Review
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{formatDate(r.createdAt)}</span>
          </div>
          {r.entries && r.entries.map((e, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 4 }}>{e.name}</div>
              {r.type === 'weekly' && (
                <>
                  {e.moved && <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 2 }}><strong>Moved:</strong> {e.moved}</div>}
                  {e.stuck && <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}><strong>Stuck:</strong> {e.stuck}</div>}
                </>
              )}
              {r.type === 'monthly' && e.decision && (
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Decision: <strong>{e.decision}</strong></div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
