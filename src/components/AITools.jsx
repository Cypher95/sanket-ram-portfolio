import { motion, useReducedMotion } from 'framer-motion'
import { MessageSquareText, Sparkles } from 'lucide-react'

const iconMap = {
  chat: MessageSquareText,
  copilot: Sparkles,
}

function AITools({ tools }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="ai-universe"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.62 }}
    >
      <div className="ai-universe-copy">
        <p className="skills-kicker">AI-ASSISTED DEVELOPMENT</p>
        <h2>BUILD SMARTER WITH AI.</h2>
        <p>
          These AI development tools support my workflow for AI-assisted coding,
          debugging and problem-solving, understanding programming concepts and
          improving development productivity.
        </p>
      </div>

      <div className="ai-universe-grid">
        {tools.map((tool) => {
          const Icon = iconMap[tool.icon]
          return (
            <article className="ai-universe-card" key={tool.id}>
              <div className="ai-universe-icon" aria-hidden="true">
                <Icon size={23} strokeWidth={1.55} />
              </div>
              <div>
                <span>AI DEVELOPMENT TOOL</span>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </div>
            </article>
          )
        })}
      </div>
    </motion.div>
  )
}

export default AITools
