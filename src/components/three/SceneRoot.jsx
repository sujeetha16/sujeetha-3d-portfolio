import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useAppState } from '../../hooks/useAppState'
import ParticleField from './ParticleField'
import NeuralNetwork from './NeuralNetwork'
import FloatingGeometry from './FloatingGeometry'
import CameraRig from './CameraRig'

/** Per-tier scene budgets. */
const BUDGETS = {
  high: { particles: 2400, clusters: 5, perCluster: 14, dpr: [1, 2], antialias: true },
  medium: { particles: 1300, clusters: 4, perCluster: 11, dpr: [1, 1.5], antialias: true },
  low: { particles: 550, clusters: 3, perCluster: 8, dpr: 1, antialias: false },
}

function SceneContents({ tier, reduced }) {
  const b = BUDGETS[tier]
  return (
    <>
      <fog attach="fog" args={['#04060c', 11, 30]} />
      <CameraRig reduced={reduced} />
      <ParticleField count={b.particles} />
      <NeuralNetwork clusters={b.clusters} perCluster={b.perCluster} />
      <FloatingGeometry reduced={reduced} />
    </>
  )
}

/**
 * Fixed full-viewport WebGL backdrop behind all content.
 * Scales complexity by device tier; renders a static frame under
 * prefers-reduced-motion (frameloop="demand").
 */
export default function SceneRoot() {
  const { tier, reducedMotion } = useAppState()
  const b = BUDGETS[tier]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-hero-vignette"
    >
      <Canvas
        dpr={b.dpr}
        gl={{
          antialias: b.antialias,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{ position: [0, 0, 9], fov: 55, near: 0.1, far: 60 }}
        frameloop={reducedMotion ? 'demand' : 'always'}
        style={{ pointerEvents: 'none' }}
      >
        <Suspense fallback={null}>
          <SceneContents tier={tier} reduced={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}