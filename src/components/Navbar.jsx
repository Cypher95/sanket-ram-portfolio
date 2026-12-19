import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import ResumeDownload from './ResumeDownload.jsx'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container navbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          <span className="wordmark-mark" aria-hidden="true">
            S<span>R</span>
          </span>
          <span className="wordmark-name">SANKET RAM</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className={`primary-navigation${isMenuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationLinks.map(({ label, href }) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <ResumeDownload
            className="button button-outline resume-button"
            action="open"
            icon={<ArrowUpRight size={15} aria-hidden="true" />}
            onClick={closeMenu}
          >
            Resume
          </ResumeDownload>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
