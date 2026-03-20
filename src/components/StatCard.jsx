import React from 'react'

export default function StatCard({ label, value, icon, color, sub }) {
  return (
    <div className="stat-card h-100">
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <div className="stat-value" style={{ color }}>{value}</div>
          <div className="stat-label">{label}</div>
          {sub && <div style={{ fontSize: '0.75rem', color: '#8b949e', marginTop: 4 }}>{sub}</div>}
        </div>
        <i className={`fa-solid ${icon} stat-icon`} style={{ color }}></i>
      </div>
    </div>
  )
}
