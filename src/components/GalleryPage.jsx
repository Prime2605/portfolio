import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageBackBar } from './ui/BackButton'
import { ShareButton } from './ui/ShareButton'

// Gallery events. Each event has its own tab & dedicated route (/gallery/:eventId).
const events = [
  {
    id: 'iisc-comsol',
    tabLabel: 'IISc COMSOL 6.4 Workshop',
    title: 'Indian Institute of Science (IISc), Bangalore',
    subtitle: 'COMSOL Multiphysics 6.4: Simulation-Driven Engineering with HPC, CUDA & AI',
    details: [
      ['Workshop', 'COMSOL Multiphysics 6.4: Simulation-Driven Engineering with HPC, CUDA & AI'],
      ['Date', '19 June 2026'],
      ['Venue', 'Indian Institute of Science (IISc), Bangalore'],
      ['Organised by', 'IISc Bangalore & COMSOL (via Unstop)'],
      ['Focus Areas', 'Direct/Iterative Solvers, NVIDIA cuDSS Solver & Lumped Battery Simulation'],
    ],
    folder: 'iisc-comsol',
    count: 5,
    alt: 'COMSOL Multiphysics 6.4 Workshop at IISc Bangalore',
  },
  {
    id: 'maven-silicon',
    tabLabel: 'Maven Silicon Chennai Workshop',
    title: 'Maven Silicon, Chennai',
    subtitle: 'Free Offline Workshop — Building a Large-Scale Career in the AI-Powered Semiconductor Industry',
    details: [
      ['Workshop', 'Building a Large-Scale Career in the AI-Powered Semiconductor Industry'],
      ['Date', '25 July 2026'],
      ['Venue', 'Maven Silicon, Adyar, Chennai, Tamil Nadu'],
      ['Organised by', 'Maven Silicon Softech Pvt. Ltd. (Sivakumar PR, Founder & CEO)'],
      ['Focus Areas', 'VLSI Design, Smartphone SoC Architecture & AI-Powered Semiconductors'],
    ],
    folder: 'maven-silicon',
    count: 5,
    alt: 'Maven Silicon Chennai VLSI Workshop',
  },
  {
    id: 'iitm-riscv',
    tabLabel: 'IIT Madras Workshop',
    title: 'IIT Madras',
    subtitle: 'RISC-V Workshop | 3rd Digital India RISC-V (DIR-V) Symposium 2026',
    details: [
      ['Workshop', 'Dependable Computing: A RISC-V Perspective'],
      ['Date', '31 July 2026'],
      ['Venue', 'Indian Institute of Technology Madras, Chennai'],
      ['Organized by', 'NXP Semiconductors & Vyoma Systems'],
      ['Participation', 'Individual Participant'],
    ],
    folder: 'iitm-riscv',
    count: 7,
    alt: 'RISC-V Workshop at IIT Madras',
  },
  {
    id: 'iist',
    tabLabel: 'IIST Trivandrum',
    title: 'IIST Thiruvananthapuram',
    subtitle: 'Hackorbital Hackathon | Organized by Conscientia 2025',
    details: [
      ['Event', 'Annual Technical Fest of Indian Institute of Space Science and Technology'],
      ['Date', '16-19 October 2025'],
      ['Location', 'IIST, Thiruvananthapuram'],
      ['Team Name', 'Hack Pirates'],
      ['Team Members', 'Sudarsanam R, Santosh D'],
    ],
    folder: 'iist',
    count: 5,
    alt: 'IIST Hackathon',
  },
]

const GalleryPage = () => {
  const { eventId } = useParams()
  const activeEvent = events.find((e) => e.id === eventId) || events[0]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [activeEvent.id])

  return (
    <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <PageBackBar to="/" label="Back to Home" />
      <div className="section-header" data-aos="fade-right">
        <h2 className="section-title">Gallery</h2>
      </div>

      {/* Separate Page Tabs for each event */}
      <div className="gallery-tabs" role="tablist" aria-label="Gallery Events" data-aos="fade-up" data-aos-delay="50">
        {events.map((event) => {
          const isActive = event.id === activeEvent.id
          return (
            <Link
              key={event.id}
              to={`/gallery/${event.id}`}
              role="tab"
              aria-selected={isActive}
              className={`gallery-tab-btn ${isActive ? 'active' : ''}`}
            >
              {event.tabLabel}
            </Link>
          )
        })}
      </div>

      {/* Active Event Page Content */}
      <div key={activeEvent.id} className="gallery-branch neumorphic-card" data-aos="fade-up" data-aos-delay="100">
        <div className="gallery-branch-actions">
          <ShareButton
            variant="pill"
            label="Share Event"
            title={`${activeEvent.title} — ${activeEvent.tabLabel}`}
            text={activeEvent.subtitle}
            url={`/gallery/${activeEvent.id}`}
          />
        </div>

        <h3 className="glow-text branch-title">{activeEvent.title}</h3>
        <p className="branch-subtitle">{activeEvent.subtitle}</p>

        <div className="event-details">
          {activeEvent.details.map(([label, value]) => (
            <p key={label}><strong>{label}:</strong> {value}</p>
          ))}
        </div>

        <div className="gallery-grid">
          {Array.from({ length: activeEvent.count }, (_, i) => i + 1).map((num) => (
            <div key={num} className="gallery-item neumorphic-card-inset">
              <img
                src={`/assets/gallery/${activeEvent.folder}/${num}.jpg`}
                alt={`${activeEvent.alt} photo ${num}`}
                loading="lazy"
              />
              <div className="gallery-item-share">
                <ShareButton
                  title={`${activeEvent.title} — Photo ${num}`}
                  text={activeEvent.subtitle}
                  url={`/assets/gallery/${activeEvent.folder}/${num}.jpg`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GalleryPage
