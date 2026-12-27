import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaChevronDown } from 'react-icons/fa'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  {
    label: 'Achievements',
    href: '/achievements',
    children: [
      { label: 'Courses', href: '/achievements/courses' },
      { label: 'Hackathons', href: '/achievements/hackathons' },
      { label: 'Quizzes', href: '/achievements/quizzes' },
      { label: 'Technical Events', href: '/achievements/technical-events' },
    ],
  },
  { label: 'Resume', href: '#resume' },
  { label: 'Other Documents', href: '#other-documents' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [achievementsOpen, setAchievementsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navItems
        .filter((item) => item.href.startsWith('#'))
        .map((item) => item.href.substring(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close desktop dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAchievementsOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setAchievementsOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // Auto-expand Achievements tree inside mobile drawer when on an achievements route
  useEffect(() => {
    if (location.pathname.startsWith('/achievements') || location.pathname.startsWith('/certifications')) {
      setAchievementsOpen(true)
    } else {
      setAchievementsOpen(false)
    }
  }, [location.pathname])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    setAchievementsOpen(false)
    if (href.startsWith('/')) {
      navigate(href)
      return
    }
    if (location.pathname !== '/') {
      navigate('/' + href)
    } else {
      const el = document.querySelector(href)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="navbar-inner">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavClick(e, '#home')}>
          {'module prime ();'}
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="menu-toggle"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => {
            if (item.children) {
              const isParentActive =
                location.pathname.startsWith('/achievements') ||
                location.pathname.startsWith('/certifications')
              return (
                <li
                  key={item.href}
                  ref={dropdownRef}
                  className={`nav-dropdown-item ${achievementsOpen ? 'open' : ''}`}
                  onMouseEnter={() => window.innerWidth > 768 && setAchievementsOpen(true)}
                  onMouseLeave={() => window.innerWidth > 768 && setAchievementsOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-dropdown-trigger ${isParentActive ? 'active' : ''}`}
                    aria-expanded={achievementsOpen}
                    onClick={() => setAchievementsOpen((prev) => !prev)}
                  >
                    <span>{item.label}</span>
                    <FaChevronDown className={`nav-chevron ${achievementsOpen ? 'rotated' : ''}`} />
                  </button>

                  <ul className={`nav-tree ${achievementsOpen ? 'open' : ''}`} role="menu">
                    {item.children.map((sub) => {
                      const isSubActive = location.pathname === sub.href
                      return (
                        <li key={sub.href} className="nav-tree-branch" role="none">
                          <Link
                            to={sub.href}
                            role="menuitem"
                            className={`nav-tree-link ${isSubActive ? 'active' : ''}`}
                            onClick={() => {
                              setMenuOpen(false)
                              setAchievementsOpen(false)
                            }}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              )
            }

            const isHash = item.href.startsWith('#')
            const isActive = isHash
              ? location.pathname === '/' && activeSection === item.href.substring(1)
              : location.pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={isActive ? 'active' : ''}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
