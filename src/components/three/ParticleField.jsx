import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Ambient data-particle field: thousands of drifting points in a flattened
 * ellipsoid shell, tinted between accent blues with a few white sparks.
 */
export default function ParticleField({ count = 2200 }) {
  const ref = useRef()

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c1 = new THREE.Color('#4f7cff')
    const c2 = new THREE.Color('#9db8ff')
    const c3 = new THREE.Color('#e8eeff')

    for (let i = 0; i < count; i++) {
      // Flattened ellipsoid shell, pushed slightly behind content plane
      const r = 6 + Math.pow(Math.random(), 0.7) * 12
      const theta = Math.random() * Math.PI * 2
      pos[i * 3] = r * Math.cos(theta)
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15
      pos[i * 3 + 2] = r * Math.sin(theta) * 0.55 - 4

      const roll = Math.random()
      const c = roll < 0.72 ? c1 : roll < 0.94 ? c2 : c3
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.02
    ref.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.05) * 0.06
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}