import React, { useState } from 'react'
import { Home, BookOpen, Users, Bed, Bus } from 'lucide-react'
import './Header.css'

const navItems = [
  { id: 'home',      label: 'Home',      icon: Home },
  { id: 'courses',   label: 'Courses',   icon: BookOpen },
  { id: 'faculty',   label: 'Faculty',   icon: Users },
  { id: 'hostel',    label: 'Hostel',    icon: Bed },
  { id: 'transport', label: 'Transport', icon: Bus },
]

export default function Header({ activePage, onNavigate, onRegister }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-inner container">
        {/* Brand */}
        <button className="brand" onClick={() => { onNavigate('home'); setMenuOpen(false) }}>
          <div className="brand-logo">CU</div>
          <div className="brand-text">
            <span className="brand-name">Chanakya University</span>
            <span className="brand-tagline">Excellence in Education</span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="nav-desktop">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Icon size={15} className="nav-icon" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* CTA + burger */}
        <div className="header-right">
          <button className="btn btn-primary" id="header-register-btn" onClick={onRegister}>
            Register Inquiry
          </button>
          <button
            className={`burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="nav-mobile">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-link-mobile ${activePage === item.id ? 'active' : ''}`}
                onClick={() => { onNavigate(item.id); setMenuOpen(false) }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Icon size={16} /> <span>{item.label}</span>
              </button>
            )
          })}
          <button className="btn btn-primary" style={{marginTop:'8px'}} onClick={() => { onRegister(); setMenuOpen(false) }}>
            Register Inquiry
          </button>
        </nav>
      )}
    </header>
  )
}
