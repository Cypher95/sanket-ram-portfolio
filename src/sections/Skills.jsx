import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AITools from '../components/AITools.jsx'
import SkillCard from '../components/SkillCard.jsx'
import SkillCategoryFilter from '../components/SkillCategoryFilter.jsx'
import { skillsData } from '../data/skills.js'
import './Skills.css'

const starPositions = [
  [7, 12], [14, 32], [22, 8], [29, 58], [36, 25], [43, 78], [51, 13],
  [58, 47], [65, 8], [72, 68], [79, 24], [86, 53], [93, 15], [17, 83],
  [47, 55], [68, 91], [89, 82], [4, 66], [32, 93], [57, 72],
]

function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const shouldReduceMotion = useReducedMotion()
  const visibleSkills = useMemo(
    () =>
      activeFilter === 'all'
        ? skillsData.technologies
        : skillsData.technologies.filter((skill) => skill.category === activeFilter),
    [activeFilter],
  )

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-stars" aria-hidden="true">
        {starPositions.map(([left, top], index) => (
          <span
            key={`${left}-${top}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${(index % 7) * 0.45}s`,
            }}
          />
        ))}
      </div>
      <div className="container skills-container">
        <motion.header
          className="skills-header"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.62 }}
        >
          <div>
            <p className="skills-kicker">02 / SKILLS &amp; TOOLING</p>
            <h2 id="skills-title">{skillsData.heading}</h2>
          </div>
          <p>{skillsData.subtitle}</p>
        </motion.header>

        <SkillCategoryFilter
          filters={skillsData.filters}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <motion.div className="skills-universe-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, index) => (
              <SkillCard skill={skill} index={index} key={skill.id} />
            ))}
          </AnimatePresence>
        </motion.div>

        <AITools tools={skillsData.aiTools} />
      </div>
    </section>
  )
}

export default Skills
