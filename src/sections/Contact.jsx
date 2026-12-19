import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Code2, Copy, Mail, MapPin } from 'lucide-react'
import ContactForm from '../components/ContactForm.jsx'
import ResumeCard from '../components/ResumeCard.jsx'
import { contactData } from '../data/contact.js'
import './Contact.css'

function Contact() {
  const [copyMessage, setCopyMessage] = useState('')
  const shouldReduceMotion = useReducedMotion()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email)
      setCopyMessage('Email copied.')
    } catch {
      setCopyMessage('Could not copy automatically. Use the Email Me button.')
    }
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-orb contact-orb-purple" aria-hidden="true" />
      <div className="contact-orb contact-orb-blue" aria-hidden="true" />
      <div className="container contact-container">
        <motion.header
          className="contact-header"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.62 }}
        >
          <p className="contact-kicker">05 / CONTACT</p>
          <h2 id="contact-title">LET&apos;S BUILD SOMETHING GREAT</h2>
          <p>Have an opportunity or an interesting idea? Let&apos;s connect and create something meaningful.</p>
        </motion.header>

        <div className="contact-layout">
          <motion.aside
            className="contact-info-card"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.62 }}
          >
            <p className="contact-kicker">CONTACT INFORMATION</p>
            <h3>{contactData.name}</h3>
            <p className="contact-info-location">
              <MapPin size={17} aria-hidden="true" />
              {contactData.location}
            </p>
            <a className="contact-email" href={`mailto:${contactData.email}`}>
              <Mail size={17} aria-hidden="true" />
              {contactData.email}
            </a>
            <div className="contact-info-actions">
              <a className="button button-primary" href={`mailto:${contactData.email}`}>
                <Mail size={16} aria-hidden="true" />
                Email Me
              </a>
              <button className="button button-outline" type="button" onClick={copyEmail}>
                {copyMessage === 'Email copied.' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                Copy Email
              </button>
              <a
                className="button button-outline"
                href={contactData.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={16} aria-hidden="true" />
                GitHub
              </a>
            </div>
            <p className="contact-copy-status" role="status" aria-live="polite">
              {copyMessage}
            </p>
          </motion.aside>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.62 }}
          >
            <ContactForm />
          </motion.div>
        </div>

        <ResumeCard />
      </div>
    </section>
  )
}

export default Contact
