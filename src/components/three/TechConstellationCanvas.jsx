import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'
import { TECH_CATEGORIES } from '../../data/site-content'

/** Deterministic PRNG for stable layouts. */
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Builds the constellation graph:
 * one hub per category on a ring + item nodes scattered around each hub,
 * with hub↔item and hub↔core connections.
 */
function buildGraph() {
  const rng = mulberry32(7)
  const nodes = [] // {id,label,color,pos,size,isHub}
  const lines = []

  // Core
  nodes.push({ id: 'core', label: 'STACK', color: '#ffffff', pos: [0, 0, 0], size: 1.5, isHub: true })

  TECH_CATEGORIES.forEach((cat, ci) => {
    const angle = (ci / TECH_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2
    const r = 3.4
    const hub = [
      Math.cos(angle) * r,
      (rng() - 0.5) * 1.6,
      Math.sin(angle) * r * 0.85,
    ]
    nodes.push({
      id: cat.id,
      label: cat.label.toUpperCase(),
      color: cat.color,
      pos: hub,
      size: 2.4,
      isHub: true,
    })
    lines.push([0, 0, 0], hub)

    cat.items.forEach((item) => {
      const p = [
        hub[0] + (rng() - 0.5) * 3.0,
        hub[1] + (rng() - 0.5) * 2.2,
        hub[2] + (rng() - 0.5) * 3.0,
      ]
      nodes.push({ id: `${cat.id}:${item}`, label: item, color: cat.color, pos: p, size: 1, isHub: false })
      lines.push(...hub, ...p)
    })
  })

  return {
    nodes,
    linePositions: new Float32Array(lines.flat()),
  }
}

function Node({ node, hovered, setHovered, showLabel }) {
  const ref = useRef()
  const active = hovered === node.id

  useFrame((_, delta) => {
    if (!ref.current) return
    const goal = active ? node.size * 1.45 : node.size
    const s = THREE.MathUtils.lerp(ref.current.scale.x, goal, 1 - Math.pow(0.002, delta))
    ref.current.scale.setScalar(s)
  })

  return (
    <group position={node.pos}>
      <mesh
        ref={ref}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(node.id)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(null)
          document.body.style.cursor = ''
        }}
      >
        <sphereGeometry args={[node.isHub ? 0.16 : 0.075, 16, 16]} />
        <meshBasicMaterial color={active ? '#ffffff' : node.color} transparent opacity={active ? 1 : node.isHub ? 0.95 : 0.8} />
      </mesh>

      {/* Halo ring for hubs */}
      {node.isHub && (
        <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
          <torusGeometry args={[0.34, 0.006, 8, 48]} />
          <meshBasicMaterial color={node.color} transparent opacity={0.55} />
        </mesh>
      )}

      {(showLabel || node.isHub || active) && (
        <Html center distanceFactor={9} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div
            className={`whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide backdrop-blur-sm transition-colors ${
              active
                ? 'border-white/60 bg-ink/90 text-white shadow-glow'
                : 'border-white/10 bg-ink/70 text-slate-300'
            }`}
            style={!active && node.isHub ? { borderColor: `${node.color}66`, color: node.color } : undefined}
          >
            {node.label}
          </div>
        </Html>
      )}
    </group>
  )
}

function Constellation({ reduced }) {
  const group = useRef()
  const [hovered, setHovered] = useState(null)
  const { nodes, linePositions } = useMemo(buildGraph, [])

  useFrame((_, delta) => {
    if (!reduced && group.current && hovered === null) {
      group.current.rotation.y += delta * 0.12
    }
  })

  return (
    <group ref={group}>
      {nodes.map((n) => (
        <Node key={n.id} node={n} hovered={hovered} setHovered={setHovered} showLabel />
      ))}
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4f7cff" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

/**
 * Interactive 3D technology constellation.
 * Loaded lazily (React.lazy) so drei stays out of the initial bundle.
 */
export default function TechConstellationCanvas({ reduced = false, lowTier = false }) {
  return (
    <Canvas
      dpr={[1, lowTier ? 1.25 : 1.75]}
      gl={{ antialias: !lowTier, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 1.6, 10], fov: 50 }}
      frameloop={reduced ? 'demand' : 'always'}
      style={{ touchAction: 'pan-y' }}
    >
      <fog attach="fog" args={['#04060c', 12, 26]} />
      <Constellation reduced={reduced} />
      {!lowTier && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reduced}
          autoRotateSpeed={0.5}
          rotateSpeed={0.55}
          makeDefault
        />
      )}
    </Canvas>
  )
}