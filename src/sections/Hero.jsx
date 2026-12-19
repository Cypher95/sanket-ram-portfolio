import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroContent from '../components/HeroContent.jsx'
import './Hero.css'

const Scene = lazy(() => import('../three/Scene.jsx'))

function Hero({ enabled }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const shouldReduceMotion = useReducedMotion()
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  )
  const [sceneReady, setSceneReady] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    if (!enabled || shouldReduceMotion || !sectionRef.current || !stageRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.to(stageRef.current, {
        y: 54,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => context.revert()
  }, [enabled, shouldReduceMotion])

  const handlePointerMove = useCallback((event) => {
    if (event.pointerType === 'touch' || !sectionRef.current) return

    const bounds = sectionRef.current.getBoundingClientRect()
    pointerRef.current = {
      x: Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1)),
      y: Math.max(-1, Math.min(1, 1 - ((event.clientY - bounds.top) / bounds.height) * 2)),
    }
  }, [])

  const resetPointer = useCallback(() => {
    pointerRef.current = { x: 0, y: 0 }
  }, [])

  const handleSceneReady = useCallback(() => setSceneReady(true), [])

  return (
    <section
      className="universe-hero"
      id="home"
      aria-labelledby="hero-title"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div
        className={`hero-universe-stage${sceneReady ? ' is-live' : ''}`}
        ref={stageRef}
        aria-hidden="true"
      >
        <div className="hero-fallback-orb">
          <span className="hero-fallback-ring hero-fallback-ring-one" />
          <span className="hero-fallback-ring hero-fallback-ring-two" />
          <span className="hero-fallback-core" />
        </div>
        {enabled && pageVisible && (
          <Suspense fallback={null}>
            <Scene
              pointerRef={pointerRef}
              reducedMotion={Boolean(shouldReduceMotion)}
              active={pageVisible}
              onCreated={handleSceneReady}
            />
          </Suspense>
        )}
      </div>

      <div className="container hero-layout">
        <HeroContent enabled={enabled} />
      </div>
    </section>
  )
}

export default Hero
