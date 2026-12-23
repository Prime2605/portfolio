import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { InteractiveHoverButton } from './ui/InteractiveHoverButton'

// Gallery events (newest first). Images live in /public/assets/gallery/<folder>/<n>.jpg
const events = [
  {
    id: 'iitm-riscv',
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
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <div className="container" style={{ marginBottom: '20px' }}>
        <InteractiveHoverButton as={Link} to="/" className="glow-text">
          ← Back to Home
        </InteractiveHoverButton>
      </div>
      <h2 className="section-title glow-text" data-aos="fade-up">Gallery</h2>

      {events.map((event) => (
        <div key={event.id} className="gallery-branch neumorphic-card" data-aos="fade-up" data-aos-delay="100">
          <h3 className="glow-text branch-title">{event.title}</h3>
          <p className="branch-subtitle">{event.subtitle}</p>

          <div className="event-details">
            {event.details.map(([label, value]) => (
              <p key={label}><strong>{label}:</strong> {value}</p>
            ))}
          </div>

          <div className="gallery-grid">
            {Array.from({ length: event.count }, (_, i) => i + 1).map((num) => (
              <div key={num} className="gallery-item neumorphic-card-inset">
                <img
                  src={`/assets/gallery/${event.folder}/${num}.jpg`}
                  alt={`${event.alt} photo ${num}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default GalleryPage
