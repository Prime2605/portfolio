import React, { useState, useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import Documents from './components/Documents'
import ScrollCanvas from './components/ScrollCanvas'
import GalleryPage from './components/GalleryPage'
import { api } from './lib/api'
import { supabase } from './lib/supabase'
import Experience from './components/Experience'
import ProjectsPage from './components/ProjectsPage'
import CertificationsPage from './components/CertificationsPage'
import ExperiencePage from './components/ExperiencePage'
import { InteractiveHoverButton } from './components/ui/InteractiveHoverButton'
import { DocumentViewerModal } from './components/ui/DocumentViewerModal'
import { PageBackBar } from './components/ui/BackButton'

function AppContent() {
  const [loading, setLoading] = useState(true)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [portfolioData, setPortfolioData] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const cursorRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: false,
      offset: 50,
      delay: 0,
      mirror: true,
      disable: false,
    })

    // Try fetching from backend API, fallback to static data
    const fetchData = async () => {
      try {
        const data = await api.getAll()
        setPortfolioData(data)
      } catch (err) {
        console.log('Backend not available, using static data')
        setPortfolioData(null)
      }
    }

    fetchData()

    // Simulate loading for visual effect
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2200)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    AOS.refresh()

    // Scroll to section hash when loading completes
    if (!loading && location.hash) {
      setTimeout(() => {
        const el = document.querySelector(location.hash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }, [loading, location.hash])

  // Scroll to top when pathname changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <LoadingScreen loading={loading} />
      
      <div className="app-background" />
      {!location.pathname.startsWith('/gallery') && <ScrollCanvas />}

      <Navbar />
      <Routes>
        <Route path="/" element={
          <main>
            <Hero data={portfolioData?.profile} />
            <About data={portfolioData?.profile} />
            <Skills data={portfolioData?.skills} />
            <Experience data={portfolioData?.certifications} limit={3} />
            <Education data={portfolioData?.education} />
            <Projects data={portfolioData?.projects} limit={3} />
            <section className="section" id="resume" style={{ paddingTop: '80px' }}>
              <div className="section-header" data-aos="fade-right">
                <h2 className="section-title">Resume</h2>
              </div>
              <div className="container">
                <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '10px' }} data-aos="fade-up">
                  <InteractiveHoverButton type="button" onClick={() => setResumeOpen(true)} style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
                    View Resume
                  </InteractiveHoverButton>
                  <InteractiveHoverButton as="a" href="/Prime%20R%20S%20cv.pdf" download="Prime R S cv.pdf" style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
                    Download CV
                  </InteractiveHoverButton>
                </div>
              </div>
            </section>
            <DocumentViewerModal
              isOpen={resumeOpen}
              onClose={() => setResumeOpen(false)}
              title="Prime R S — Resume"
              url="/Prime%20R%20S%20cv.pdf"
              downloadName="Prime R S cv.pdf"
            />
            <div id="other-documents">
              <Documents />
            </div>
            <Contact data={portfolioData?.profile} />
            <div style={{ display: 'flex', justifyContent: 'center', padding: '0 0 80px 0' }}>
              <Link to="/gallery" className="btn-jelly btn-primary" style={{ padding: '16px 40px', fontSize: '1.2rem' }}>
                View Gallery
              </Link>
            </div>
          </main>
        } />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:eventId" element={<GalleryPage />} />
        <Route path="/projects" element={<ProjectsPage data={portfolioData?.projects} />} />
        <Route path="/documents" element={
          <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
            <PageBackBar to="/" label="Back to Home" />
            <Documents />
          </div>
        } />
        <Route path="/achievements" element={<CertificationsPage data={portfolioData?.certifications} />} />
        <Route path="/achievements/:topic" element={<CertificationsPage data={portfolioData?.certifications} />} />
        <Route path="/certifications" element={<CertificationsPage data={portfolioData?.certifications} />} />
        <Route path="/certifications/:topic" element={<CertificationsPage data={portfolioData?.certifications} />} />
        <Route path="/experience" element={<ExperiencePage data={portfolioData?.certifications} />} />
      </Routes>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
