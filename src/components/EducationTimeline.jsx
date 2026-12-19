import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap } from 'lucide-react'

function EducationTimeline({ education }) {
  const timelineRef = useRef(null)
  const lineRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!timelineRef.current || !lineRef.current) return undefined
    gsap.registerPlugin(ScrollTrigger)

    if (shouldReduceMotion) {
      lineRef.current.style.transform = 'scaleY(1)'
      return undefined
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 66%',
            scrub: 0.7,
          },
        },
      )
    }, timelineRef)

    return () => context.revert()
  }, [shouldReduceMotion])

  return (
    <div className="education-timeline" ref={timelineRef}>
      <div className="education-timeline-track" aria-hidden="true">
        <span ref={lineRef} />
      </div>
      <ol className="education-timeline-list">
        {education.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.62,
              delay: shouldReduceMotion ? 0 : index * 0.12,
              ease: [0.2, 0.75, 0.25, 1],
            }}
          >
            <span className="education-node" aria-hidden="true">
              <GraduationCap size={18} strokeWidth={1.7} />
            </span>
            <article className="education-card">
              <div className="education-card-topline">
                <span className="education-short-degree">{item.shortDegree}</span>
                <span className="education-status">{item.completionStatus}</span>
              </div>
              <h3>{item.degree}</h3>
              <p>{item.detail}</p>
              <div className="education-result">
                <span>RESULT / STATUS</span>
                <strong>{item.resultStatus}</strong>
              </div>
              {item.latestSemester && (
                <div className="education-semester">
                  <span>{item.latestSemester.label}</span>
                  <div>
                    <strong>{item.latestSemester.sgpa}</strong>
                    <strong>{item.latestSemester.marks}</strong>
                  </div>
                </div>
              )}
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

export default EducationTimeline
