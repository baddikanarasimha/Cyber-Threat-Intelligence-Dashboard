import React from 'react'

// Stateless presentational component — renders one row, no state
export default function ThreatRow({ threat }) {
  const { ip, country, type, severity, status, port, timestamp } = threat
  return (
    <tr>
      <td><span className="ip-mono">{ip}</span></td>
      <td>{country}</td>
      <td style={{ color: '#e6edf3' }}>{type}</td>
      <td>
        <span className={`badge-severity severity-${severity}`}>{severity}</span>
      </td>
      <td>
        <span className={`badge-status status-${status}`}>{status}</span>
      </td>
      <td style={{ color: '#8b949e', fontFamily: 'monospace' }}>{port}</td>
      <td style={{ color: '#8b949e', fontSize: '0.8rem' }}>{timestamp}</td>
    </tr>
  )
}
