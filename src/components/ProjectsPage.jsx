import React, { useEffect } from 'react'
import Projects from './Projects'
import { PageBackBar } from './ui/BackButton'

const ProjectsPage = ({ data }) => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="section-container" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <PageBackBar to="/" label="Back to Home" />
      <Projects data={data} />
    </div>
  )
}

export default ProjectsPage
