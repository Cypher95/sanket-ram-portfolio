import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function PlanetRings({ reducedMotion }) {
  const orbitRef = useRef()
  const secondOrbitRef = useRef()
  const thirdOrbitRef = useRef()
  const firstRingRef = useRef()
  const secondRingRef = useRef()
  const thirdRingRef = useRef()
  const firstOrbitMaterialRef = useRef()
  const secondOrbitMaterialRef = useRef()
  const thirdOrbitMaterialRef = useRef()

  useFrame((state, delta) => {
    const progress = reducedMotion ? 1 : Math.min(state.clock.elapsedTime / 1.35, 1)
    if (orbitRef.current && !reducedMotion) orbitRef.current.rotation.z += delta * 0.008
    if (secondOrbitRef.current && !reducedMotion) secondOrbitRef.current.rotation.z -= delta * 0.005
    if (thirdOrbitRef.current && !reducedMotion) thirdOrbitRef.current.rotation.z += delta * 0.003

    if (firstRingRef.current) firstRingRef.current.opacity = progress * 0.3
    if (secondRingRef.current) secondRingRef.current.opacity = progress * 0.18
    if (thirdRingRef.current) thirdRingRef.current.opacity = progress * 0.12
    if (firstOrbitMaterialRef.current) firstOrbitMaterialRef.current.opacity = progress * 0.72
    if (secondOrbitMaterialRef.current) secondOrbitMaterialRef.current.opacity = progress * 0.56
    if (thirdOrbitMaterialRef.current) thirdOrbitMaterialRef.current.opacity = progress * 0.4
  })

  return (
    <>
      <group ref={orbitRef} rotation={[1.02, -0.12, -0.24]}>
        <mesh>
          <ringGeometry args={[1.78, 1.91, 128]} />
          <meshPhysicalMaterial
            ref={firstRingRef}
            color="#b9a2ff"
            roughness={0.3}
            metalness={0.8}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.96, 0.009, 6, 180]} />
          <meshBasicMaterial
            ref={firstOrbitMaterialRef}
            color="#b9a2ff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
      <group ref={secondOrbitRef} rotation={[0.68, 0.34, 0.2]}>
        <mesh>
          <ringGeometry args={[2.02, 2.085, 128]} />
          <meshPhysicalMaterial
            ref={secondRingRef}
            color="#63b8ff"
            roughness={0.24}
            metalness={0.72}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[2.055, 0.007, 6, 180]} />
          <meshBasicMaterial
            ref={secondOrbitMaterialRef}
            color="#63b8ff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
      <group ref={thirdOrbitRef} rotation={[1.24, -0.43, 0.58]}>
        <mesh>
          <ringGeometry args={[2.28, 2.305, 128]} />
          <meshPhysicalMaterial
            ref={thirdRingRef}
            color="#8f82ff"
            roughness={0.36}
            metalness={0.66}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[2.295, 0.006, 6, 180]} />
          <meshBasicMaterial
            ref={thirdOrbitMaterialRef}
            color="#8f82ff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </>
  )
}

export default PlanetRings
