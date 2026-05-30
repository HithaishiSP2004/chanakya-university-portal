import React, { useState, useEffect } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import './RegistrationPopup.css'

const API = '/api'

export default function RegistrationPopup({ onClose, onSuccess }) {
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({
    student_name: '', email: '', phone: '',
    course_interested: '', consent: false
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  useEffect(() => {
    fetch(`${API}/courses/`)
      .then(r => r.json())
      .then(setCourses)
      .catch(() => {})
  }, [])

  const validate = () => {
    const e = {}
    if (!form.student_name.trim())       e.student_name     = 'Name is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email           = 'Valid email required'
    if (!/^\d{10}$/.test(form.phone))     e.phone           = '10-digit phone required'
    if (!form.course_interested)          e.course_interested = 'Please select a course'
    if (!form.consent)                    e.consent          = 'You must agree to be contacted'
    return e
  }

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitting(true); setServerError('')
    try {
      const res = await fetch(`${API}/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_name:      form.student_name,
          email:             form.email,
          phone:             form.phone,
          course_interested: Number(form.course_interested),
          consent:           form.consent,
        })
      })
      if (res.ok) {
        setSubmitted(true)
        setTimeout(onSuccess, 2200)
      } else {
        const data = await res.json()
        setServerError(JSON.stringify(data))
      }
    } catch {
      setServerError('Cannot reach server. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="popup" role="dialog" aria-modal="true" aria-label="Inquiry Registration">
        {submitted ? (
          <div className="popup-success fade-in" style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div className="success-icon" style={{ color: '#6ee7b7', display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <CheckCircle2 size={56} />
            </div>
            <h2>You're Registered!</h2>
            <p>Thank you, <strong>{form.student_name}</strong>! Our admissions team will contact you shortly.</p>
          </div>
        ) : (
          <>
            <div className="popup-header">
              <div>
                <div className="popup-badge badge badge-purple">Quick Inquiry</div>
                <h2 className="popup-title">Start Your Journey</h2>
                <p className="popup-subtitle">Register to explore Chanakya University</p>
              </div>
              <button className="popup-close" onClick={onClose} aria-label="Close">✕</button>
            </div>

            {serverError && <div className="error-box" style={{marginBottom:'16px'}}>{serverError}</div>}

            <form onSubmit={handleSubmit} className="popup-form" noValidate id="inquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-name">Full Name</label>
                  <input
                    id="reg-name" name="student_name" type="text"
                    className={`form-control ${errors.student_name ? 'input-error' : ''}`}
                    placeholder="e.g. Priya Sharma"
                    value={form.student_name} onChange={handleChange}
                  />
                  {errors.student_name && <span className="field-error">{errors.student_name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="reg-email">Email Address</label>
                  <input
                    id="reg-email" name="email" type="email"
                    className={`form-control ${errors.email ? 'input-error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email} onChange={handleChange}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-phone">Phone Number</label>
                  <input
                    id="reg-phone" name="phone" type="tel"
                    className={`form-control ${errors.phone ? 'input-error' : ''}`}
                    placeholder="10-digit mobile"
                    value={form.phone} onChange={handleChange}
                    maxLength={10}
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="reg-course">Course Interested In</label>
                  <select
                    id="reg-course" name="course_interested"
                    className={`form-control ${errors.course_interested ? 'input-error' : ''}`}
                    value={form.course_interested} onChange={handleChange}
                  >
                    <option value="">-- Select a course --</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.name} – {c.specialization}</option>
                    ))}
                  </select>
                  {errors.course_interested && <span className="field-error">{errors.course_interested}</span>}
                </div>
              </div>
              <label className="checkbox-group">
                <input
                  type="checkbox" name="consent"
                  checked={form.consent} onChange={handleChange}
                />
                <span>I consent to Chanakya University contacting me via email/phone with admission-related information.</span>
              </label>
              {errors.consent && <span className="field-error">{errors.consent}</span>}

              <div className="popup-actions">
                <button type="button" className="btn btn-outline" onClick={onClose}>Maybe Later</button>
                <button
                  type="submit" className="btn btn-primary" id="submit-inquiry-btn"
                  disabled={submitting}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                      <span>Submitting…</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
