import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './Loader.css'

const particles = [
  { left: '12%', top: '18%', delay: '0s', duration: '3.2s', size: '2px' },
  { left: '22%', top: '72%', delay: '1.1s', duration: '4.1s', size: '3px' },
  { left: '31%', top: '31%', delay: '0.5s', duration: '3.7s', size: '2px' },
  { left: '39%', top: '84%', delay: '1.8s', duration: '4.5s', size: '2px' },
  { left: '58%', top: '14%', delay: '0.8s', duration: '3.5s', size: '3px' },
  { left: '67%', top: '77%', delay: '1.4s', duration: '4.2s', size: '2px' },
  { left: '78%', top: '27%', delay: '0.2s', duration: '3.8s', size: '2px' },
  { left: '88%', top: '62%', delay: '1.6s', duration: '4.4s', size: '3px' },
]

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    const previousDocumentOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const duration = shouldReduceMotion ? 250 : 1450
    let animationFrame
    let startTime

    const updateProgress = (timestamp) => {
      if (startTime === undefined) startTime = timestamp

      const nextProgress = Math.min(((timestamp - startTime) / duration) * 100, 100)
      setProgress(nextProgress)

      if (nextProgress < 100) {
        animationFrame = window.requestAnimationFrame(updateProgress)
      } else {
        onComplete()
      }
    }

    animationFrame = window.requestAnimationFrame(updateProgress)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousDocumentOverflow
    }
  }, [onComplete, shouldReduceMotion])

  const circleOffset = 188.5 * (1 - progress / 100)

  return (
    <motion.div
      className="cinematic-loader"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: shouldReduceMotion ? 0.12 : 0.55, ease: 'easeInOut' } }}
      role="status"
      aria-label={`Loading portfolio, ${Math.round(progress)} percent`}
      aria-live="polite"
    >
      <div className="loader-stars" aria-hidden="true">
        {particles.map((particle, index) => (
          <span
            className="loader-star"
            key={index}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <motion.div
        className="loader-content"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.15 : 0.65, ease: [0.2, 0.75, 0.25, 1] }}
      >
        <div className="loader-energy" aria-hidden="true">
          <span className="loader-energy-orbit loader-energy-orbit-one" />
          <span className="loader-energy-orbit loader-energy-orbit-two" />
          <span className="loader-energy-core" />
          <span className="loader-energy-flare" />
        </div>

        <p className="loader-kicker">PORTFOLIO / 2026</p>
        <h1 className="loader-title">SANKET RAM</h1>
        <p className="loader-subtitle">CREATIVE DEVELOPER</p>

        <div className="loader-progress">
          <div className="loader-progress-ring" aria-hidden="true">
            <svg viewBox="0 0 72 72">
              <circle className="loader-ring-track" cx="36" cy="36" r="30" />
              <circle
                className="loader-ring-value"
                cx="36"
                cy="36"
                r="30"
                style={{ strokeDashoffset: circleOffset }}
              />
            </svg>
            <span className="loader-progress-number">{Math.round(progress)}</span>
          </div>
          <div className="loader-progress-copy">
            <span className="loader-progress-label">INITIALIZING DIGITAL EXPERIENCE...</span>
            <div
              className="loader-progress-track"
              role="progressbar"
              aria-label="Portfolio loading progress"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={Math.round(progress)}
            >
              <span style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
        </div>
      </motion.div>

      <p className="loader-footer">DESIGNED &amp; DEVELOPED BY SANKET RAM</p>
      <span className="loader-index" aria-hidden="true">SR — 001</span>
    </motion.div>
  )
}

export default Loader
