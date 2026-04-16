import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { isSameDay, getDaysInMonth, getFirstDayOfMonth, stageColor, formatDate } from '../utils/helpers.js'
import './CalendarPage.css'

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAY_NAMES = ['S','M','T','W','T','F','S']

export default function CalendarPage() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [selectedDay, setSelectedDay] = useState(null)
  const [showAdd, setShowAdd] = useState(false)

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const eventsThisMonth = state.events.filter(e => {
    const d = new Date(e.date)
    return d.getFullYear() === year && d.getMonth() === month
  })

  function eventsOnDay(day) {
    const d = new Date(year, month, day)
    return state.events.filter(e => isSameDay(new Date(e.date), d))
  }

  function prevMonth() {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
    setSelectedDay(null)
  }
  function nextMonth() {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
    setSelectedDay(null)
  }

  const selectedEvents = selectedDay ? eventsOnDay(selectedDay) : eventsThisMonth.sort((a,b) => new Date(a.date)-new Date(b.date))

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-title">Calendar</div>
        </div>
        <div className="topbar-actions">
          <button className="icon-btn accent" onClick={() => setShowAdd(true)} aria-label="Add event">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="2" x2="8" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <div className="cal-body">
        {/* Month nav */}
        <div className="cal-month-nav">
          <button className="cal-nav-btn" onClick={prevMonth}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <polyline points="10,3 5,8 10,13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="cal-month-label">{MONTH_NAMES[month]} {year}</span>
          <button className="cal-nav-btn" onClick={nextMonth}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <polyline points="6,3 11,8 6,13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Day headers */}
        <div className="cal-grid">
          {DAY_NAMES.map((d, i) => (
            <div key={i} className="cal-day-header">{d}</div>
          ))}
          {/* Empty leading cells */}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {/* Day cells */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const isToday = isSameDay(new Date(year, month, day), now)
            const evs = eventsOnDay(day)
            const isSelected = selectedDay === day
            return (
              <button
                key={day}
                className={`cal-day${isToday ? ' today' : ''}${isSelected ? ' selected' : ''}`}
                onClick={() => setSelectedDay(selectedDay === day ? null : day)}
              >
                {day}
                {evs.length > 0 && (
                  <div className="cal-dots">
                    {evs.slice(0, 3).map((ev, ei) => {
                      const linked = state.businesses.find(b => b.id === ev.bizId)
                      return (
                        <span
                          key={ei}
                          className="cal-dot"
                          style={{ background: linked ? stageColor(linked.stage) : 'var(--accent)' }}
                        />
                      )
                    })}
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <div className="divider" />

        {/* Events list */}
        <div className="section-label">
          {selectedDay ? `${MONTH_NAMES[month]} ${selectedDay}` : `All events — ${MONTH_NAMES[month]}`}
        </div>

        {selectedEvents.length === 0 ? (
          <div style={{ fontSize: 14, color: 'var(--text-tertiary)', padding: '8px 0' }}>
            No events {selectedDay ? 'on this day' : 'this month'}
          </div>
        ) : (
          selectedEvents.map(ev => {
            const linked = state.businesses.find(b => b.id === ev.bizId)
            return (
              <div key={ev.id} className="ev-row">
                <div
                  className="ev-accent"
                  style={{ background: linked ? stageColor(linked.stage) : 'var(--accent)' }}
                />
                <div className="ev-content">
                  <div className="ev-title">{ev.title}</div>
                  <div className="ev-meta">
                    {formatDate(ev.date)}
                    {linked && (
                      <span
                        className="ev-biz-link"
                        onClick={() => navigate(`/business/${linked.id}`)}
                      >
                        · {linked.name}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  className="goal-del"
                  onClick={() => dispatch({ type: 'DELETE_EVENT', id: ev.id })}
                  aria-label="Delete event"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            )
          })
        )}
      </div>

      {showAdd && (
        <AddEventModal
          businesses={state.businesses.filter(b => !b.killed)}
          onClose={() => setShowAdd(false)}
          onAdd={(title, date, bizId) => {
            dispatch({ type: 'ADD_EVENT', title, date, bizId })
            setShowAdd(false)
          }}
        />
      )}
    </div>
  )
}

function AddEventModal({ businesses, onClose, onAdd }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [bizId, setBizId] = useState('')

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-title">Add event</div>
        <div className="form-field">
          <label className="form-label">Title</label>
          <input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Beta launch" />
        </div>
        <div className="form-field">
          <label className="form-label">Date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Link to business (optional)</label>
          <select value={bizId} onChange={e => setBizId(e.target.value)}>
            <option value="">— None —</option>
            {businesses.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button className="btn btn-secondary btn-full" onClick={onClose}>Cancel</button>
          <button
            className="btn btn-primary btn-full"
            disabled={!title.trim() || !date}
            onClick={() => onAdd(title.trim(), date, bizId || null)}
          >
            Add event
          </button>
        </div>
      </div>
    </div>
  )
}
