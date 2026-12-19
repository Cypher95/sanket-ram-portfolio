import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Atom,
  Braces,
  ChevronDown,
  Code2,
  Database,
  FileCode2,
  MessageSquareText,
  Palette,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react'

const iconMap = {
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  react: Atom,
  node: Server,
  database: Database,
  python: Terminal,
  chat: MessageSquareText,
  copilot: Sparkles,
}

function SkillCard({ skill, index }) {
  const cardRef = useRef(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const Icon = iconMap[skill.icon] || Code2

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === 'touch' || !cardRef.current) return
    const bounds = cardRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    cardRef.current.style.setProperty('--skill-tilt-x', `${x * 7}deg`)
    cardRef.current.style.setProperty('--skill-tilt-y', `${y * -7}deg`)
  }

  const resetTilt = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--skill-tilt-x', '0deg')
    cardRef.current.style.setProperty('--skill-tilt-y', '0deg')
  }

  return (
    <motion.article
      className="skill-universe-card"
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      layout
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94, y: 10 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.42,
        delay: shouldReduceMotion ? 0 : index * 0.045,
        ease: [0.2, 0.75, 0.25, 1],
      }}
    >
      <button
        className="skill-card-button"
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`skill-detail-${skill.id}`}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <span className="skill-card-orb" aria-hidden="true" />
        <span className="skill-card-topline">
          <span className="skill-card-icon" aria-hidden="true">
            <Icon size={23} strokeWidth={1.55} />
          </span>
          <span className="skill-card-category">{skill.categoryLabel}</span>
        </span>
        <span className="skill-card-name">{skill.name}</span>
        <span className="skill-card-description">{skill.description}</span>
        <span className="skill-card-action">
          {isExpanded ? 'Hide details' : 'View details'}
          <ChevronDown
            size={15}
            aria-hidden="true"
            className={isExpanded ? 'is-rotated' : ''}
          />
        </span>
      </button>
      <motion.div
        className="skill-card-detail"
        id={`skill-detail-${skill.id}`}
        initial={false}
        animate={{
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
        aria-hidden={!isExpanded}
      >
        <p>{skill.detail}</p>
      </motion.div>
    </motion.article>
  )
}

export default SkillCard
