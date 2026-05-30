import React, { useEffect, useState, useRef } from 'react'
import { BookOpen, Users, Home, Bus, ArrowRight, Sparkles, GraduationCap } from 'lucide-react'
import './HomePage.css'

const features = [
  { icon: BookOpen, title: 'UG & PG Courses', desc: 'Explore BTech, MBA, MCA and more across multiple specializations.', color: '#a78bfa' },
  { icon: Users, title: 'Expert Faculty',  desc: 'Learn from experienced professors and industry professionals.', color: '#0891b2' },
  { icon: Home, title: 'Hostel Facility',  desc: 'Comfortable single, double, and triple-sharing accommodation.', color: '#059669' },
  { icon: Bus, title: 'Transport Routes', desc: 'Extensive bus network covering major city routes with limited seats.', color: '#d97706' },
]

/* Animated counter hook */
function useCountUp(target, duration = 1200, start = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start || target === 0) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, start, duration])
  return value
}

function StatItem({ value, label, loading, animate }) {
  const count = useCountUp(value, 1200, animate && !loading)
  return (
    <div className="stat-item">
      <div className="stat-value">
        {loading ? <span className="stat-skeleton" /> : <>{animate ? count : value}{value > 0 ? '+' : ''}</>}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function HomePage({ onNavigate }) {
  const [stats, setStats] = useState({ courses: 0, faculty: 0, hostel_rooms: 0, bus_routes: 0 })
  const [loading, setLoading] = useState(true)
  const [animate, setAnimate] = useState(false)
  const statsRef = useRef(null)

  /* Fetch real stats from Django API */
  useEffect(() => {
    fetch('/api/stats/')
      .then(r => r.json())
      .then(data => {
        setStats(data)
        setLoading(false)
      })
      .catch(() => {
        /* Fallback — hide + so we don't show misleading numbers */
        setStats({ courses: 0, faculty: 0, hostel_rooms: 0, bus_routes: 0 })
        setLoading(false)
      })
  }, [])

  /* Trigger count-up when stats bar scrolls into view */
  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="home-page">

      {/* ── Hero with campus background ── */}
      <section className="hero hero-campus">
        {/* Layered background: photo → dark fade → purple tint */}
        <div className="hero-bg-img" />
        <div className="hero-bg-overlay" />

        <div className="hero-content fade-in">
          <div className="badge badge-purple" style={{ marginBottom: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={13} />
            Admissions Open 2025–26
          </div>
          <h1>
            Shape Your Future at<br />
            <span className="gradient-text">Chanakya University</span>
          </h1>
          <p>
            A premier institution offering world-class education across engineering,
            management and technology with state-of-the-art facilities.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary" id="hero-explore-btn" onClick={() => onNavigate('courses')}>
              <GraduationCap size={18} />
              Explore Courses
            </button>
            <button className="btn btn-outline" id="hero-hostel-btn" onClick={() => onNavigate('hostel')}>
              <Home size={18} />
              View Facilities
            </button>
          </div>
        </div>

        {/* Decorative rings (subtler over photo) */}
        <div className="hero-ring ring-1" />
        <div className="hero-ring ring-2" />
        <div className="hero-ring ring-3" />
      </section>

      {/* ── Stats — real numbers from DB ── */}
      <div className="container" ref={statsRef}>
        <div className="stats-bar">
          <StatItem value={stats.courses}     label="Courses Offered"  loading={loading} animate={animate} />
          <StatItem value={stats.faculty}     label="Expert Faculty"   loading={loading} animate={animate} />
          <StatItem value={stats.hostel_rooms}label="Hostel Rooms"     loading={loading} animate={animate} />
          <StatItem value={stats.bus_routes}  label="Bus Routes"       loading={loading} animate={animate} />
        </div>
      </div>

      {/* ── Features ── */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Everything You Need to Know</h2>
            <p>Explore all the information about Chanakya University before you join us</p>
            <div className="divider" />
          </div>
          <div className="grid-2">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div
                  key={i}
                  className="card feature-card fade-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="feature-icon" style={{ color: f.color }}>
                    <Icon size={32} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3>{f.title}</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '6px', lineHeight: '1.6' }}>{f.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Quick nav cards ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading">
            <h2>Quick Navigation</h2>
            <p>Jump directly to what you're looking for</p>
            <div className="divider" />
          </div>
          <div className="grid-3">
            {[
              { page: 'courses',   icon: BookOpen, label: 'View All Courses',  color: '#7c3aed' },
              { page: 'faculty',   icon: Users, label: 'Meet Our Faculty',  color: '#0891b2' },
              { page: 'hostel',    icon: Home, label: 'Hostel Facilities',  color: '#059669' },
              { page: 'transport', icon: Bus, label: 'Transport Routes',   color: '#d97706' },
            ].map(nav => {
              const Icon = nav.icon
              return (
                <button
                  key={nav.page}
                  className="card nav-card"
                  id={`nav-${nav.page}-btn`}
                  onClick={() => onNavigate(nav.page)}
                >
                  <div className="nav-card-icon" style={{ background: `${nav.color}22`, color: nav.color }}>
                    <Icon size={20} />
                  </div>
                  <span>{nav.label}</span>
                  <span className="nav-arrow">
                    <ArrowRight size={16} />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
