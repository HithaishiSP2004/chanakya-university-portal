import React, { useState, useEffect } from 'react'
import { Users, BookOpen, Building, GraduationCap, UserX } from 'lucide-react'
import './PageStyles.css'

const API = '/api'

export default function FacultyPage() {
  const [courses, setCourses]   = useState([])
  const [selected, setSelected] = useState('')
  const [faculty, setFaculty]   = useState([])
  const [loading, setLoading]   = useState(false)
  const [coursesLoading, setCoursesLoading] = useState(true)
  const [error, setError]       = useState('')

  useEffect(() => {
    fetch(`${API}/courses/`)
      .then(r => r.json())
      .then(data => { setCourses(data); setCoursesLoading(false) })
      .catch(() => setCoursesLoading(false))
  }, [])

  const handleCourseChange = async (courseId) => {
    setSelected(courseId)
    if (!courseId) { setFaculty([]); return }
    setLoading(true); setError(''); setFaculty([])
    try {
      const res = await fetch(`${API}/faculty/${courseId}/`)
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setFaculty(data)
    } catch {
      setError('Could not load faculty. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }

  const selectedCourse = courses.find(c => String(c.id) === String(selected))

  const designations = ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer']
  const getDesigColor = desig => {
    if (desig?.includes('Associate'))  return 'badge-amber'
    if (desig?.includes('Assistant'))  return 'badge-green'
    if (desig?.includes('Professor'))  return 'badge-purple'
    return 'badge-purple'
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header fade-in">
          <div className="badge badge-amber" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Users size={13} />
            Academic Staff
          </div>
          <h1>Faculty Directory</h1>
          <p>Select a course to view its assigned faculty members</p>
        </div>

        {/* Course selector */}
        <div className="faculty-selector fade-in">
          <label htmlFor="faculty-course-select" className="selector-label">Select a Course</label>
          <select
            id="faculty-course-select"
            className="form-control"
            style={{ maxWidth: '500px' }}
            value={selected}
            onChange={e => handleCourseChange(e.target.value)}
            disabled={coursesLoading}
          >
            <option value="">-- Choose a course to view faculty --</option>
            {courses.map(c => (
              <option key={c.id} value={c.id}>{c.name} – {c.specialization}</option>
            ))}
          </select>
        </div>

        {selectedCourse && (
          <div className="selected-course-info fade-in">
            <span className="badge badge-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <BookOpen size={13} />
              {selectedCourse.name}
            </span>
            <span className="badge badge-amber" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Building size={13} />
              {selectedCourse.department?.name}
            </span>
          </div>
        )}

        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}
        {error   && <div className="error-box">{error}</div>}

        {!loading && !error && faculty.length === 0 && selected && (
          <div className="empty-state">
            <UserX size={48} style={{ marginBottom: '16px', color: 'var(--text-dim)' }} />
            <p>No faculty found for this course.</p>
          </div>
        )}
        {!loading && !error && !selected && (
          <div className="placeholder-state">
            <div className="placeholder-icon" style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px', color: 'var(--text-dim)' }}>
              <GraduationCap size={64} strokeWidth={1.5} />
            </div>
            <h3>Choose a Course Above</h3>
            <p>Faculty members will appear here once you select a course</p>
          </div>
        )}

        {!loading && faculty.length > 0 && (
          <>
            <div className="result-count">{faculty.length} faculty member{faculty.length !== 1 ? 's' : ''}</div>
            <div className="grid-3">
              {faculty.map((f, i) => (
                <div key={f.id} className="card faculty-card fade-in" style={{ animationDelay: `${i * 0.07}s` }}>
                  <div className="faculty-avatar">
                    {f.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="faculty-name">{f.name}</h3>
                  <span className={`badge ${getDesigColor(f.designation)}`}>{f.designation}</span>
                  <div className="faculty-dept" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    <Building size={14} style={{ color: 'var(--primary-light)', flexShrink: 0 }} />
                    <span>{f.department?.name || 'Department'}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
