import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './BottomNav.css'

const NAV = [
  {
    path: '/dashboard', label: 'Home',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="2" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <rect x="12" y="2" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <rect x="2" y="12" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <rect x="12" y="12" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
      </svg>
    )
  },
  {
    path: '/pipeline', label: 'Pipeline',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="6" width="4" height="14" rx="2" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <rect x="9" y="9" width="4" height="11" rx="2" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <rect x="16" y="2" width="4" height="18" rx="2" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
      </svg>
    )
  },
  {
    path: '/calendar', label: 'Calendar',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="5" width="18" height="15" rx="3" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <line x1="7" y1="2" x2="7" y2="7" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
        <line x1="15" y1="2" x2="15" y2="7" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
        <line x1="2" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    path: '/reviews', label: 'Review',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <polyline points="11,6 11,11 14,13" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = '/' + location.pathname.split('/')[1]

  return (
    <nav className="bottom-nav">
      {NAV.map(item => {
        const active = current === item.path
        return (
          <button
            key={item.path}
            className={`bnav-item${active ? ' active' : ''}`}
            onClick={() => navigate(item.path)}
            aria-label={item.label}
          >
            <span className="bnav-icon">{item.icon(active)}</span>
            <span className="bnav-label">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
