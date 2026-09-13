import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * Wireframe geometric objects drifting at different depths.
 * Unlit basic materials keep the GPU cost near zero.
 */
const DEFS = [
  { kind: 'icosa', pos: [-6.5, 2.2, -3], scale: 1.15, speed: 0.16, color: '#4f7cff', opacity: 0.32 },
  { kind: 'octa', pos: [6.8, -1.6, -2], scale: 0.95, speed: 0.22, color: '#6ea8ff', opacity: 0.26 },
  { kind: 'torus', pos: [5.2, 3.4, -5], scale: 0.85, speed: 0.12, color: '#8fb7ff', opacity: 0.22 },
  { kind: 'icosa', pos: [-5.4, -3.1, -4.5], scale: 0.7, speed: 0.26, color: '#24408f', opacity: 0.4 },
  { kind: 'tetra', pos: [2.6, 4.6, -6.5], scale: 0.9, speed: 0.18, color: '#4f7cff', opacity: 0.25 },
  { kind: 'octa', pos: [-2.4, 4.8, -7], scale: 0.55, speed: 0.3, color: '#6ea8ff', opacity: 0.2 },
]

function Geometry({ kind }) {
  switch (kind) {
    case 'icosa':
      return <icosahedronGeometry args={[1, 0]} />
    case 'octa':
      return <octahedronGeometry args={[1, 0]} />
    case 'torus':
      return <torusGeometry args={[0.8, 0.28, 10, 26]} />
    default:
      return <tetrahedronGeometry args={[1, 0]} />
  }
}

export default function FloatingGeometry({ reduced = false }) {
  const meshes = useRef([])

  const items = useMemo(
    () =>
      DEFS.map((d, i) => ({
        ...d,
        phase: i * 1.7,
        rotAxis: i % 2 === 0 ? [0.12, 0.2, 0] : [0, 0.16, 0.1],
      })),
    []
  )

  useFrame((state) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    items.forEach((item, i) => {
      const m = meshes.current[i]
      if (!m) return
      m.rotation.x += item.rotAxis[0] * 0.01
      m.rotation.y += item.rotAxis[1] * 0.01
      m.position.y = item.pos[1] + Math.sin(t * item.speed + item.phase) * 0.45
    })
  })

  return (
    <group>
      {items.map((item, i) => (
        <mesh
          key={i}
          ref={(el) => (meshes.current[i] = el)}
          position={item.pos}
          scale={item.scale}
          rotation={[i * 0.7, i * 1.3, 0]}
        >
          <Geometry kind={item.kind} />
          <meshBasicMaterial
            color={item.color}
            wireframe
            transparent
            opacity={item.opacity}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}