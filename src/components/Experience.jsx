import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BackButton } from './ui/BackButton'
import { ShareButton } from './ui/ShareButton'
import { InteractiveHoverButton } from './ui/InteractiveHoverButton'
import { 
  FaAward, 
  FaTimes, 
  FaExpand, 
  FaExternalLinkAlt, 
  FaBriefcase, 
  FaCalendarAlt, 
  FaTag, 
  FaBrain, 
  FaGlobe, 
  FaLaptopCode, 
  FaMicrochip, 
  FaPlug
} from 'react-icons/fa'
import { SiGoogle } from 'react-icons/si'
import { certificationsData } from './Certifications'

const experienceIcons = {
  '🧠': <FaBrain />,
  '🌐': <FaGlobe />,
  '🖥️': <FaLaptopCode />,
  '🖲️': <FaMicrochip />,
  '🔌': <FaPlug />,
  '💼': <FaBriefcase />,
}

const getExperienceIcon = (emoji) => {
  return experienceIcons[emoji] || <FaBriefcase />
}

const Experience = ({ data, limit }) => {
  const allData = data || certificationsData
  // Filter for Workshops and Internships
  const experienceData = allData.filter(cert => cert.category === 'Workshops' || cert.category === 'Internships')

  const [activeTab, setActiveTab] = useState('Internships') // Default category
  const [activeSubTab, setActiveSubTab] = useState('Software') // Default workshops subcategory to Software
  const [activeCertificate, setActiveCertificate] = useState(null)
  const [fullScreenImgSrc, setFullScreenImgSrc] = useState(null)

  useEffect(() => {
    const certId = new URLSearchParams(window.location.search).get('cert')
    if (!certId) return
    const found = experienceData.find((c) => c.id === certId)
    if (found) {
      setActiveTab(found.category)
      if (found.category === 'Workshops' && found.subCategory) {
        setActiveSubTab(found.subCategory)
      }
      setActiveCertificate(found)
    }
  }, [allData])

  const tabs = ['Internships', 'Workshops']
  const filteredExps = experienceData.filter(cert => {
    if (cert.category !== activeTab) return false
    if (activeTab === 'Workshops') {
      return cert.subCategory === activeSubTab
    }
    return true
  })

  const displayedExps = limit ? filteredExps.slice(0, limit) : filteredExps

  // Lock body scroll when modal is open + close with Escape key
  useEffect(() => {
    if (!activeCertificate) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (fullScreenImgSrc) setFullScreenImgSrc(null)
      else setActiveCertificate(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeCertificate, fullScreenImgSrc])

  return (
    <section className="section" id="experience">
      <div className="section-header" data-aos="fade-right">
        <h2 className="section-title">Experience</h2>
      </div>
      <div className="container">

        {/* 1. Category Buttons */}
        <div className="cert-filters" data-aos="fade-up" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '26px', flexWrap: 'wrap' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              type="button"
              onClick={() => { setActiveTab(tab); setActiveSubTab('Software'); }}
              className={`neo-tab-btn ${activeTab === tab ? 'active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 1.5. Workshops Sub-Filters */}
        {activeTab === 'Workshops' && (
          <div className="cert-subfilters" data-aos="fade-up" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
            {['Software', 'VLSI'].map(subTab => (
              <button
                key={subTab}
                type="button"
                onClick={() => setActiveSubTab(subTab)}
                className={`neo-subtab-btn ${activeSubTab === subTab ? 'active' : ''}`}
              >
                {subTab}
              </button>
            ))}
          </div>
        )}

        {/* 2. Grid of Experience Cards */}
        <div className="cert-grid" data-aos="fade-up" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '26px',
          width: '100%',
          marginBottom: limit ? '0px' : '40px'
        }}>
          {displayedExps.length > 0 ? displayedExps.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setActiveCertificate(cert)}
              className="cert-card neo-card-interactive"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                <span className="card-lead-icon">{getExperienceIcon(cert.emoji)}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="neo-pill-light">
                    {cert.date}
                  </span>
                  <ShareButton
                    title={cert.event}
                    text={`${cert.title} — ${cert.issuer} (${cert.date})`}
                    url={`/experience?cert=${encodeURIComponent(cert.id)}`}
                  />
                </div>
              </div>

              <h3 className="neo-card-title">
                {cert.event}
              </h3>

              <div className="neo-issuer-row">
                <span className="neo-dot-indicator" />
                <span className="neo-issuer-name">{cert.issuer}</span>
              </div>

              <p style={{
                fontSize: '0.98rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                display: '-webkit-box',
                WebkitLineClamp: limit ? 2 : 'none',
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                marginBottom: '22px',
                position: 'relative',
                zIndex: 1,
                fontWeight: '500'
              }}>
                {cert.description}
              </p>

              <div style={{
                marginTop: 'auto',
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                position: 'relative',
                zIndex: 1
              }}>
                {(cert.tags || []).slice(0, 2).map((tag, tIdx) => (
                  <span key={tIdx} className="neo-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-tertiary)' }}>
              No experience entries in this category.
            </div>
          )}
        </div>

        {limit && filteredExps.length > limit && (
          <div className="section-footer" style={{ textAlign: 'center', marginTop: '30px' }} data-aos="fade-up">
            <InteractiveHoverButton as={Link} to="/experience">
              See All Experience
            </InteractiveHoverButton>
          </div>
        )}
      </div>

      {/* Detail Popup Modal */}
      {activeCertificate && (
        <div
          className="neo-modal-backdrop"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="cert-detailed-view neo-modal-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-topbar">
              <BackButton onClick={() => setActiveCertificate(null)} label="Back" />
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShareButton
                  variant="pill"
                  label="Share"
                  title={activeCertificate.event}
                  text={`${activeCertificate.title} — ${activeCertificate.issuer} (${activeCertificate.date})`}
                  url={`/experience?cert=${encodeURIComponent(activeCertificate.id)}`}
                />
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="card-lead-icon" style={{ fontSize: '3rem', marginBottom: '15px' }}>{getExperienceIcon(activeCertificate.emoji)}</span>
                <h3 style={{ fontSize: '1.9rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '10px' }}>
                  {activeCertificate.event}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <span className="neo-dot-indicator" />
                  <span style={{ fontSize: '1.15rem', color: 'var(--text-primary)', fontWeight: '700' }}>{activeCertificate.issuer}</span>
                  {activeCertificate.subIssuer && (
                    <span style={{ fontSize: '1rem', color: 'var(--text-tertiary)' }}>• {activeCertificate.subIssuer}</span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '25px' }}>
                  <span className="neo-pill-dark" style={{ gap: '6px' }}>
                    <FaCalendarAlt /> {activeCertificate.date}
                  </span>
                  <span className="neo-pill-light" style={{ gap: '6px' }}>
                    <FaTag /> {activeCertificate.category}
                  </span>
                </div>

                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '30px', fontWeight: '500' }}>
                  {activeCertificate.description}
                </p>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                  {(activeCertificate.tags || []).map((tag, idx) => (
                    <span key={idx} className="neo-tag" style={{ padding: '7px 14px', fontSize: '0.85rem' }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {(activeCertificate.documents || (activeCertificate.driveId ? [{ label: activeCertificate.title || activeCertificate.event, url: activeCertificate.driveImageUrl }] : [])).length > 0 && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: activeCertificate.documents && activeCertificate.documents.length > 1
                    ? 'repeat(auto-fit, minmax(260px, 1fr))'
                    : '1fr',
                  gap: '18px'
                }}>
                  {(activeCertificate.documents || [{ label: '', url: activeCertificate.driveImageUrl }]).map((doc, dIdx) => (
                    <div key={dIdx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {doc.label && (
                        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>
                          {doc.label}
                        </span>
                      )}
                      <div
                        className="neo-modal-image-frame"
                        onClick={() => setFullScreenImgSrc(doc.url)}
                        style={{
                          width: '100%',
                          aspectRatio: activeCertificate.documents ? '0.75' : '1.414',
                          cursor: 'zoom-in',
                          position: 'relative'
                        }}
                      >
                        <img
                          src={doc.url}
                          alt={doc.label || activeCertificate.event}
                          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                        <div className="neo-expand-badge" style={{ position: 'absolute', right: '15px', bottom: '15px' }}>
                          <FaExpand />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Image Overlay */}
      {fullScreenImgSrc && activeCertificate && (
        <div
          className="neo-fullscreen-overlay"
          onClick={() => setFullScreenImgSrc(null)}
        >
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => setFullScreenImgSrc(null)}
            aria-label="Close fullscreen image"
            style={{ position: 'absolute', top: '20px', right: '20px' }}
          >
            <FaTimes />
          </button>
          <img
            src={fullScreenImgSrc}
            alt={activeCertificate.event}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '12px' }}
          />
        </div>
      )}
    </section>
  )
}

export default Experience
