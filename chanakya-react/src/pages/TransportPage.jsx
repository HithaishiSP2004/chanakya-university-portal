import React, { useState, useEffect } from 'react'
import { Bus, Search } from 'lucide-react'
import './PageStyles.css'

const API = '/api'

export default function TransportPage() {
  const [routes, setRoutes]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const [search,  setSearch]  = useState('')

  useEffect(() => {
    fetch(`${API}/transport/`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setRoutes(data); setLoading(false) })
      .catch(() => { setError('Could not load transport data. Is the Django server running?'); setLoading(false) })
  }, [])

  const filtered = routes.filter(r =>
    r.route_name?.toLowerCase().includes(search.toLowerCase()) ||
    String(r.bus_number).includes(search)
  )

  const totalSeats = routes.reduce((s, r) => s + (r.available_seats || 0), 0)
  const totalBuses = routes.length
  const lowSeat    = routes.filter(r => r.available_seats < 10).length

  const seatColor = seats => {
    if (seats >= 20) return '#6ee7b7'
    if (seats >= 10) return '#fcd34d'
    return '#fca5a5'
  }
  const seatBadge = seats => {
    if (seats >= 20) return 'badge-green'
    if (seats >= 10) return 'badge-amber'
    return 'badge-red'
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header fade-in">
          <div className="badge badge-amber" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Bus size={13} />
            Campus Transport
          </div>
          <h1>Transport Routes</h1>
          <p>University bus network — routes, bus numbers, and available seats</p>
        </div>

        {!loading && !error && (
          <div className="stats-bar fade-in" style={{ marginBottom: '40px' }}>
            <div className="stat-item"><div className="stat-value">{totalBuses}</div><div className="stat-label">Total Buses</div></div>
            <div className="stat-item"><div className="stat-value" style={{color:'#6ee7b7'}}>{totalSeats}</div><div className="stat-label">Available Seats</div></div>
            <div className="stat-item"><div className="stat-value" style={{color:'#fca5a5'}}>{lowSeat}</div><div className="stat-label">Low Seat Buses</div></div>
          </div>
        )}

        <div className="toolbar fade-in">
          <div className="search-wrapper">
            <Search size={18} className="search-icon-inside" />
            <input
              id="transport-search-input"
              className="form-control search-input"
              type="search"
              placeholder="Search by route name or bus number…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}
        {error   && <div className="error-box">{error}</div>}

        {!loading && !error && (
          <>
            <div className="result-count">{filtered.length} route{filtered.length !== 1 ? 's' : ''} found</div>
            {filtered.length === 0
              ? (
                <div className="empty-state">
                  <Bus size={48} style={{ marginBottom: '16px', color: 'var(--text-dim)' }} />
                  <p>No routes match your search.</p>
                </div>
              )
              : (
                <div className="grid-3">
                  {filtered.map((r, i) => (
                    <div key={r.id} className="card transport-card fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                      <div className="bus-number-badge" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="bus-num-icon" style={{ display: 'inline-flex', color: 'var(--primary-light)' }}>
                          <Bus size={20} />
                        </span>
                        <span className="bus-num-text">Bus #{r.bus_number}</span>
                      </div>
                      <h3 className="route-name">{r.route_name}</h3>
                      <div className="seat-info">
                        <span>Available Seats</span>
                        <span
                          className={`badge ${seatBadge(r.available_seats)}`}
                          style={{ fontSize: '0.9rem', padding: '6px 14px' }}
                        >
                          {r.available_seats} seats
                        </span>
                      </div>
                      <div className="seat-visual">
                        {Array.from({ length: Math.min(r.available_seats, 30) }).map((_, j) => (
                          <div key={j} className="seat-dot" style={{ background: seatColor(r.available_seats) }} />
                        ))}
                        {r.available_seats > 30 && <span className="seat-more">+{r.available_seats - 30}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )
            }
          </>
        )}
      </div>
    </div>
  )
}
