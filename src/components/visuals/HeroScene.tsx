import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Component, useMemo, useRef, type ReactNode } from 'react'
import { AdditiveBlending, Color, type Group, type ShaderMaterial } from 'three'
import { useMotion } from '../../hooks/motion'

const SPHERE_POINTS = 5200
const RING_POINTS = 2400

// Points breathe outwards along their normal; size shrinks with distance.
const vertexShader = /* glsl */ `
  uniform float uTime;
  attribute float aRandom;
  varying float vMix;
  varying float vDepth;

  void main() {
    vec3 p = position;
    float wave = sin(p.y * 2.2 + uTime * 0.8) * 0.12 + sin(p.x * 3.1 + uTime * 0.55) * 0.07;
    p += normalize(p) * wave;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.4 + aRandom * 3.6) * (8.0 / -mv.z);
    vMix = aRandom;
    vDepth = smoothstep(-9.0, -3.5, mv.z);
  }
`

// Soft round points, warm gradient from ember to honey, dimmer at the back.
const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vMix;
  varying float vDepth;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d) * (0.35 + 0.85 * vDepth);
    gl_FragColor = vec4(mix(uColorA, uColorB, vMix), alpha);
  }
`

/** Evenly spread points on a sphere (Fibonacci lattice) plus a tilted ring. */
function buildGeometry(): { positions: Float32Array; randoms: Float32Array } {
  const total = SPHERE_POINTS + RING_POINTS
  const positions = new Float32Array(total * 3)
  const randoms = new Float32Array(total)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < SPHERE_POINTS; i++) {
    const y = 1 - (i / (SPHERE_POINTS - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const theta = golden * i
    positions.set([Math.cos(theta) * radius * 2.1, y * 2.1, Math.sin(theta) * radius * 2.1], i * 3)
    randoms[i] = Math.random()
  }
  for (let i = 0; i < RING_POINTS; i++) {
    const angle = (i / RING_POINTS) * Math.PI * 2
    const spread = 3.1 + (Math.random() - 0.5) * 0.5
    const index = SPHERE_POINTS + i
    positions.set([Math.cos(angle) * spread, (Math.random() - 0.5) * 0.08, Math.sin(angle) * spread], index * 3)
    randoms[index] = Math.random()
  }
  return { positions, randoms }
}

function ParticleSphere() {
  const group = useRef<Group>(null)
  const material = useRef<ShaderMaterial>(null)
  const { size } = useThree()
  const { positions, randoms } = useMemo(buildGeometry, [])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new Color('#f2a07b') },
      uColorB: { value: new Color('#f8d364') },
    }),
    [],
  )

  // On wide screens the sphere sits behind the phone on the right.
  const offsetX = size.width >= 1024 ? 2.2 : 0

  useFrame((state, delta) => {
    if (!group.current || !material.current) return
    material.current.uniforms.uTime.value += delta
    // Scroll speeds up the spin; the pointer tilts the whole object.
    const scrollBoost = Math.min(window.scrollY / 600, 2)
    group.current.rotation.y += delta * (0.08 + scrollBoost * 0.25)
    group.current.rotation.x += (state.pointer.y * 0.25 - group.current.rotation.x) * 0.05
    group.current.rotation.z += (-state.pointer.x * 0.15 - group.current.rotation.z) * 0.05
  })

  return (
    <group ref={group} position={[offsetX, 0, 0]} rotation={[0.35, 0, 0.1]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  )
}

/** Shown when WebGL is unavailable or the scene crashes. */
function StillGlow() {
  return (
    <div className="absolute inset-0">
      <div className="absolute right-[10%] top-1/4 h-[32rem] w-[32rem] rounded-full bg-ember/20 blur-[140px]" />
    </div>
  )
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    // Not swallowed silently: log it, then show the still fallback.
    console.error('Hero scene failed, showing still fallback.', error)
  }

  render() {
    return this.state.failed ? <StillGlow /> : this.props.children
  }
}

/**
 * Full-bleed WebGL background for the 3D variant: ~7,600 glowing points form
 * a breathing sphere with a ring. Pauses (renders on demand only) when the
 * visitor pauses animations or prefers reduced motion.
 */
export default function HeroScene() {
  const { paused } = useMotion()
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <SceneBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          frameloop={paused ? 'demand' : 'always'}
          fallback={<StillGlow />}
        >
          <ParticleSphere />
        </Canvas>
      </SceneBoundary>
    </div>
  )
}
