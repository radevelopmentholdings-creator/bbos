import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { goalPercent, stageColor, stageBg, formatDate } from '../utils/helpers.js'
import AddBusinessModal from '../components/AddBusinessModal.jsx'
import './Dashboard.css'

export default function Dashboard() {
  const { state } = useApp()
  const navigate = useNavigate()
  const [showAdd, setShowAdd] = useState(false)

  const active = state.businesses.filter(b => !b.killed)
  const upcoming = state.events
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  const now = new Date()
  const daysLeft = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate()
  const showReviewNotice = daysLeft <= 7

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-title">BBOS</div>
          <div className="topbar-sub">
            {active.length} {active.length === 1 ? 'venture' : 'ventures'} active
          </div>
        </div>
        <div className="topbar-actions">
          <button className="icon-btn accent" onClick={() => setShowAdd(true)} aria-label="Add business">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="2" x2="8" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        {showReviewNotice && (
          <div className="notice notice-warning">
            Monthly review due — {daysLeft} day{daysLeft !== 1 ? 's' : ''} left in{' '}
            {now.toLocaleString('default', { month: 'long' })}
          </div>
        )}

        {active.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-state-icon" viewBox="0 0 48 48" fill="none">
              <rect x="4" y="4" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
              <rect x="26" y="4" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
              <rect x="4" y="26" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
              <rect x="26" y="26" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="empty-state-title">No ventures yet</div>
            <div className="empty-state-sub">
              Tap the + button to add your first business idea
            </div>
            <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setShowAdd(true)}>
              Add first venture
            </button>
          </div>
        ) : (
          <>
            <div className="section-label">Your ventures</div>
            {active.map(biz => (
              <BusinessCard key={biz.id} biz={biz} onClick={() => navigate(`/business/${biz.id}`)} />
            ))}
          </>
        )}

        {upcoming.length > 0 && (
          <>
            <div className="divider" />
            <div className="section-label">Upcoming</div>
            {upcoming.map(ev => {
              const linked = state.businesses.find(b => b.id === ev.bizId)
              return (
                <div key={ev.id} className="event-row" onClick={() => navigate('/calendar')}>
                  <div className="event-dot" style={{ background: linked ? stageColor(linked.stage) : 'var(--accent)' }} />
                  <div className="event-info">
                    <div className="event-title">{ev.title}</div>
                    <div className="event-meta">{formatDate(ev.date)}{linked ? ` · ${linked.name}` : ''}</div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: 'var(--text-tertiary)', flexShrink: 0 }}>
                    <polyline points="5,2 10,7 5,12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )
            })}
          </>
        )}
      </div>

      {showAdd && <AddBusinessModal onClose={() => setShowAdd(false)} />}
    </div>
  )
}

function BusinessCard({ biz, onClick }) {
  const pct = goalPercent(biz.goals)
  return (
    <div className="biz-card card clickable" onClick={onClick}>
      <div className="biz-card-top">
        <span className="biz-card-name">{biz.name}</span>
        <span className="pill" style={{ background: stageBg(biz.stage), color: stageColor(biz.stage) }}>
          {biz.stage}
        </span>
      </div>
      <div className="biz-card-metric">
        <span className="biz-metric-val">{biz.metricValue}</span>
        <span className="biz-metric-label">{biz.metricLabel}</span>
      </div>
      <div className="prog-wrap" style={{ marginBottom: 6 }}>
        <div className="prog-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="biz-prog-footer">
        <span>{biz.goals.length === 0 ? 'No goals set' : `${biz.goals.filter(g => g.done).length}/${biz.goals.length} goals`}</span>
        <span>{pct}%</span>
      </div>
    </div>
  )
}
