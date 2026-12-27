import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  FaShareAlt,
  FaWhatsapp,
  FaLinkedinIn,
  FaTelegramPlane,
  FaFacebookF,
  FaEnvelope,
  FaLink,
  FaCheck,
  FaTimes,
} from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const ShareModal = ({ isOpen, onClose, title, text, url }) => {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    setCopied(false)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(text ? `${title} — ${text}` : title)
  const encodedSubject = encodeURIComponent(title)
  const encodedBody = encodeURIComponent(`${text ? `${text}\n\n` : ''}${url}`)

  const apps = [
    {
      name: 'WhatsApp',
      icon: <FaWhatsapp />,
      color: '#25D366',
      href: `https://wa.me/?text=${encodeURIComponent(`${title}${text ? ` — ${text}` : ''}\n${url}`)}`,
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedinIn />,
      color: '#0A66C2',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: 'X',
      icon: <FaXTwitter />,
      color: '#f8fafc',
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      name: 'Telegram',
      icon: <FaTelegramPlane />,
      color: '#26A5E4',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
    },
    {
      name: 'Facebook',
      icon: <FaFacebookF />,
      color: '#1877F2',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: 'Email',
      icon: <FaEnvelope />,
      color: '#f59e0b',
      href: `mailto:?subject=${encodedSubject}&body=${encodedBody}`,
    },
  ]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const input = document.createElement('input')
      input.value = url
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return createPortal(
    <div
      className="share-modal-backdrop"
      onClick={(e) => {
        e.stopPropagation()
        onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Share ${title}`}
    >
      <div className="share-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="share-modal-header">
          <div>
            <span className="share-modal-eyebrow">Share via</span>
            <h4 className="share-modal-title">{title}</h4>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close share menu"
          >
            <FaTimes />
          </button>
        </div>

        <div className="share-apps-grid">
          {apps.map((app) => (
            <a
              key={app.name}
              href={app.href}
              target={app.name === 'Email' ? undefined : '_blank'}
              rel={app.name === 'Email' ? undefined : 'noopener noreferrer'}
              className="share-app-tile"
              style={{ '--app-color': app.color }}
              onClick={() => setTimeout(onClose, 150)}
            >
              <span className="share-app-icon">{app.icon}</span>
              <span className="share-app-name">{app.name}</span>
            </a>
          ))}
        </div>

        <div className="share-copy-row">
          <input
            type="text"
            readOnly
            value={url}
            className="share-copy-input"
            aria-label="Share URL"
            onClick={(e) => e.target.select()}
          />
          <button
            type="button"
            className={`share-copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? <><FaCheck /> Copied</> : <><FaLink /> Copy</>}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

export const ShareButton = ({
  title,
  text = '',
  url,
  label = '',
  variant = 'icon',
  className = '',
  style = {},
}) => {
  const [open, setOpen] = useState(false)

  const resolvedUrl =
    url && url.startsWith('http')
      ? url
      : `${window.location.origin}${url || window.location.pathname}`

  const handleShare = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: resolvedUrl,
        })
        return
      } catch (err) {
        if (err && err.name === 'AbortError') return
      }
    }
    setOpen(true)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        className={`share-trigger-btn ${variant === 'pill' ? 'share-trigger-pill' : ''} ${className}`}
        aria-label={`Share ${title}`}
        title={`Share ${title}`}
        style={style}
      >
        <FaShareAlt />
        {label && <span>{label}</span>}
      </button>

      <ShareModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={title}
        text={text}
        url={resolvedUrl}
      />
    </>
  )
}

export default ShareButton
