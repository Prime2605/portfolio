import React, { useEffect } from 'react'
import Experience from './Experience'
import { PageBackBar } from './ui/BackButton'

const ExperiencePage = ({ data }) => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <PageBackBar to="/" label="Back to Home" />
      <Experience data={data} />
    </div>
  )
}

export default ExperiencePage
