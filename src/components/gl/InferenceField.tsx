'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import {
  Color,
  InstancedBufferAttribute,
  Matrix4,
  type InstancedMesh,
  type PlaneGeometry,
  type ShaderMaterial,
} from 'three'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

/**
 * "Inference is everything" — the hero field.
 *
 * The site reveals its hero with 128x32 #19E76E slabs. This takes that exact
 * motif and makes it behave like the thing it stands for: a lattice of GPU tiles
 * that a request wave travels through, flipping from sage to brand green as it
 * lands. Nothing on the page is decorative; the hero *is* the product diagram.
 *
 * One InstancedMesh, one ShaderMaterial, one draw call, no texture fetch, no
 * post-processing. Runs on the integrated GPU.
 */

const COLS = 22
const ROWS = 16
const COUNT = COLS * ROWS
const TILE_W = 0.3
const TILE_H = 0.075
const GAP_X = 0.115
const GAP_Y = 0.115

const vertexShader = /* glsl */ `
  attribute float aPhase;
  attribute float aSeed;

  uniform float uTime;
  uniform float uWave;
  uniform float uSpread;

  varying float vHeat;

  void main() {
    // Request wave travels left to right and wraps.
    float head = uWave * (1.0 + uSpread) - uSpread * 0.5;
    float d = head - aPhase;
    d = d - floor(d + 0.5);
    float dist = abs(d);

    float pulse = smoothstep(0.17, 0.0, dist);
    float idle = 0.5 + 0.5 * sin(uTime * 0.7 + aSeed * 6.2831);

    vHeat = clamp(pulse * 1.2 + idle * 0.06, 0.0, 1.0);

    vec3 pos = position;
    pos.x *= 1.0 + pulse * 0.14;
    pos.y *= 1.0 + pulse * 0.34;

    vec4 world = instanceMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * world;
  }
`

const fragmentShader = /* glsl */ `
  precision mediump float;

  varying float vHeat;

  uniform vec3 uIdle;
  uniform vec3 uIdleDeep;
  uniform vec3 uHot;

  void main() {
    vec3 col = mix(uIdleDeep, uIdle, smoothstep(0.0, 0.35, vHeat));
    col = mix(col, uHot, smoothstep(0.44, 1.0, vHeat));
    float alpha = mix(0.20, 0.92, smoothstep(0.0, 0.6, vHeat));
    gl_FragColor = vec4(col, alpha);
  }
`

function Field({ reduced }: { reduced: boolean }) {
  const wave = useRef(0)
  const meshRef = useRef<InstancedMesh>(null)
  const materialRef = useRef<ShaderMaterial>(null)
  const geometryRef = useRef<PlaneGeometry>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWave: { value: 0 },
      uSpread: { value: 0.55 },
      uIdle: { value: new Color('#b9c6b3') },
      uIdleDeep: { value: new Color('#cddcc7') },
      uHot: { value: new Color('#19e76e') },
    }),
    [],
  )

  // Per-instance phase + seed so the shader can stagger without a texture.
  useEffect(() => {
    const geometry = geometryRef.current
    if (!geometry) return
    const phase = new Float32Array(COUNT)
    const seed = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i += 1) {
      phase[i] = (i % COLS) / (COLS - 1)
      seed[i] = ((i * 2654435761) % 1000) / 1000
    }
    geometry.setAttribute('aPhase', new InstancedBufferAttribute(phase, 1))
    geometry.setAttribute('aSeed', new InstancedBufferAttribute(seed, 1))
  }, [])

  // Lay the tiles out once on mount.
  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const m = new Matrix4()
    let i = 0
    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        const x = (col - (COLS - 1) / 2) * (TILE_W + GAP_X)
        const y = ((ROWS - 1) / 2 - row) * (TILE_H + GAP_Y)
        m.makeTranslation(x, y, 0)
        mesh.setMatrixAt(i, m)
        i += 1
      }
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [])

  useFrame((state, delta) => {
    wave.current = (wave.current + delta * (reduced ? 0.02 : 0.085)) % 1
    const material = materialRef.current
    if (!material) return
    material.uniforms.uTime!.value = state.clock.elapsedTime
    material.uniforms.uWave!.value = wave.current
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <planeGeometry ref={geometryRef} args={[TILE_W, TILE_H]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </instancedMesh>
  )
}

/** Don't mount the canvas until the hero has actually been reached. */
function subscribeToHero(onChange: () => void): () => void {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

export function InferenceField({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion()
  const reachedHero = useSyncExternalStore(
    subscribeToHero,
    () => window.scrollY < window.innerHeight * 1.5,
    () => false,
  )

  return (
    <div className={className} aria-hidden="true">
      {reachedHero ? (
        <Canvas
          camera={{ position: [0, 0, 3.1], fov: 46 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          style={{ pointerEvents: 'none' }}
        >
          <Field reduced={reduced} />
        </Canvas>
      ) : null}
    </div>
  )
}