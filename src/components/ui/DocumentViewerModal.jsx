import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { FaTimes, FaDownload, FaExternalLinkAlt } from 'react-icons/fa'
import { BackButton } from './BackButton'
import primeBrushImg from '../../assets/brand/prime-brush.png'

/**
 * In-app Neoglass Document Viewer with dedicated Brush-Prime loading screen
 * shown during the PDF load delay.
 */
export const DocumentViewerModal = ({ isOpen, onClose, title, url, downloadName }) => {
  const [minDelayDone, setMinDelayDone] = useState(false)
  const [frameLoaded, setFrameLoaded] = useState(false)

  useEffect(() => {
    if (!isOpen || !url) return

    setMinDelayDone(false)
    setFrameLoaded(false)
    document.body.style.overflow = 'hidden'

    const minTimer = setTimeout(() => setMinDelayDone(true), 1200)
    // Safety fallback in case a browser's built-in PDF viewer omits iframe onLoad
    const maxTimer = setTimeout(() => setFrameLoaded(true), 3500)

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      clearTimeout(minTimer)
      clearTimeout(maxTimer)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, url, onClose])

  if (!isOpen) return null

  const isReady = minDelayDone && frameLoaded

  return createPortal(
    <div
      className="neo-modal-backdrop doc-viewer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="doc-viewer-modal neo-modal-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-topbar doc-viewer-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <BackButton onClick={onClose} label="Back" />
            <span className="doc-viewer-title">{title}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="share-trigger-btn share-trigger-pill"
              title="Open in New Tab"
            >
              <FaExternalLinkAlt />
              <span className="doc-action-label">New Tab</span>
            </a>
            <a
              href={url}
              download={downloadName || `${title}.pdf`}
              className="doc-download-pill"
              title="Download PDF"
            >
              <FaDownload />
              <span className="doc-action-label">Download</span>
            </a>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close document viewer"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        <div className="doc-viewer-body" style={{ position: 'relative' }}>
          <iframe
            src={url}
            title={title}
            className="doc-viewer-frame"
            onLoad={() => setFrameLoaded(true)}
            style={{ opacity: isReady ? 1 : 0, transition: 'opacity 0.35s ease' }}
          />

          {!isReady && (
            <div
              className="doc-loader-stage"
              role="status"
              aria-live="polite"
              style={{ position: 'absolute', inset: 0, zIndex: 2 }}
            >
              <div className="doc-loader-card">
                <div className="doc-loader-logo-wrap">
                  <img
                    src={primeBrushImg}
                    alt="Prime"
                    className="doc-loader-brush-img"
                  />
                </div>
                <div className="doc-loader-bar">
                  <div className="doc-loader-bar-fill" />
                </div>
                <div className="doc-loader-caption">Opening {title}...</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default DocumentViewerModal
