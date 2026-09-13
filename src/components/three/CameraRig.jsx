import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Scroll- and pointer-driven cinematic camera.
 * - Pointer creates gentle parallax
 * - Page scroll drifts the camera through the 3D world (dolly + rise)
 */
export default function CameraRig({ reduced = false }) {
  const target = useRef(new THREE.Vector3(0, 0, 9))
  const look = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    if (reduced) return

    const doc = document.documentElement
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1)
    const scroll = window.scrollY / maxScroll // 0..1

    const px = state.pointer.x // -1..1
    const py = state.pointer.y

    target.current.set(
      px * 0.9,
      py * 0.55 + scroll * 1.4,
      9 - scroll * 2.4
    )

    // Frame-rate independent smoothing
    state.camera.position.lerp(target.current, 1 - Math.pow(0.0015, delta))

    look.current.set(state.camera.position.x * 0.25, scroll * 0.8, -4)
    state.camera.lookAt(look.current)
  })

  return null
}