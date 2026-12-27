import React from 'react'
import primeBlockImg from '../assets/brand/prime-block.png'

const LoadingScreen = ({ loading }) => {
  return (
    <div className={`loading-screen premium-splash ${!loading ? 'fade-out' : ''}`} aria-hidden={!loading}>
      <div className="splash-card">
        <div className="splash-logo-wrap">
          <img
            src={primeBlockImg}
            alt="PRIME"
            className="splash-brand-img"
          />
        </div>
        <div className="splash-progress">
          <div className="splash-progress-bar" />
        </div>
        <div className="splash-code-tag">module prime ();</div>
      </div>
    </div>
  )
}

export default LoadingScreen
