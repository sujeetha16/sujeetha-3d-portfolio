import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Deterministic PRNG so the network layout is stable across renders. */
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
 * Neural-network-inspired structure: clustered nodes with synaptic
 * connections, rendered as instanced spheres + additive line segments.
 */
export default function NeuralNetwork({ clusters = 5, perCluster = 14 }) {
  const group = useRef()
  const meshRef = useRef()
  const lineMat = useRef()
  const nodeCount = clusters * perCluster

  const { nodePositions, linePositions } = useMemo(() => {
    const rng = mulberry32(42)
    const nodes = []
    const centers = []

    for (let c = 0; c < clusters; c++) {
      const angle = (c / clusters) * Math.PI * 2
      const cx = Math.cos(angle) * (5.5 + (c % 2) * 1.6)
      const cz = Math.sin(angle) * (4.5 + (c % 2) * 1.2) - 2
      const cy = (rng() - 0.5) * 5
      centers.push([cx, cy, cz])
      for (let i = 0; i < perCluster; i++) {
        nodes.push([
          cx + (rng() - 0.5) * 3.4,
          cy + (rng() - 0.5) * 2.8,
          cz + (rng() - 0.5) * 3.4,
        ])
      }
    }

    const lines = []
    for (let c = 0; c < clusters; c++) {
      const start = c * perCluster
      for (let i = 0; i < perCluster; i++) {
        const a = nodes[start + i]
        const b = nodes[start + ((i + 1) % perCluster)]
        lines.push(...a, ...b)
        if (rng() < 0.4) {
          const r = start + Math.floor(rng() * perCluster)
          lines.push(...a, ...nodes[r])
        }
      }
    }
    // Inter-cluster spine
    for (let c = 0; c < clusters; c++) {
      lines.push(...centers[c], ...centers[(c + 1) % clusters])
    }

    return {
      nodePositions: new Float32Array(nodes.flat()),
      linePositions: new Float32Array(lines),
    }
  }, [clusters, perCluster])

  // Place instanced nodes once
  useLayoutEffect(() => {
    if (!meshRef.current) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < nodeCount; i++) {
      dummy.position.set(
        nodePositions[i * 3],
        nodePositions[i * 3 + 1],
        nodePositions[i * 3 + 2]
      )
      const s = 0.5 + Math.random() * 0.9
      dummy.scale.setScalar(s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [nodePositions, nodeCount])

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y -= delta * 0.014
    if (lineMat.current) {
      lineMat.current.opacity =
        0.13 + Math.sin(state.clock.elapsedTime * 0.8) * 0.045
    }
  })

  return (
    <group ref={group}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, nodeCount]} frustumCulled={false}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#7fa4ff" transparent opacity={0.85} />
      </instancedMesh>

      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          ref={lineMat}
          color="#4f7cff"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  )
}