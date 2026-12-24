import React, { useEffect } from 'react'
import Certifications from './Certifications'
import { PageBackBar } from './ui/BackButton'

const CertificationsPage = ({ data }) => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <PageBackBar to="/" label="Back to Home" />
      <Certifications data={data} />
    </div>
  )
}

export default CertificationsPage
