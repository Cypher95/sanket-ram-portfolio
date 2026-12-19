import { motion, useReducedMotion } from 'framer-motion'
import ProfileCard from '../components/ProfileCard.jsx'
import EducationTimeline from '../components/EducationTimeline.jsx'
import ExperienceCard from '../components/ExperienceCard.jsx'
import CertificateCard from '../components/CertificateCard.jsx'
import { aboutData } from '../data/about.js'
import { certificatesData } from '../data/certificates.js'
import './About.css'

function About() {
  const shouldReduceMotion = useReducedMotion()
  const reveal = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      ease: [0.2, 0.75, 0.25, 1],
    },
  }

  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-orb about-orb-purple" aria-hidden="true" />
      <div className="about-orb about-orb-blue" aria-hidden="true" />
      <div className="container about-container">
        <motion.header className="about-header" {...reveal}>
          <p className="about-kicker">01 / ABOUT ME</p>
          <h2 id="about-title">{aboutData.heading}</h2>
          <div className="about-header-rule" aria-hidden="true">
            <span />
          </div>
        </motion.header>

        <div className="about-introduction">
          <motion.div className="about-introduction-label" {...reveal}>
            <span className="about-label-line" aria-hidden="true" />
            <span>PROFILE / 2026</span>
          </motion.div>
          <motion.div className="about-introduction-copy" {...reveal}>
            <h3>{aboutData.subheading}</h3>
            {aboutData.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>
        </div>

        <div className="profile-card-grid">
          {aboutData.profileCards.map((card, index) => (
            <ProfileCard card={card} index={index} key={card.id} />
          ))}
        </div>

        <div className="about-detail-grid">
          <motion.div className="about-detail-heading" {...reveal}>
            <p className="about-kicker">02 / EDUCATION</p>
            <h2>ACADEMIC<br />JOURNEY.</h2>
          </motion.div>
          <EducationTimeline education={aboutData.education} />
        </div>

        <motion.div className="experience-heading" id="experience" {...reveal}>
          <div>
            <p className="about-kicker">03 / INTERNSHIP EXPERIENCE</p>
            <h2>EXPERIENCE<br />TIMELINE.</h2>
          </div>
          <p>Practical learning through focused internship programs.</p>
        </motion.div>

        <div className="experience-grid">
          {aboutData.experience.map((experience, index) => (
            <ExperienceCard experience={experience} index={index} key={experience.id} />
          ))}
        </div>

        <motion.div className="certification-heading" {...reveal}>
          <div>
            <p className="about-kicker">04 / CERTIFICATIONS</p>
            <h2>LEARNING<br />RECOGNITION.</h2>
          </div>
          <p>
            Verified learning records are shown only when the certificate image is available.
          </p>
        </motion.div>

        <div className="certificate-grid">
          {certificatesData.map((certificate, index) => (
            <CertificateCard
              certificate={certificate}
              index={index}
              key={certificate.id}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
