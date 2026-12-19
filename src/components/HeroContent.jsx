import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import ResumeDownload from './ResumeDownload.jsx'

function HeroContent({ enabled }) {
  const shouldReduceMotion = useReducedMotion()
  const entrance = shouldReduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.72, ease: [0.2, 0.75, 0.25, 1] },
        },
      }

  return (
    <motion.div
      className="hero-copy"
      initial="hidden"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: shouldReduceMotion ? 0 : 0.11, delayChildren: 0.08 },
        },
      }}
      animate={enabled ? 'visible' : 'hidden'}
    >
      <motion.p className="hero-availability" variants={entrance}>
        <span className="hero-availability-dot" aria-hidden="true" />
        AVAILABLE FOR OPPORTUNITIES
      </motion.p>

      <motion.h1 className="hero-headline" id="hero-title" variants={entrance}>
        <span>I BUILD DIGITAL</span>
        <span className="hero-headline-accent">EXPERIENCES.</span>
      </motion.h1>

      <motion.p className="hero-name" variants={entrance}>Sanket Ram</motion.p>
      <motion.p className="hero-role" variants={entrance}>
        Frontend Developer <span aria-hidden="true">|</span> Creative Developer
      </motion.p>
      <motion.p className="hero-summary" variants={entrance}>
        Turning ideas into interactive digital experiences.
      </motion.p>

      <motion.div className="hero-actions" variants={entrance}>
        <a className="button button-primary hero-action-primary" href="#projects">
          Explore My Work
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <div className="hero-resume-wrap">
          <ResumeDownload
            className="button button-outline hero-action-secondary"
            icon={<Download size={15} aria-hidden="true" />}
          >
            Download Resume
          </ResumeDownload>
        </div>
      </motion.div>

      <motion.a className="hero-scroll-cue" href="#projects" variants={entrance}>
        <span className="hero-scroll-icon" aria-hidden="true">
          <ArrowDownRight size={14} />
        </span>
        SCROLL TO EXPLORE
      </motion.a>
    </motion.div>
  )
}

export default HeroContent
