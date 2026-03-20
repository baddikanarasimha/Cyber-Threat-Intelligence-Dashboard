import React from 'react'

export default function Navbar({ totalThreats, activeCount }) {
  const now = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium', timeStyle: 'short'
  })

  return (
    <nav className="navbar-custom d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center gap-3">
        <i className="fa-solid fa-shield-halved" style={{ color: '#58a6ff', fontSize: '1.3rem' }}></i>
        <span className="navbar-brand-text">ThreatIntel Dashboard</span>
        <span className="live-badge">● LIVE</span>
      </div>
      <div className="d-flex align-items-center gap-4" style={{ fontSize: '0.8rem', color: '#8b949e' }}>
        <span><i className="fa-solid fa-clock me-1"></i>{now}</span>
        <span>
          <i className="fa-solid fa-triangle-exclamation me-1" style={{ color: '#dc3545' }}></i>
          {activeCount} active threats
        </span>
        <span>
          <i className="fa-solid fa-database me-1" style={{ color: '#58a6ff' }}></i>
          {totalThreats} total events
        </span>
      </div>
    </nav>
  )
}
