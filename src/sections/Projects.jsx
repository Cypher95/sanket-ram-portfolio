import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Code2, ExternalLink } from 'lucide-react'
import { projectsData } from '../data/projects.js'
import './Projects.css'

function ProjectPreview({ project }) {
  return (
    <div
      className={`project-preview project-preview-${project.id}${project.imagePath ? ' has-image' : ''}`}
      role={project.imagePath ? undefined : 'img'}
      aria-label={project.imagePath ? undefined : `${project.title} interface preview`}
    >
      {project.imagePath ? (
        <img
          className="project-preview-image"
          src={project.imagePath}
          alt={`${project.title} dashboard screenshot`}
          loading="lazy"
        />
      ) : (
        <>
          <div className="project-preview-browser">
            <span />
            <span />
            <span />
          </div>
          <div className="project-preview-layout">
            <div className="project-preview-sidebar" />
            <div className="project-preview-content">
              <div className="project-preview-title" />
              <div className="project-preview-line project-preview-line-wide" />
              <div className="project-preview-line" />
              <div className="project-preview-cards">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === 'touch' || !cardRef.current) return
    const bounds = cardRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    cardRef.current.style.setProperty('--project-tilt-x', `${x * 6}deg`)
    cardRef.current.style.setProperty('--project-tilt-y', `${y * -6}deg`)
  }

  const resetTilt = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--project-tilt-x', '0deg')
    cardRef.current.style.setProperty('--project-tilt-y', '0deg')
  }

  return (
    <motion.article
      className="project-card"
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.68,
        delay: shouldReduceMotion ? 0 : index * 0.1,
        ease: [0.2, 0.75, 0.25, 1],
      }}
    >
      <ProjectPreview project={project} />
      <div className="project-card-copy">
        <div className="project-card-topline">
          <span>{project.number}</span>
          <span>{project.subtitle}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-technologies" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        {project.features.length > 0 && (
          <ul className="project-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
        {(project.githubUrl || project.liveUrl) && (
          <div className="project-actions">
            {project.githubUrl && (
              <a
                className="button button-outline"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={15} aria-hidden="true" />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                className="button button-primary"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={15} aria-hidden="true" />
                {project.liveLabel || 'Live Demo'}
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

function Projects() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-orb" aria-hidden="true" />
      <div className="container projects-container">
        <motion.header
          className="projects-header"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.62,
            ease: [0.2, 0.75, 0.25, 1],
          }}
        >
          <div>
            <p className="projects-kicker">03 / FEATURED PROJECTS</p>
            <h2 id="projects-title">SELECTED WORK.</h2>
          </div>
          <p>
            Four practical applications built around responsive interfaces,
            data-driven interactions and useful user workflows.
          </p>
        </motion.header>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
