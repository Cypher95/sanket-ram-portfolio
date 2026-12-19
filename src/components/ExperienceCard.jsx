import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Building2 } from 'lucide-react'

function ExperienceCard({ experience, index }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="experience-card"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.62,
        delay: shouldReduceMotion ? 0 : index * 0.12,
        ease: [0.2, 0.75, 0.25, 1],
      }}
    >
      <span className="experience-card-glow" aria-hidden="true" />
      <div className="experience-card-header">
        <div className="experience-icon" aria-hidden="true">
          <Building2 size={20} strokeWidth={1.7} />
        </div>
        <span className="experience-index">0{index + 1}</span>
      </div>
      <p className="experience-role">{experience.role}</p>
      <h3>{experience.organization}</h3>
      <div className="experience-duration">
        <CalendarDays size={14} aria-hidden="true" />
        <time dateTime={experience.startDateTime}>{experience.startDate}</time>
        <span aria-hidden="true">—</span>
        <time dateTime={experience.endDateTime}>{experience.endDate}</time>
      </div>
    </motion.article>
  )
}

export default ExperienceCard
