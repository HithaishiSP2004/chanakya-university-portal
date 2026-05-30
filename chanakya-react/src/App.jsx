import React, { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import RegistrationPopup from './components/RegistrationPopup.jsx'
import HomePage from './pages/HomePage.jsx'
import CoursesPage from './pages/CoursesPage.jsx'
import FacultyPage from './pages/FacultyPage.jsx'
import HostelPage from './pages/HostelPage.jsx'
import TransportPage from './pages/TransportPage.jsx'

const PAGES = ['home', 'courses', 'faculty', 'hostel', 'transport']

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [showPopup, setShowPopup] = useState(false)

  // Show registration popup on first load after 1.5s
  useEffect(() => {
    const hasRegistered = sessionStorage.getItem('cu_registered')
    if (!hasRegistered) {
      const t = setTimeout(() => setShowPopup(true), 1500)
      return () => clearTimeout(t)
    }
  }, [])

  const handleRegistered = () => {
    sessionStorage.setItem('cu_registered', 'true')
    setShowPopup(false)
  }

  const renderPage = () => {
    switch (activePage) {
      case 'home':      return <HomePage onNavigate={setActivePage} />
      case 'courses':   return <CoursesPage />
      case 'faculty':   return <FacultyPage />
      case 'hostel':    return <HostelPage />
      case 'transport': return <TransportPage />
      default:          return <HomePage onNavigate={setActivePage} />
    }
  }

  return (
    <>
      {showPopup && (
        <RegistrationPopup
          onClose={() => setShowPopup(false)}
          onSuccess={handleRegistered}
        />
      )}
      <Header activePage={activePage} onNavigate={setActivePage} onRegister={() => setShowPopup(true)} />
      <main>{renderPage()}</main>
      <Footer onNavigate={setActivePage} />
    </>
  )
}
