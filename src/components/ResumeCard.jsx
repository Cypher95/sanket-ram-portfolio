import { motion, useReducedMotion } from 'framer-motion'
import { Download, Eye, FileText } from 'lucide-react'
import ResumeDownload from './ResumeDownload.jsx'

function ResumeCard() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="resume-card"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.62 }}
    >
      <div className="resume-card-icon" aria-hidden="true">
        <FileText size={24} strokeWidth={1.6} />
      </div>
      <p className="contact-kicker">RESUME / ATS VERSION</p>
      <h2>MY RESUME</h2>
      <p>Explore my education, technical skills, internships and projects.</p>
      <div className="resume-card-actions">
        <ResumeDownload
          className="button button-primary"
          icon={<Download size={16} aria-hidden="true" />}
        >
          Download Resume
        </ResumeDownload>
        <ResumeDownload
          className="button button-outline"
          action="view"
          icon={<Eye size={16} aria-hidden="true" />}
        >
          View Resume
        </ResumeDownload>
      </div>
    </motion.article>
  )
}

export default ResumeCard
