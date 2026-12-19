import { ArrowUp, Code2, Mail } from 'lucide-react'
import { contactData } from '../data/contact.js'
import './Footer.css'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-orb" aria-hidden="true" />
      <div className="footer-neon-line" aria-hidden="true" />
      <div className="container footer-container">
        <div className="footer-brand">
          <a className="wordmark" href="#home">
            <span className="wordmark-mark" aria-hidden="true">
              S<span>R</span>
            </span>
            <span className="wordmark-name">SANKET RAM</span>
          </a>
          <p>Frontend Developer / AI-Powered Web Applications</p>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-contact">
          <a href={contactData.githubUrl} target="_blank" rel="noreferrer">
            <Code2 size={16} aria-hidden="true" />
            GitHub
          </a>
          <a href={`mailto:${contactData.email}`}>
            <Mail size={16} aria-hidden="true" />
            Email
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Sanket Ram. All rights reserved.</p>
          <a className="back-to-top" href="#home">
            Back to Top
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
