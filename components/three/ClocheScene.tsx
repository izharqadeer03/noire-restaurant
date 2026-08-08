'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { pointerState, scrollState } from '@/lib/scroll-state'
import { clamp } from '@/lib/utils'

/* ------------------------------------------------------------------ geometry */

/** Half-profile of a fine-dining plate, revolved around Y. */
function usePlateProfile(): THREE.Vector2[] {
  return useMemo(
    () =>
      [
        [0.0, 0.0],
        [0.5, 0.008],
        [0.78, 0.028],
        [0.96, 0.082],
        [1.08, 0.15],
        [1.13, 0.163],
        [1.115, 0.142],
        [1.02, 0.078],
        [0.86, 0.03],
        [0.5, 0.004],
        [0.0, -0.012],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  )
}

/** Quarter-ellipse dome for the cloche, plus a small flared foot. */
function useClocheProfile(radius = 0.92, height = 0.72): THREE.Vector2[] {
  return useMemo(() => {
    const points: THREE.Vector2[] = []
    const steps = 26
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * (Math.PI / 2)
      points.push(new THREE.Vector2(radius * Math.sin(a), height * Math.cos(a)))
    }
    points.push(new THREE.Vector2(radius + 0.035, 0.028))
    points.push(new THREE.Vector2(radius + 0.035, 0.004))
    return points
  }, [radius, height])
}

/* -------------------------------------------------------------------- pieces */

function Plate() {
  const profile = usePlateProfile()
  return (
    <mesh receiveShadow castShadow position={[0, -0.4, 0]}>
      <latheGeometry args={[profile, 96]} />
      <meshPhysicalMaterial
        color="#221a1c"
        roughness={0.42}
        metalness={0.05}
        clearcoat={0.85}
        clearcoatRoughness={0.22}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function Cloche() {
  const group = useRef<THREE.Group>(null)
  const profile = useClocheProfile()

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    // Hero-local scroll: 0 at the top, 1 by the time the hero has left.
    const lift = clamp(scrollState.y / (window.innerHeight * 0.9), 0, 1)

    group.current.position.y = -0.38 + Math.sin(t * 0.55) * 0.022 + lift * 1.05
    group.current.rotation.y = t * 0.14 + lift * 1.4
    group.current.rotation.z = Math.sin(t * 0.4) * 0.012 + lift * 0.12
  })

  return (
    <group ref={group}>
      {/* Oxblood lacquer, not red chrome: part-metalness under a full clearcoat
          keeps the burgundy readable instead of collapsing into a dark mirror. */}
      <mesh castShadow>
        <latheGeometry args={[profile, 96]} />
        <meshPhysicalMaterial
          color="#7e2434"
          metalness={0.45}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={1.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Stem + knob */}
      <mesh position={[0, 0.735, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.07, 24]} />
        <meshPhysicalMaterial
          color="#68202d"
          metalness={0.5}
          roughness={0.24}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          envMapIntensity={1.35}
        />
      </mesh>
      {/* The finial is the one bright claret note — it catches the key light. */}
      <mesh position={[0, 0.815, 0]} castShadow>
        <sphereGeometry args={[0.075, 32, 24]} />
        <meshPhysicalMaterial
          color="#c45a68"
          metalness={0.6}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.7}
        />
      </mesh>
    </group>
  )
}

/** A soft key light that tracks the cursor, so the lacquer stays alive. */
function PointerKeyLight() {
  const light = useRef<THREE.PointLight>(null)
  useFrame(() => {
    if (!light.current) return
    light.current.position.x = THREE.MathUtils.lerp(
      light.current.position.x,
      pointerState.x * 3.2,
      0.05,
    )
    light.current.position.y = THREE.MathUtils.lerp(
      light.current.position.y,
      1.4 - pointerState.y * 1.6,
      0.05,
    )
  })
  return (
    <pointLight
      ref={light}
      position={[1.6, 1.4, 2.2]}
      intensity={16}
      color="#ffd2c4"
      distance={9}
      decay={2}
    />
  )
}

/** Tilts the whole rig toward the cursor — parallax without moving the camera. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!group.current) return
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointerState.y * 0.13,
      0.045,
    )
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointerState.x * 0.2,
      0.045,
    )
  })
  return <group ref={group}>{children}</group>
}

/* --------------------------------------------------------------------- scene */

/** `active` is driven by an IntersectionObserver so the GPU idles off-screen. */
export default function ClocheScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      shadows
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.42, 3.55], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <Rig>
          <Plate />
          <Cloche />
          <ContactShadows
            position={[0, -0.42, 0]}
            opacity={0.62}
            scale={7}
            blur={2.6}
            far={2.2}
            resolution={512}
            color="#000000"
          />
        </Rig>

        <PointerKeyLight />
        <ambientLight intensity={0.25} />

        {/* Baked once: the lightformers never move, so there is nothing to re-render. */}
        <Environment resolution={256} frames={1}>
          <color attach="background" args={['#050505']} />
          {/* Broad top key */}
          <Lightformer
            intensity={2.4}
            form="rect"
            scale={[8, 3, 1]}
            position={[0, 5, -2]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Vertical streaks — these are what read as brushed metal */}
          <Lightformer
            intensity={3.2}
            form="rect"
            scale={[0.35, 6, 1]}
            position={[-3, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            intensity={2.6}
            form="rect"
            scale={[0.25, 5, 1]}
            position={[3.2, 0.6, 1.4]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          {/* Warm bounce from the front-left, cool rim from behind */}
          <Lightformer
            intensity={1.6}
            form="circle"
            scale={3}
            position={[-2, -1, 3]}
            color="#ffc0ae"
          />
          <Lightformer
            intensity={1.1}
            form="rect"
            scale={[5, 2, 1]}
            position={[0, 1, -4]}
            color="#8fa3b8"
          />
        </Environment>
      </Suspense>
    </Canvas>
  )
}
