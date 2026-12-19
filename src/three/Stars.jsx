import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aPhase;
  uniform float uTime;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = clamp(aSize * (34.0 / -viewPosition.z), 1.0, 5.0);
    vAlpha = aAlpha * (0.76 + 0.24 * sin(uTime * 0.55 + aPhase));
    vColor = color;
  }
`

const fragmentShader = `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
    float core = 1.0 - smoothstep(0.02, 0.34, distanceFromCenter);
    float glow = exp(-distanceFromCenter * distanceFromCenter * 24.0) * 0.38;
    float alpha = (core + glow) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`

function createStarGeometry(count, minRadius, maxRadius, sizeFactor) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const alphas = new Float32Array(count)
  const phases = new Float32Array(count)
  let seed = count * 137 + minRadius * 71

  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let index = 0; index < count; index += 1) {
    const theta = random() * Math.PI * 2
    const vertical = random() * 2 - 1
    const horizontal = Math.sqrt(1 - vertical * vertical)
    const radius = minRadius + random() * (maxRadius - minRadius)
    const offset = index * 3

    positions[offset] = Math.cos(theta) * horizontal * radius
    positions[offset + 1] = vertical * radius
    positions[offset + 2] = Math.sin(theta) * horizontal * radius

    const hue = 0.57 + random() * 0.17
    const color = new THREE.Color().setHSL(hue, 0.55 + random() * 0.4, 0.58 + random() * 0.35)
    colors[offset] = color.r
    colors[offset + 1] = color.g
    colors[offset + 2] = color.b
    sizes[index] = (0.45 + random() * 1.15) * sizeFactor
    alphas[index] = 0.34 + random() * 0.66
    phases[index] = random() * Math.PI * 2
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1))
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  return geometry
}

function Stars({ reducedMotion }) {
  const groupRef = useRef()
  const materialRef = useRef()
  const width = useThree((state) => state.size.width)
  const isMobile = width < 700
  const nearGeometry = useMemo(
    () => createStarGeometry(isMobile ? 850 : 2350, 4.2, 13, isMobile ? 0.78 : 1),
    [isMobile],
  )
  const farGeometry = useMemo(
    () => createStarGeometry(isMobile ? 280 : 720, 13, 27, 0.68),
    [isMobile],
  )
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  }), [])

  useEffect(() => () => {
    nearGeometry.dispose()
    farGeometry.dispose()
  }, [farGeometry, nearGeometry])

  useEffect(() => {
    materialRef.current = material
    return () => {
      materialRef.current = null
      material.dispose()
    }
  }, [material])

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime
    }
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.0015
      groupRef.current.rotation.x += delta * 0.00035
    }
  })

  return (
    <group ref={groupRef}>
      <points geometry={farGeometry} material={material} frustumCulled={false} />
      <points geometry={nearGeometry} material={material} frustumCulled={false} />
    </group>
  )
}

export default Stars
