import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageBackBar } from './ui/BackButton'
import { ShareButton } from './ui/ShareButton'

// Gallery events arranged strictly in reverse-chronological timeline order (Newest -> Oldest).
const events = [
  {
    id: 'iitm-riscv',
    tabLabel: 'IITM RISC-V',
    timelineDate: 'Jul 2026',
    title: 'IIT Madras — RISC-V Symposium',
    subtitle: 'Dependable Computing: A RISC-V Perspective | 3rd DIR-V Symposium 2026',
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
    id: 'maven-silicon',
    tabLabel: 'Maven Silicon',
    timelineDate: 'Jul 2026',
    title: 'Maven Silicon, Chennai',
    subtitle: 'Building a Large-Scale Career in the AI-Powered Semiconductor Industry',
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
    id: 'iisc-comsol',
    tabLabel: 'IISc COMSOL 6.4',
    timelineDate: 'Jun 2026',
    title: 'IISc Bangalore — COMSOL 6.4',
    subtitle: 'Simulation-Driven Engineering with HPC, CUDA & AI',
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
    id: 'iist',
    tabLabel: 'IIST Hackorbital',
    timelineDate: 'Oct 2025',
    title: 'IIST Thiruvananthapuram',
    subtitle: 'Hackorbital Hackathon | Conscientia 2025',
    details: [
      ['Event', 'Annual Technical Fest of Indian Institute of Space Science and Technology'],
      ['Date', '16–19 October 2025'],
      ['Location', 'IIST, Thiruvananthapuram'],
      ['Team Name', 'Hack Pirates'],
      ['Team Members', 'Sudarsanam R, Santosh D'],
    ],
    folder: 'iist',
    count: 5,
    alt: 'IIST Hackathon',
  },
  {
    id: 'nsic-internship',
    tabLabel: 'NSIC Internship',
    timelineDate: 'Jul 2025',
    title: 'NSIC Chennai — Internship',
    subtitle: 'Industrial Based Embedded Systems with IoT (A Govt. of India Enterprise)',
    details: [
      ['Program', 'Industrial Based Embedded Systems with IoT (2 Weeks)'],
      ['Duration', '14–28 July 2025 (Issued: 28 July 2025)'],
      ['Centre', 'NSIC Technical Services Centre, Guindy Industrial Estate, Ekkaduthangal, Chennai – 600032'],
      ['Certificate No.', '053229 (Signed by Head of Training & Head of Centre)'],
      ['Focus Areas', 'Proteus 3D PCB Design, Circuit Soldering, Arduino & Ultrasonic IoT Interfacing'],
    ],
    folder: 'nsic-internship',
    count: 6,
    alt: 'NSIC Chennai Embedded Systems & IoT Internship',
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

      {/* Chronological Timeline Tabs (Newest -> Oldest) */}
      <div className="gallery-tabs gallery-timeline-tabs" role="tablist" aria-label="Gallery Timeline" data-aos="fade-up" data-aos-delay="50">
        {events.map((event) => {
          const isActive = event.id === activeEvent.id
          return (
            <Link
              key={event.id}
              to={`/gallery/${event.id}`}
              role="tab"
              aria-selected={isActive}
              className={`gallery-tab-btn gallery-timeline-tab ${isActive ? 'active' : ''}`}
            >
              <span className="gallery-tab-date">{event.timelineDate}</span>
              <span className="gallery-tab-label">{event.tabLabel}</span>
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
