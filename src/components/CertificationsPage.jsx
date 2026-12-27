import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Certifications from './Certifications'
import { PageBackBar } from './ui/BackButton'

const CertificationsPage = ({ data }) => {
  const { topic } = useParams()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [topic])

  return (
    <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <PageBackBar to="/" label="Back to Home" />
      <Certifications data={data} topic={topic} />
    </div>
  )
}

export default CertificationsPage
