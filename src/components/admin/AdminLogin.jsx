import React, { useState } from 'react'
import { ArrowLeft, KeyRound, Lock } from 'lucide-react'
import { DEFAULT_ADMIN_PASSWORD_HINT, verifyAdminPassword } from '../../utils/storage'
import { GaneshaEmblem } from '../RoyalOrnaments'

export function AdminLogin({ onUnlock }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setChecking(true)
    setError('')
    const ok = await verifyAdminPassword(password)
    setChecking(false)
    if (ok) {
      onUnlock()
    } else {
      setError('Incorrect password. Please try again.')
    }
  }

  return (
    <div className="admin-login-screen">
      <div className="admin-login-card">
        <div style={{ width: '82px', margin: '0 auto' }}>
          <GaneshaEmblem size={82} />
        </div>
        <h1 className="admin-login-title">Admin Studio</h1>
        <p style={{ fontSize: '0.88rem', color: '#6b5357', margin: '0 0 1.4rem' }}>
          Royal Wedding Website Generator — Manage clients, themes, photos, functions &amp; publishing.
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div className="admin-field">
            <label className="admin-label" htmlFor="admin-password-input">
              <KeyRound size={12} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
              Studio Password
            </label>
            <input
              id="admin-password-input"
              className="admin-input"
              type="password"
              required
              autoFocus
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p style={{ color: '#991b1b', fontSize: '0.82rem', margin: '0 0 0.9rem' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="adm-btn adm-btn--maroon"
            style={{ width: '100%', minHeight: '44px' }}
            disabled={checking}
            id="btn-admin-unlock"
          >
            <Lock size={15} /> {checking ? 'Verifying…' : 'Unlock Admin Dashboard'}
          </button>
        </form>

        <div className="admin-alert" style={{ marginTop: '1.25rem', marginBottom: 0, textAlign: 'left' }}>
          <strong>Default Demo Password:</strong> <code>{DEFAULT_ADMIN_PASSWORD_HINT}</code>
          <br />
          <span style={{ fontSize: '0.76rem' }}>
            You can change this inside <strong>SEO &amp; Security Settings</strong>. Note: password protection is stored locally in your browser (client-side only).
          </span>
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <a href="#/" className="adm-btn" style={{ width: '100%' }}>
            <ArrowLeft size={14} /> Back to Wedding Invitation
          </a>
        </div>
      </div>
    </div>
  )
}
