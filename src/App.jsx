import React, { useMemo } from 'react'
import { THREATS } from './data/threats'
import Navbar from './components/Navbar'
import StatCard from './components/StatCard'
import ThreatTable from './components/ThreatTable'
import { SeverityDonut, TypeBar, ActivityLine } from './components/Charts'

export default function App() {
  const stats = useMemo(() => ({
    total: THREATS.length,
    critical: THREATS.filter(t => t.severity === 'Critical').length,
    active: THREATS.filter(t => t.status === 'Active').length,
    blocked: THREATS.filter(t => t.status === 'Blocked').length,
  }), [])

  return (
    <div>
      <Navbar totalThreats={stats.total} activeCount={stats.active} />
      <main className="main-content">

        {/* Stat Cards */}
        <div className="row g-3">
          <div className="col-6 col-md-3">
            <StatCard label="Total Events" value={stats.total} icon="fa-bolt" color="#58a6ff" sub="Last 24 hours" />
          </div>
          <div className="col-6 col-md-3">
            <StatCard label="Critical" value={stats.critical} icon="fa-skull-crossbones" color="#dc3545" sub="Requires action" />
          </div>
          <div className="col-6 col-md-3">
            <StatCard label="Active Threats" value={stats.active} icon="fa-circle-exclamation" color="#fd7e14" sub="Ongoing" />
          </div>
          <div className="col-6 col-md-3">
            <StatCard label="Blocked" value={stats.blocked} icon="fa-shield-halved" color="#20c997" sub="Auto-mitigated" />
          </div>
        </div>

        {/* Charts */}
        <div className="row g-3 section-gap">
          <div className="col-md-4">
            <div className="chart-card h-100">
              <div className="chart-title"><i className="fa-solid fa-chart-pie me-2"></i>Severity Breakdown</div>
              <SeverityDonut threats={THREATS} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="chart-card h-100">
              <div className="chart-title"><i className="fa-solid fa-bars me-2"></i>Threats by Type</div>
              <TypeBar threats={THREATS} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="chart-card h-100">
              <div className="chart-title"><i className="fa-solid fa-chart-line me-2"></i>Detection Activity (12h)</div>
              <ActivityLine />
            </div>
          </div>
        </div>

        {/* Threat Table */}
        <div className="section-gap">
          <ThreatTable threats={THREATS} />
        </div>

        <div style={{ textAlign: 'center', color: '#30363d', fontSize: '0.75rem', marginTop: 32, paddingBottom: 16 }}>
          ThreatIntel Dashboard · Built with React.js · Baddika Narasimha Rao
        </div>
      </main>
    </div>
  )
}
