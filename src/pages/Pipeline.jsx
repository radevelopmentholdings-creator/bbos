import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { stageColor, stageBg } from '../utils/helpers.js'
import KillModal from '../components/KillModal.jsx'
import './Pipeline.css'

const STAGES = ['Idea', 'Validation', 'Build', 'Launch', 'Growth', 'Scale/Exit']

export default function Pipeline() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [killTarget, setKillTarget] = useState(null)

  const active = state.businesses.filter(b => !b.killed)
  const killed = state.businesses.filter(b => b.killed)

  function moveStage(bizId, newStage) {
    dispatch({ type: 'MOVE_STAGE', id: bizId, stage: newStage })
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-title">Pipeline</div>
          <div className="topbar-sub">{active.length} ventures in play</div>
        </div>
      </header>

      <div className="pipeline-body">
        <div className="kanban-scroll">
          {STAGES.map(stage => {
            const cards = active.filter(b => b.stage === stage)
            return (
              <div key={stage} className="kcol">
                <div className="kcol-header">
                  <span className="kcol-title">{stage}</span>
                  <span className="kcol-count">{cards.length}</span>
                </div>
                <div className="kcol-cards">
                  {cards.map(biz => (
                    <PipelineCard
                      key={biz.id}
                      biz={biz}
                      stages={STAGES}
                      onOpen={() => navigate(`/business/${biz.id}`)}
                      onMove={s => moveStage(biz.id, s)}
                      onKill={() => setKillTarget(biz)}
                    />
                  ))}
                  {cards.length === 0 && (
                    <div className="kcol-empty">Empty</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {killed.length > 0 && (
          <div className="pipeline-section">
            <div className="divider" />
            <div className="section-label">Archived / killed</div>
            {killed.map(biz => (
              <div key={biz.id} className="killed-row card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-secondary)', fontSize: 14 }}>{biz.name}</span>
                  <span className="pill" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-tertiary)' }}>Killed</span>
                </div>
                {biz.killReason && (
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 6 }}>
                    Reason: {biz.killReason}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {killTarget && (
        <KillModal
          biz={killTarget}
          onClose={() => setKillTarget(null)}
          onConfirm={(reason) => {
            dispatch({ type: 'KILL_BUSINESS', id: killTarget.id, reason })
            setKillTarget(null)
          }}
        />
      )}
    </div>
  )
}

function PipelineCard({ biz, stages, onOpen, onMove, onKill }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="kcard card">
      <div className="kcard-top" onClick={onOpen}>
        <span className="kcard-name">{biz.name}</span>
      </div>
      <div className="kcard-metric">{biz.metricValue} {biz.metricLabel}</div>
      <div className="kcard-actions">
        <button className="kcard-move-btn" onClick={() => setShowMenu(v => !v)}>
          Move stage ▾
        </button>
        <button className="kcard-kill-btn" onClick={onKill} title="Kill idea">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <line x1="2" y1="2" x2="12" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="2" x2="2" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {showMenu && (
        <div className="stage-menu">
          {stages.filter(s => s !== biz.stage).map(s => (
            <button
              key={s}
              className="stage-menu-item"
              style={{ color: stageColor(s) }}
              onClick={() => { onMove(s); setShowMenu(false) }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
