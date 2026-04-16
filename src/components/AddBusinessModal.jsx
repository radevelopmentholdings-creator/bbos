import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function AddBusinessModal({ onClose }) {
  const { dispatch } = useApp()
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    dispatch({ type: 'ADD_BUSINESS', name: trimmed })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-title">New venture</div>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Business / idea name</label>
            <input
              autoFocus
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. CoachPro App"
              maxLength={60}
            />
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button type="button" className="btn btn-secondary btn-full" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-full" disabled={!name.trim()}>
              Add venture
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
