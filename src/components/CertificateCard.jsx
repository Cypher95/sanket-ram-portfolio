import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Award, ExternalLink, Maximize2, X } from 'lucide-react'

function CertificateCard({ certificate, index }) {
  const [isZoomOpen, setIsZoomOpen] = useState(false)
  const closeButtonRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isZoomOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsZoomOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isZoomOpen])

  return (
    <motion.article
      className="certificate-card"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.2, 0.75, 0.25, 1],
      }}
    >
      <button
        className="certificate-preview"
        type="button"
        aria-label={`Zoom ${certificate.program} certificate`}
        onClick={() => setIsZoomOpen(true)}
      >
        <img
          src={certificate.imagePath}
          alt={`${certificate.program} certificate`}
          loading="lazy"
        />
        <span className="certificate-preview-action">
          <Maximize2 size={16} aria-hidden="true" />
          Click to zoom
        </span>
      </button>
      <div className="certificate-card-copy">
        <Award size={18} aria-hidden="true" />
        <div>
          <h3>{certificate.title}</h3>
          <p className="certificate-program">{certificate.program}</p>
          <p>{certificate.organization}</p>
          {certificate.date && (
            <p className="certificate-date">{certificate.date}</p>
          )}
        </div>
      </div>
      <a
        className="certificate-pdf-link"
        href={certificate.pdfPath}
        target="_blank"
        rel="noreferrer"
      >
        Open Original PDF
        <ExternalLink size={15} aria-hidden="true" />
      </a>

      {createPortal(
        <AnimatePresence>
          {isZoomOpen && (
            <motion.div
              className="certificate-zoom-backdrop"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setIsZoomOpen(false)
              }}
            >
              <motion.div
                className="certificate-zoom-dialog"
                role="dialog"
                aria-modal="true"
                aria-label={`${certificate.program} certificate preview`}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
              >
                <button
                  className="certificate-zoom-close"
                  type="button"
                  ref={closeButtonRef}
                  aria-label="Close certificate preview"
                  onClick={() => setIsZoomOpen(false)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
                <img
                  src={certificate.imagePath}
                  alt={`${certificate.program} certificate full preview`}
                />
                <a
                  className="certificate-zoom-pdf"
                  href={certificate.pdfPath}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Original PDF
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.article>
  )
}

export default CertificateCard
