import React, { useState } from 'react'

export default function KillModal({ biz, onClose, onConfirm }) {
  const [reason, setReason] = useState('')

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-title">Kill "{biz.name}"?</div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
          This will archive the venture. Killing an idea is progress — you're freeing time for what works.
        </p>
        <div className="form-field">
          <label className="form-label">Reason (optional)</label>
          <input
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="e.g. Market too saturated, pivot needed..."
          />
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button className="btn btn-secondary btn-full" onClick={onClose}>Keep it</button>
          <button className="btn btn-danger btn-full" onClick={() => onConfirm(reason)}>
            Kill idea
          </button>
        </div>
      </div>
    </div>
  )
}
