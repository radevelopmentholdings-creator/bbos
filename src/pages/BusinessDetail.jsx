import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { goalPercent, stageColor, stageBg, priorityColor, priorityBg, statusDot } from '../utils/helpers.js'
import KillModal from '../components/KillModal.jsx'
import './BusinessDetail.css'

export default function BusinessDetail() {
  const { id } = useParams()
  const { state, dispatch, STAGES } = useApp()
  const navigate = useNavigate()

  const biz = state.businesses.find(b => b.id === id)
  const [showKill, setShowKill] = useState(false)
  const [editingMetric, setEditingMetric] = useState(false)
  const [metricLabel, setMetricLabel] = useState('')
  const [metricValue, setMetricValue] = useState('')
  const [newGoal, setNewGoal] = useState('')
  const [addingGoal, setAddingGoal] = useState(false)
  const [newTask, setNewTask] = useState('')
  const [newTaskPri, setNewTaskPri] = useState('Medium')
  const [addingTask, setAddingTask] = useState(false)
  const [notes, setNotes] = useState('')
  const [editingNotes, setEditingNotes] = useState(false)
  const [showStageMenu, setShowStageMenu] = useState(false)

  if (!biz) {
    return (
      <div className="page">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>
          Business not found.
          <br />
          <button className="btn btn-secondary" style={{ marginTop: 16 }} onClick={() => navigate('/dashboard')}>
            Go back
          </button>
        </div>
      </div>
    )
  }

  const pct = goalPercent(biz.goals)

  function update(updates) {
    dispatch({ type: 'UPDATE_BUSINESS', id: biz.id, updates })
  }

  function addGoal() {
    const t = newGoal.trim()
    if (!t) return
    dispatch({ type: 'ADD_GOAL', bizId: biz.id, text: t })
    setNewGoal('')
    setAddingGoal(false)
  }

  function addTask() {
    const t = newTask.trim()
    if (!t) return
    dispatch({ type: 'ADD_TASK', bizId: biz.id, text: t, priority: newTaskPri })
    setNewTask('')
    setNewTaskPri('Medium')
    setAddingTask(false)
  }

  function saveMetric() {
    update({ metricLabel: metricLabel || biz.metricLabel, metricValue: metricValue || biz.metricValue })
    setEditingMetric(false)
  }

  function saveNotes() {
    update({ notes })
    setEditingNotes(false)
  }

  const statusCycle = { 'To-do': 'Doing', 'Doing': 'Done', 'Done': 'To-do' }

  return (
    <div className="page">
      {/* Back + header */}
      <div className="back-nav" onClick={() => navigate('/dashboard')}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polyline points="10,2 4,8 10,14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Dashboard
      </div>

      <div className="detail-header">
        <div className="detail-name">{biz.name}</div>
        <div className="detail-meta">
          <div className="detail-stage-wrap">
            <button
              className="pill detail-stage-btn"
              style={{ background: stageBg(biz.stage), color: stageColor(biz.stage) }}
              onClick={() => setShowStageMenu(v => !v)}
            >
              {biz.stage} ▾
            </button>
            {showStageMenu && (
              <div className="detail-stage-menu">
                {STAGES.filter(s => s !== biz.stage).map(s => (
                  <button
                    key={s}
                    className="stage-menu-item"
                    style={{ color: stageColor(s) }}
                    onClick={() => {
                      dispatch({ type: 'MOVE_STAGE', id: biz.id, stage: s })
                      setShowStageMenu(false)
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          {!biz.killed && (
            <button className="btn btn-danger" style={{ padding: '4px 12px', fontSize: 12 }} onClick={() => setShowKill(true)}>
              Kill idea
            </button>
          )}
        </div>
      </div>

      <div className="detail-body">

        {/* Key metric */}
        <div className="section-label">Key metric</div>
        {editingMetric ? (
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="form-row" style={{ marginBottom: 10 }}>
              <div className="form-field" style={{ flex: 1, marginBottom: 0 }}>
                <label className="form-label">Label</label>
                <input value={metricLabel} onChange={e => setMetricLabel(e.target.value)} placeholder={biz.metricLabel} />
              </div>
              <div className="form-field" style={{ flex: 1, marginBottom: 0 }}>
                <label className="form-label">Value</label>
                <input value={metricValue} onChange={e => setMetricValue(e.target.value)} placeholder={biz.metricValue} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" onClick={() => setEditingMetric(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveMetric}>Save</button>
            </div>
          </div>
        ) : (
          <div className="metric-display card clickable" style={{ marginBottom: 16 }} onClick={() => {
            setMetricLabel(biz.metricLabel)
            setMetricValue(biz.metricValue)
            setEditingMetric(true)
          }}>
            <div className="metric-big">{biz.metricValue}</div>
            <div className="metric-lbl-text">{biz.metricLabel}</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>Tap to edit</div>
          </div>
        )}

        {/* Goals */}
        <div className="goals-header">
          <div className="section-label" style={{ marginBottom: 0 }}>
            Monthly goals — {new Date().toLocaleString('default', { month: 'long' })}
          </div>
          <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>{pct}%</span>
        </div>
        <div className="prog-wrap" style={{ marginBottom: 12, marginTop: 6 }}>
          <div className="prog-fill" style={{ width: `${pct}%` }} />
        </div>

        {biz.goals.map(g => (
          <div key={g.id} className="goal-row">
            <button
              className={`goal-check${g.done ? ' done' : ''}`}
              onClick={() => dispatch({ type: 'TOGGLE_GOAL', bizId: biz.id, goalId: g.id })}
              aria-label={g.done ? 'Mark incomplete' : 'Mark complete'}
            >
              {g.done && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <polyline points="1,4 4,7 9,1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <span className={`goal-text${g.done ? ' done' : ''}`}>{g.text}</span>
            <button
              className="goal-del"
              onClick={() => dispatch({ type: 'DELETE_GOAL', bizId: biz.id, goalId: g.id })}
              aria-label="Delete goal"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        ))}

        {biz.goals.length < 5 && (
          addingGoal ? (
            <div className="add-inline-wrap">
              <input
                autoFocus
                value={newGoal}
                onChange={e => setNewGoal(e.target.value)}
                placeholder="Goal description..."
                onKeyDown={e => { if (e.key === 'Enter') addGoal(); if (e.key === 'Escape') setAddingGoal(false) }}
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button className="btn btn-secondary" onClick={() => setAddingGoal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={addGoal} disabled={!newGoal.trim()}>Add</button>
              </div>
            </div>
          ) : (
            <button className="add-inline-btn" onClick={() => setAddingGoal(true)}>
              + Add goal ({5 - biz.goals.length} remaining)
            </button>
          )
        )}

        <div className="divider" />

        {/* Tasks */}
        <div className="goals-header">
          <div className="section-label" style={{ marginBottom: 0 }}>Tasks</div>
          <button className="add-small-btn" onClick={() => setAddingTask(v => !v)}>+ Add</button>
        </div>

        {addingTask && (
          <div className="add-inline-wrap">
            <input
              autoFocus
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              placeholder="Task description..."
              onKeyDown={e => { if (e.key === 'Enter') addTask(); if (e.key === 'Escape') setAddingTask(false) }}
              style={{ marginBottom: 8 }}
            />
            <div className="form-row">
              <select value={newTaskPri} onChange={e => setNewTaskPri(e.target.value)} style={{ flex: 1 }}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <button className="btn btn-secondary" onClick={() => setAddingTask(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={addTask} disabled={!newTask.trim()}>Add</button>
            </div>
          </div>
        )}

        {biz.tasks.length === 0 && !addingTask && (
          <div style={{ fontSize: 13, color: 'var(--text-tertiary)', padding: '8px 0 12px' }}>No tasks yet</div>
        )}

        {biz.tasks.map(task => (
          <div key={task.id} className="task-row">
            <button
              className="task-status-btn"
              style={{ background: statusDot(task.status) }}
              onClick={() => dispatch({ type: 'UPDATE_TASK', bizId: biz.id, taskId: task.id, updates: { status: statusCycle[task.status] } })}
              title={`Status: ${task.status} — tap to advance`}
            />
            <span className={`task-name${task.status === 'Done' ? ' done' : ''}`}>{task.text}</span>
            <span className="pill task-pri" style={{ background: priorityBg(task.priority), color: priorityColor(task.priority) }}>
              {task.priority}
            </span>
            <button
              className="goal-del"
              onClick={() => dispatch({ type: 'DELETE_TASK', bizId: biz.id, taskId: task.id })}
              aria-label="Delete task"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        ))}

        <div className="divider" />

        {/* Notes */}
        <div className="goals-header">
          <div className="section-label" style={{ marginBottom: 0 }}>Notes & assumptions</div>
          {!editingNotes && (
            <button className="add-small-btn" onClick={() => { setNotes(biz.notes || ''); setEditingNotes(true) }}>Edit</button>
          )}
        </div>

        {editingNotes ? (
          <div>
            <textarea
              autoFocus
              rows={5}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Write assumptions, learnings, validation notes..."
              style={{ marginBottom: 8 }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" onClick={() => setEditingNotes(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveNotes}>Save</button>
            </div>
          </div>
        ) : (
          <div
            className="notes-display"
            onClick={() => { setNotes(biz.notes || ''); setEditingNotes(true) }}
          >
            {biz.notes ? biz.notes : <span style={{ color: 'var(--text-tertiary)' }}>No notes yet. Tap to add.</span>}
          </div>
        )}

      </div>

      {showKill && (
        <KillModal
          biz={biz}
          onClose={() => setShowKill(false)}
          onConfirm={(reason) => {
            dispatch({ type: 'KILL_BUSINESS', id: biz.id, reason })
            setShowKill(false)
            navigate('/dashboard')
          }}
        />
      )}
    </div>
  )
}
