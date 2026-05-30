import React, { useState, useEffect } from 'react'
import { BookOpen, GraduationCap, User, Inbox, Search } from 'lucide-react'
import './PageStyles.css'

const API = '/api'

export default function CoursesPage() {
  const [courses, setCourses]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('All')

  useEffect(() => {
    fetch(`${API}/courses/`)
      .then(r => { if (!r.ok) throw new Error('Failed'); return r.json() })
      .then(data => { setCourses(data); setLoading(false) })
      .catch(() => { setError('Could not load courses. Is the Django server running?'); setLoading(false) })
  }, [])

  const deptNames = ['All', ...new Set(courses.map(c => c.department?.name).filter(Boolean))]

  const filtered = courses.filter(c => {
    const matchSearch = `${c.name} ${c.specialization}`.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || c.department?.name === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Page Header */}
        <div className="page-header fade-in">
          <div className="badge badge-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <BookOpen size={13} />
            Academic Programs
          </div>
          <h1>Courses Offered</h1>
          <p>Explore our wide range of UG and PG programs across departments</p>
        </div>

        {/* Search + Filter */}
        <div className="toolbar fade-in">
          <div className="search-wrapper">
            <Search size={18} className="search-icon-inside" />
            <input
              id="course-search-input"
              className="form-control search-input"
              type="search"
              placeholder="Search courses or specializations…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-chips">
            {deptNames.map(d => (
              <button
                key={d}
                className={`chip ${filter === d ? 'chip-active' : ''}`}
                onClick={() => setFilter(d)}
              >{d}</button>
            ))}
          </div>
        </div>

        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}
        {error   && <div className="error-box">{error}</div>}

        {!loading && !error && (
          <>
            <div className="result-count">{filtered.length} course{filtered.length !== 1 ? 's' : ''} found</div>
            {filtered.length === 0
              ? (
                <div className="empty-state">
                  <Inbox size={48} style={{ marginBottom: '16px', color: 'var(--text-dim)' }} />
                  <p>No courses match your search.</p>
                </div>
              )
              : (
                <div className="grid-3">
                  {filtered.map((c, i) => (
                    <div key={c.id} className="card course-card fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                      <div className="course-card-top">
                        <span className="course-icon" style={{ color: 'var(--primary-light)', display: 'inline-flex' }}>
                          <GraduationCap size={28} />
                        </span>
                        <span className="badge badge-purple">{c.department?.name || 'Dept'}</span>
                      </div>
                      <h3 className="course-name">{c.name}</h3>
                      <div className="course-spec">
                        <span className="spec-label">Specialization</span>
                        <span>{c.specialization}</span>
                      </div>
                      {c.department?.hod_name && (
                        <div className="course-hod">
                          <User size={15} style={{ color: 'var(--primary-light)', flexShrink: 0 }} />
                          <span>HoD: <strong>{c.department.hod_name}</strong></span>
                        </div>
                      )}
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
