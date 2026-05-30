import React from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import './Footer.css'

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <div className="brand-logo">CU</div>
          <div>
            <div className="footer-name">Chanakya University</div>
            <div className="footer-sub">Excellence in Education since 1990</div>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Explore</h4>
            <button onClick={() => onNavigate('courses')}>Courses</button>
            <button onClick={() => onNavigate('faculty')}>Faculty</button>
            <button onClick={() => onNavigate('hostel')}>Hostel</button>
            <button onClick={() => onNavigate('transport')}>Transport</button>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={15} style={{ color: 'var(--primary-light)', flexShrink: 0 }} />
              <span>Chanakya Nagar, Education City</span>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={15} style={{ color: 'var(--primary-light)', flexShrink: 0 }} />
              <span>+91 98765 43210</span>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={15} style={{ color: 'var(--primary-light)', flexShrink: 0 }} />
              <span>admissions@chanakya.edu.in</span>
            </span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Chanakya University. All rights reserved.</p>
      </div>
    </footer>
  )
}
