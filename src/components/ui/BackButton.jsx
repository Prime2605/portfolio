import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'

/**
 * Unified, professional back button used across pages and modals.
 * - Pass `to` to render a router Link (page navigation)
 * - Pass `onClick` to render a <button> (e.g. closing a modal)
 */
export const BackButton = ({ to, onClick, label = 'Back', className = '', ...props }) => {
  const content = (
    <>
      <span className="back-btn-icon" aria-hidden="true">
        <HiArrowLeft />
      </span>
      <span className="back-btn-label">{label}</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`back-btn ${className}`} aria-label={label} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={`back-btn ${className}`} aria-label={label} {...props}>
      {content}
    </button>
  )
}

/** Page-level wrapper: places the back button in its own row below the fixed navbar. */
export const PageBackBar = ({ to = '/', label = 'Back to Home' }) => (
  <div className="container page-back-bar">
    <BackButton to={to} label={label} />
  </div>
)

export default BackButton
