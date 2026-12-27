import React, { useState } from 'react'
import { FaFilePdf, FaFileAlt } from 'react-icons/fa'
import { InteractiveHoverButton } from './ui/InteractiveHoverButton'
import { DocumentViewerModal } from './ui/DocumentViewerModal'

const Documents = () => {
  const [viewerOpen, setViewerOpen] = useState(false)

  return (
    <section className="section" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
      <div className="section-header" data-aos="fade-right">
        <h2 className="section-title">Other Documents</h2>
      </div>
      <div className="container">

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px',
          marginTop: '40px'
        }}>
          {/* Card 1: Academic Transcript */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="document-card"
          >
            <div>
              <div className="doc-icon-well">
                <FaFilePdf />
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '12px' }}>
                Academic Transcript
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px' }}>
                Comprehensive transcript record containing verified semester-wise academic grades for both secondary education (schooling) and college degree (B.E. ECE).
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <InteractiveHoverButton
                type="button"
                onClick={() => setViewerOpen(true)}
                style={{ flex: 1 }}
              >
                View Document
              </InteractiveHoverButton>
              <InteractiveHoverButton
                as="a"
                href="/Transcript.pdf"
                download="Prime_RS_Transcript.pdf"
                style={{ flex: 1 }}
              >
                Download
              </InteractiveHoverButton>
            </div>
          </div>

          <DocumentViewerModal
            isOpen={viewerOpen}
            onClose={() => setViewerOpen(false)}
            title="Academic Transcript"
            url="/Transcript.pdf"
            downloadName="Prime_RS_Transcript.pdf"
          />

          {/* Card 2: Bio Data */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="document-card"
          >
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '28px'
              }}>
                <div className="doc-icon-well doc-icon-well-dark" style={{ marginBottom: 0 }}>
                  <FaFileAlt />
                </div>
                <span className="neo-badge-dark">
                  Coming Soon
                </span>
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '12px' }}>
                Personal Bio Data
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px' }}>
                Official personal profile containing detailed background information, personal details, contact data, and key career objectives.
              </p>
            </div>

            <div>
              <InteractiveHoverButton disabled style={{ width: '100%', opacity: 0.5, cursor: 'not-allowed' }}>
                Uploading Soon
              </InteractiveHoverButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Documents
