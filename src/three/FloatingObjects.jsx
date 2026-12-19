import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const OBJECT_COUNT = 18

function FloatingObjects({ reducedMotion }) {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const objects = useMemo(() => {
    const sample = (value) => {
      const noise = Math.sin((value + 1) * 127.1 + 4871) * 43758.5453
      return noise - Math.floor(noise)
    }

    return Array.from({ length: OBJECT_COUNT }, (_, index) => {
      const angle = (index / OBJECT_COUNT) * Math.PI * 2 + sample(index * 4) * 0.35
      const distance = 2.35 + sample(index * 4 + 1) * 1.9
      return {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance * 0.72,
        z: -0.6 + sample(index * 4 + 2) * 2.5,
        size: 0.025 + sample(index * 4 + 3) * 0.065,
        phase: sample(index * 4 + 5) * Math.PI * 2,
        speed: 0.3 + sample(index * 4 + 6) * 0.55,
      }
    })
  }, [])
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 0), [])
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#b8a4ff',
    emissive: '#5135ad',
    emissiveIntensity: 0.9,
    metalness: 0.78,
    roughness: 0.3,
  }), [])

  useEffect(() => () => {
    geometry.dispose()
    material.dispose()
  }, [geometry, material])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = reducedMotion ? 0 : state.clock.elapsedTime

    objects.forEach((object, index) => {
      const float = reducedMotion ? 0 : Math.sin(time * object.speed + object.phase) * 0.13
      dummy.position.set(object.x, object.y + float, object.z)
      dummy.rotation.set(time * 0.12 + object.phase, time * 0.18, object.phase)
      dummy.scale.setScalar(object.size)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(index, dummy.matrix)
    })

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, OBJECT_COUNT]}
      frustumCulled={false}
    />
  )
}

export default FloatingObjects
