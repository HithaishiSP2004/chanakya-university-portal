import React, { useState, useEffect } from 'react'
import { Home, Bed, Building, BookOpen } from 'lucide-react'
import './PageStyles.css'

const API = '/api'

export default function HostelPage() {
  const [hostels, setHostels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const [filter,  setFilter]  = useState('All')

  useEffect(() => {
    fetch(`${API}/hostel/`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setHostels(data); setLoading(false) })
      .catch(() => { setError('Could not load hostel data. Is the Django server running?'); setLoading(false) })
  }, [])

  const roomTypes = ['All', 'single', 'double', 'triple']
  const filtered = filter === 'All' ? hostels : hostels.filter(h => h.room_type === filter)

  const typeConfig = {
    single: { icon: Bed,  label: 'Single',  color: 'badge-purple' },
    double: { icon: Bed,  label: 'Double',  color: 'badge-amber'  },
    triple: { icon: Building,  label: 'Triple',  color: 'badge-green'  },
  }

  const totalRooms   = hostels.reduce((s, h) => s + (h.total_rooms || 0), 0)
  const availRooms   = hostels.reduce((s, h) => s + (h.available_rooms || 0), 0)
  const occupancy    = totalRooms ? Math.round(((totalRooms - availRooms) / totalRooms) * 100) : 0

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header fade-in">
          <div className="badge badge-green" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Home size={13} />
            Accommodation
          </div>
          <h1>Hostel Facilities</h1>
          <p>Comfortable and affordable accommodation options for all students</p>
        </div>

        {!loading && !error && (
          <div className="stats-bar fade-in" style={{ marginBottom: '40px' }}>
            <div className="stat-item"><div className="stat-value">{totalRooms}</div><div className="stat-label">Total Rooms</div></div>
            <div className="stat-item"><div className="stat-value" style={{color:'#6ee7b7'}}>{availRooms}</div><div className="stat-label">Available Rooms</div></div>
            <div className="stat-item"><div className="stat-value" style={{color:'#fcd34d'}}>{occupancy}%</div><div className="stat-label">Occupancy Rate</div></div>
          </div>
        )}

        {/* Filter */}
        <div className="toolbar fade-in">
          <div className="filter-chips">
            {roomTypes.map(t => {
              const IconComponent = t === 'All' ? Building : typeConfig[t]?.icon
              return (
                <button
                  key={t}
                  id={`hostel-filter-${t}`}
                  className={`chip ${filter === t ? 'chip-active' : ''}`}
                  onClick={() => setFilter(t)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  {IconComponent && <IconComponent size={14} />}
                  <span>{t === 'All' ? 'All Types' : typeConfig[t]?.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}
        {error   && <div className="error-box">{error}</div>}

        {!loading && !error && (
          <>
            <div className="result-count">{filtered.length} hostel block{filtered.length !== 1 ? 's' : ''}</div>
            {filtered.length === 0
              ? (
                <div className="empty-state">
                  <Building size={48} style={{ marginBottom: '16px', color: 'var(--text-dim)' }} />
                  <p>No hostel blocks for this type.</p>
                </div>
              )
              : (
                <div className="grid-3">
                  {filtered.map((h, i) => {
                    const cfg   = typeConfig[h.room_type] || {}
                    const Icon  = cfg.icon || Bed
                    const avail = h.available_rooms || 0
                    const total = h.total_rooms || 0
                    const pct   = total ? Math.round((avail / total) * 100) : 0
                    return (
                      <div key={h.id} className="card hostel-card fade-in" style={{ animationDelay: `${i * 0.06}s` }}>
                        <div className="hostel-card-top">
                          <span className="hostel-type-icon" style={{ color: 'var(--primary-light)', display: 'inline-flex' }}>
                            <Icon size={28} />
                          </span>
                          <span className={`badge ${cfg.color}`}>{cfg.label} Room</span>
                        </div>
                        <div className="hostel-course" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <BookOpen size={14} style={{ color: 'var(--primary-light)', flexShrink: 0 }} />
                          <span>{h.course?.name || 'All Courses'} – {h.course?.specialization || ''}</span>
                        </div>
                        <div className="hostel-rooms">
                          <div className="room-row">
                            <span>Total Rooms</span>
                            <strong>{total}</strong>
                          </div>
                          <div className="room-row">
                            <span>Available</span>
                            <strong style={{ color: avail > 0 ? '#6ee7b7' : '#fca5a5' }}>{avail}</strong>
                          </div>
                        </div>
                        <div className="progress-bar-wrap">
                          <div className="progress-bar-label">
                            <span>Availability</span><span>{pct}%</span>
                          </div>
                          <div className="progress-bar-track">
                            <div
                              className="progress-bar-fill"
                              style={{
                                width: `${pct}%`,
                                background: pct > 50 ? '#059669' : pct > 20 ? '#d97706' : '#dc2626'
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            }
          </>
        )}
      </div>
    </div>
  )
}
