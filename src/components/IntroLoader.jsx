import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'

// A slowly rotating wireframe globe wrapped in an orbiting point cloud —
// a "global trade network" motif rendered with three.js.
function GlobeFX() {
  const wire = useRef()
  const dots = useRef()

  // Fibonacci-sphere distribution for evenly-spread "ports".
  const positions = useMemo(() => {
    const N = 700
    const arr = new Float32Array(N * 3)
    const golden = Math.PI * (1 + Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / N)
      const theta = golden * i
      const r = 1.42
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi)
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [])

  useFrame((_, dt) => {
    if (wire.current) wire.current.rotation.y += dt * 0.35
    if (dots.current) {
      dots.current.rotation.y -= dt * 0.22
      dots.current.rotation.x = 0.35
    }
  })

  return (
    <group>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial wireframe color="#2563eb" transparent opacity={0.45} />
      </mesh>
      <points ref={dots}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.028} color="#8bceff" sizeAttenuation transparent opacity={0.9} />
      </points>
    </group>
  )
}

export default function IntroLoader() {
  const { progress, active } = useProgress()
  // loading -> fading -> gone
  const [phase, setPhase] = useState('loading')
  const mounted = useRef(Date.now())

  // Begin fading once everything is loaded (with a minimum on-screen time).
  useEffect(() => {
    if (progress >= 100 && !active) {
      const elapsed = Date.now() - mounted.current
      const t = setTimeout(() => setPhase('fading'), Math.max(0, 700 - elapsed))
      return () => clearTimeout(t)
    }
  }, [progress, active])

  useEffect(() => {
    if (phase === 'fading') {
      const t = setTimeout(() => setPhase('gone'), 700)
      return () => clearTimeout(t)
    }
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-gradient-to-b from-[#0a2a4f] via-[#0d3a6b] to-[#06192f] transition-opacity duration-700"
      style={{ opacity: phase === 'fading' ? 0 : 1 }}
    >
      <Canvas
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 2]}
      >
        <GlobeFX />
      </Canvas>

      {/* ADK wordmark + loading bar — one block, centered in the viewport */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-gutter">
        <div className="adk-shimmer font-display-lg text-[72px] leading-none font-extrabold tracking-tight">
          ADK
        </div>
        <div className="mt-xs font-label-md text-label-md text-white/70 tracking-[0.4em] uppercase">
          International
        </div>

        <div className="mt-xl w-56 h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#8bceff] to-white transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-sm font-label-sm text-label-sm text-white/60 tracking-wider">
          {Math.round(progress)}% · Charting global trade routes
        </div>
      </div>
    </div>
  )
}
