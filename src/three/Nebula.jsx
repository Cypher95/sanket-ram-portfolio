import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 point) {
    return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    local = local * local * (3.0 - 2.0 * local);
    float bottom = mix(hash(cell), hash(cell + vec2(1.0, 0.0)), local.x);
    float top = mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), local.x);
    return mix(bottom, top, local.y);
  }

  void main() {
    vec2 uv = vUv;
    float time = uTime * 0.012;
    float cloud = noise(uv * 4.0 + vec2(time, -time));
    cloud += noise(uv * 8.0 - vec2(time * 0.7, time)) * 0.42;
    cloud += noise(uv * 15.0 + vec2(-time, time * 0.5)) * 0.16;
    cloud /= 1.58;

    float haze = smoothstep(0.43, 0.83, cloud);
    float centerGlow = exp(-distance(uv, vec2(0.72, 0.48)) * 3.2) * 0.32;
    float edgeFade = smoothstep(0.0, 0.26, uv.x) * (1.0 - smoothstep(0.72, 1.0, uv.x));
    vec3 purple = vec3(0.39, 0.14, 0.83);
    vec3 blue = vec3(0.08, 0.34, 0.78);
    vec3 color = mix(purple, blue, smoothstep(0.25, 0.82, uv.x));
    float alpha = (haze * 0.27 + centerGlow) * edgeFade;
    gl_FragColor = vec4(color, alpha);
  }
`

function Nebula({ reducedMotion }) {
  const materialRef = useRef()
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  }), [])

  useEffect(() => () => material.dispose(), [material])

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime
    }
  })

  return (
    <mesh position={[0, 0, -8.5]} scale={[1.8, 1.35, 1]} frustumCulled={false}>
      <planeGeometry args={[12, 7]} />
      <primitive ref={materialRef} object={material} attach="material" />
    </mesh>
  )
}

export default Nebula
