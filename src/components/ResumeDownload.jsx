import { contactData } from '../data/contact.js'

function ResumeDownload({
  action = 'download',
  className,
  children,
  icon,
  onClick,
}) {
  const isViewAction = action === 'view'
  const isOpenAction = action === 'open'
  const isDownloadAction = action === 'download'

  const handleClick = (event) => {
    if (isOpenAction) {
      event.preventDefault()
      window.open('/resume/Sanket-Ram-Resume.pdf', '_blank', 'noopener,noreferrer')
    }
    onClick?.(event)
  }

  return (
    <a
      className={className}
      href={contactData.resumePath}
      download={isDownloadAction ? 'Sanket-Ram-Resume.pdf' : undefined}
      target={isViewAction ? '_blank' : undefined}
      rel={isViewAction ? 'noreferrer' : undefined}
      onClick={handleClick}
    >
      {icon}
      {children}
    </a>
  )
}

export default ResumeDownload
