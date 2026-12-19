import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import FloatingObjects from './FloatingObjects.jsx'
import Nebula from './Nebula.jsx'
import Planet from './Planet.jsx'
import Stars from './Stars.jsx'

function Universe({ pointerRef, reducedMotion }) {
  const cameraRef = useRef()
  const camera = useThree((state) => state.camera)
  const width = useThree((state) => state.size.width)
  const isMobile = width < 900

  useEffect(() => {
    cameraRef.current = camera
    return () => {
      cameraRef.current = null
    }
  }, [camera])

  useFrame((_, delta) => {
    const pointer = pointerRef.current
    const targetX = reducedMotion ? 0 : pointer.x * 0.16
    const targetY = reducedMotion ? 0 : pointer.y * 0.12
    const smoothing = Math.min(delta * 2.2, 1)

    if (!cameraRef.current) return
    cameraRef.current.position.x += (targetX - cameraRef.current.position.x) * smoothing
    cameraRef.current.position.y += (targetY - cameraRef.current.position.y) * smoothing
    cameraRef.current.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight color="#dce8ff" intensity={2.2} position={[3.5, 3, 5]} />
      <pointLight color="#8758ff" intensity={17} distance={10} position={[-3.4, -1.3, 2.2]} />
      <pointLight color="#358dff" intensity={14} distance={11} position={[3.8, 1.1, -1]} />

      <Nebula reducedMotion={reducedMotion} />
      <Stars reducedMotion={reducedMotion} />
      <group
        position={isMobile ? [0.15, 1.45, 0] : [2.15, 0.05, 0]}
        scale={isMobile ? 0.82 : 1}
      >
        <Planet pointerRef={pointerRef} reducedMotion={reducedMotion} />
        <FloatingObjects reducedMotion={reducedMotion} />
      </group>
    </>
  )
}

function Scene({ pointerRef, reducedMotion, active, onCreated }) {
  return (
    <Canvas
      className="universe-canvas"
      camera={{ position: [0, 0, 7.4], fov: 43, near: 0.1, far: 80 }}
      dpr={[1, 1.5]}
      frameloop={active && !reducedMotion ? 'always' : 'demand'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      fallback={<div className="universe-webgl-fallback" aria-hidden="true" />}
      onCreated={onCreated}
      aria-hidden="true"
    >
      <Universe pointerRef={pointerRef} reducedMotion={reducedMotion} />
    </Canvas>
  )
}

export default Scene
