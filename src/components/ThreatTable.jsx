import React, { useState, useMemo } from 'react'
import { THREAT_TYPES, SEVERITIES, STATUSES } from '../data/threats'
import ThreatRow from './ThreatRow'

const PAGE_SIZE = 8

// Stateful container — owns all filter/search/pagination logic
export default function ThreatTable({ threats }) {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [sortField, setSortField] = useState('timestamp')
  const [sortDir, setSortDir] = useState('desc')

  const filtered = useMemo(() => {
    let data = threats.filter(t => {
      const q = search.toLowerCase()
      return (
        (t.ip.includes(q) || t.country.toLowerCase().includes(q) || t.type.toLowerCase().includes(q)) &&
        (typeFilter === 'All' || t.type === typeFilter) &&
        (severityFilter === 'All' || t.severity === severityFilter) &&
        (statusFilter === 'All' || t.status === statusFilter)
      )
    })
    data = [...data].sort((a, b) => {
      const av = a[sortField], bv = b[sortField]
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
    })
    return data
  }, [threats, search, typeFilter, severityFilter, statusFilter, sortField, sortDir])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
    setPage(1)
  }

  const resetFilters = () => {
    setSearch(''); setTypeFilter('All'); setSeverityFilter('All'); setStatusFilter('All'); setPage(1)
  }

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <i className="fa-solid fa-sort ms-1" style={{ opacity: 0.3, fontSize: '0.7rem' }}></i>
    return <i className={`fa-solid fa-sort-${sortDir === 'asc' ? 'up' : 'down'} ms-1`} style={{ color: '#58a6ff', fontSize: '0.7rem' }}></i>
  }

  return (
    <div className="threat-table-wrapper">
      <div className="table-header">
        <span className="table-title">
          <i className="fa-solid fa-list me-2"></i>
          Threat Events
          <span style={{ color: '#58a6ff', marginLeft: 8 }}>({filtered.length})</span>
        </span>
        <input
          className="search-input"
          placeholder="Search IP, country, type..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1) }}
        />
        <select className="filter-select" value={typeFilter} onChange={e => { setTypeFilter(e.target.value); setPage(1) }}>
          {THREAT_TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <select className="filter-select" value={severityFilter} onChange={e => { setSeverityFilter(e.target.value); setPage(1) }}>
          {SEVERITIES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        {(search || typeFilter !== 'All' || severityFilter !== 'All' || statusFilter !== 'All') && (
          <button className="page-btn" onClick={resetFilters}>
            <i className="fa-solid fa-xmark me-1"></i>Clear
          </button>
        )}
      </div>

      <div className="table-responsive">
        <table className="threats">
          <thead>
            <tr>
              <th onClick={() => handleSort('ip')} style={{ cursor: 'pointer' }}>IP Address <SortIcon field="ip" /></th>
              <th onClick={() => handleSort('country')} style={{ cursor: 'pointer' }}>Country <SortIcon field="country" /></th>
              <th onClick={() => handleSort('type')} style={{ cursor: 'pointer' }}>Type <SortIcon field="type" /></th>
              <th onClick={() => handleSort('severity')} style={{ cursor: 'pointer' }}>Severity <SortIcon field="severity" /></th>
              <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }}>Status <SortIcon field="status" /></th>
              <th>Port</th>
              <th onClick={() => handleSort('timestamp')} style={{ cursor: 'pointer' }}>Timestamp <SortIcon field="timestamp" /></th>
            </tr>
          </thead>
          <tbody>
            {paginated.length > 0
              ? paginated.map(t => <ThreatRow key={t.id} threat={t} />)
              : (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '32px', color: '#8b949e' }}>
                    <i className="fa-solid fa-magnifying-glass me-2"></i>No threats match your filters
                  </td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>

      <div className="pagination-row">
        <span>Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</span>
        <div>
          <button className="page-btn" onClick={() => setPage(1)} disabled={page === 1}>«</button>
          <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>›</button>
          <button className="page-btn" onClick={() => setPage(totalPages)} disabled={page === totalPages}>»</button>
        </div>
      </div>
    </div>
  )
}
