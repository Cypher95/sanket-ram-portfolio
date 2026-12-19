import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import PlanetRings from './PlanetRings.jsx'

function createSurfaceTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const context = canvas.getContext('2d')

  if (!context) return null

  const random = (() => {
    let seed = 72491
    return () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
  })()

  const base = context.createLinearGradient(0, 0, canvas.width, canvas.height)
  base.addColorStop(0, '#101632')
  base.addColorStop(0.36, '#24225a')
  base.addColorStop(0.68, '#172d61')
  base.addColorStop(1, '#080d20')
  context.fillStyle = base
  context.fillRect(0, 0, canvas.width, canvas.height)

  for (let index = 0; index < 1900; index += 1) {
    const x = random() * canvas.width
    const y = random() * canvas.height
    const radius = 3 + random() * 30
    const tint = random() > 0.53 ? [128, 84, 232] : [48, 143, 226]
    const haze = context.createRadialGradient(x, y, 0, x, y, radius)
    haze.addColorStop(0, `rgba(${tint.join(',')},${0.04 + random() * 0.12})`)
    haze.addColorStop(1, `rgba(${tint.join(',')},0)`)
    context.fillStyle = haze
    context.beginPath()
    context.ellipse(x, y, radius * (1.2 + random()), radius * 0.35, random() * 0.4, 0, Math.PI * 2)
    context.fill()
  }

  context.globalCompositeOperation = 'screen'
  for (let index = 0; index < 34; index += 1) {
    const y = random() * canvas.height
    context.beginPath()
    context.moveTo(0, y)
    context.bezierCurveTo(
      canvas.width * 0.3,
      y + random() * 80 - 40,
      canvas.width * 0.65,
      y + random() * 80 - 40,
      canvas.width,
      y + random() * 50 - 25,
    )
    context.strokeStyle = random() > 0.5
      ? 'rgba(125, 108, 255, 0.14)'
      : 'rgba(79, 181, 255, 0.12)'
    context.lineWidth = 1 + random() * 5
    context.stroke()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.anisotropy = 4
  return texture
}

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`

const atmosphereFragmentShader = `
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vViewPosition)));
    float rim = pow(1.0 - facing, 2.4);
    vec3 blue = vec3(0.12, 0.48, 1.0);
    vec3 violet = vec3(0.56, 0.22, 1.0);
    vec3 color = mix(blue, violet, smoothstep(-0.2, 0.8, vNormal.y));
    gl_FragColor = vec4(color, rim * uOpacity);
  }
`

function Planet({ pointerRef, reducedMotion }) {
  const groupRef = useRef()
  const surfaceMaterialRef = useRef()
  const atmosphereMaterialRef = useRef()
  const surfaceTexture = useMemo(() => createSurfaceTexture(), [])

  useEffect(() => () => surfaceTexture?.dispose(), [surfaceTexture])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    const progress = reducedMotion ? 1 : Math.min(state.clock.elapsedTime / 1.35, 1)
    const easedProgress = 1 - (1 - progress) ** 3
    const pointer = pointerRef.current

    groupRef.current.scale.setScalar(0.78 + easedProgress * 0.22)
    groupRef.current.rotation.x += (
      (pointer.y * 0.045 - groupRef.current.rotation.x) * Math.min(delta * 1.8, 1)
    )
    groupRef.current.rotation.z += (
      (-pointer.x * 0.035 - groupRef.current.rotation.z) * Math.min(delta * 1.8, 1)
    )

    if (!reducedMotion) groupRef.current.rotation.y += delta * 0.075
    if (surfaceMaterialRef.current) surfaceMaterialRef.current.opacity = easedProgress
    if (atmosphereMaterialRef.current) {
      atmosphereMaterialRef.current.uniforms.uOpacity.value = easedProgress * 0.88
    }
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.43, 96, 96]} />
        <meshPhysicalMaterial
          ref={surfaceMaterialRef}
          map={surfaceTexture || undefined}
          color="#aebdff"
          roughness={0.83}
          metalness={0.12}
          clearcoat={0.16}
          clearcoatRoughness={0.72}
          transparent
          opacity={0}
        />
      </mesh>

      <mesh scale={1.075}>
        <sphereGeometry args={[1.43, 64, 64]} />
        <shaderMaterial
          ref={atmosphereMaterialRef}
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={{ uOpacity: { value: 0 } }}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <PlanetRings reducedMotion={reducedMotion} />
    </group>
  )
}

export default Planet
