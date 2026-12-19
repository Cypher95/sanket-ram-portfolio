import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Code2, GraduationCap, MapPin, Target } from 'lucide-react'

const iconMap = {
  graduation: GraduationCap,
  code: Code2,
  location: MapPin,
  target: Target,
}

function ProfileCard({ card, index }) {
  const tiltRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const Icon = iconMap[card.icon]

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === 'touch' || !tiltRef.current) return

    const bounds = tiltRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    tiltRef.current.style.setProperty('--tilt-x', `${x * 7}deg`)
    tiltRef.current.style.setProperty('--tilt-y', `${y * -7}deg`)
    tiltRef.current.style.setProperty('--card-lift', '-5px')
  }

  const resetTilt = () => {
    if (!tiltRef.current) return
    tiltRef.current.style.setProperty('--tilt-x', '0deg')
    tiltRef.current.style.setProperty('--tilt-y', '0deg')
    tiltRef.current.style.setProperty('--card-lift', '0px')
  }

  return (
    <motion.div
      className="profile-card-motion"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.2, 0.75, 0.25, 1],
      }}
    >
      <article
        className="profile-card"
        ref={tiltRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        <span className="profile-card-glow" aria-hidden="true" />
        <div className="profile-card-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.7} />
        </div>
        <p className="profile-card-label">{card.label}</p>
        <h3>{card.value}</h3>
        <p className="profile-card-detail">{card.detail}</p>
      </article>
    </motion.div>
  )
}

export default ProfileCard
