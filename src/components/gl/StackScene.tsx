'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, type Group, type Mesh, type ShaderMaterial } from 'three'

/**
 * The Inference Stack, drawn as what it is: six plates of infrastructure with a
 * request pulse falling through them.
 *
 * Scroll position drives which plate is live. The progress value is read inside
 * the render loop, not pushed through React state, so scrolling never triggers a
 * re-render of the page.
 */

const LAYERS = [
  { id: 'Edge', y: 2.1, w: 5.4, d: 3.0 },
  { id: 'Router', y: 1.26, w: 5.0, d: 2.75 },
  { id: 'Scheduler', y: 0.42, w: 4.6, d: 2.5 },
  { id: 'Kernels', y: -0.42, w: 4.2, d: 2.25 },
  { id: 'Cache', y: -1.26, w: 3.8, d: 2.0 },
  { id: 'GPU', y: -2.1, w: 3.4, d: 1.75 },
]

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  precision mediump float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uActive;   // 0..1 how "lit" this plate is
  uniform float uIndex;    // 0..1 depth in the stack
  uniform float uBands;    // grid density along the plate
  uniform vec3  uIdle;
  uniform vec3  uHot;
  uniform float uOutline;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;

    // Rounded-rect signed distance
    vec2 q = abs(p) - vec2(0.86, 0.72);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float plate = 1.0 - smoothstep(0.0, 0.012, d);
    float edge = 1.0 - smoothstep(0.0, 0.022, abs(d + 0.014));

    // Request scan sweeping across the plate
    float scan = smoothstep(0.16, 0.0, abs(p.x - (fract(uTime * 0.35) * 2.4 - 1.2)));

    // Rack lines along the plate
    float bands = smoothstep(0.94, 1.0, abs(sin(vUv.y * uBands * 3.14159)));

    vec3 col = uIdle;
    col = mix(col, uHot, uActive * (0.18 + 0.5 * bands));
    col = mix(col, uHot, edge * (0.25 + 0.75 * uActive));
    col = mix(col, uHot, scan * uActive * 0.85);

    float alpha = (plate * (0.10 + 0.22 * uActive) + edge * (0.35 + 0.65 * uActive)) * uOutline;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`

function Plate({
  y,
  w,
  d,
  index,
  total,
  progress,
}: {
  y: number
  w: number
  d: number
  index: number
  total: number
  progress: React.RefObject<number>
}) {
  const matRef = useRef<ShaderMaterial>(null)
  const meshRef = useRef<Mesh>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uActive: { value: 0 },
      uIndex: { value: index / (total - 1) },
      uBands: { value: 6 + index * 3 },
      uIdle: { value: new Color('#cddcc7') },
      uHot: { value: new Color('#19e76e') },
      uOutline: { value: 1 },
    }),
    [index, total],
  )

  useFrame((state) => {
    const material = matRef.current
    const mesh = meshRef.current
    const t = state.clock.elapsedTime
    if (material) {
      material.uniforms.uTime!.value = t
      const p = progress.current ?? 0
      // Which plate is "live" for the current scroll position.
      const head = p * (total + 0.6) - 0.3
      const dist = Math.abs(head - index)
      material.uniforms.uActive!.value = Math.max(0, 1 - dist * 1.35)
    }
    if (mesh) {
      mesh.rotation.y = Math.sin(t * 0.22) * 0.12 + (progress.current ?? 0) * 0.9
      mesh.rotation.x = 0.42 - (progress.current ?? 0) * 0.22
    }
  })

  return (
    <mesh ref={meshRef} position={[0, y, 0]} rotation={[0.42, 0.3, 0]}>
      <planeGeometry args={[w, d]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={2}
      />
    </mesh>
  )
}

function Rig({ progress }: { progress: React.RefObject<number> }) {
  const group = useRef<Group>(null)
  useFrame((state) => {
    const g = group.current
    if (!g) return
    g.position.y = -0.2 - (progress.current ?? 0) * 0.5
    g.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.03
  })

  return (
    <group ref={group}>
      {LAYERS.map((layer, i) => (
        <Plate
          key={layer.id}
          y={layer.y}
          w={layer.w}
          d={layer.d}
          index={i}
          total={LAYERS.length}
          progress={progress}
        />
      ))}
    </group>
  )
}

export function StackScene({ progress }: { progress: React.RefObject<number> }) {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 7.4], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ pointerEvents: 'none' }}
    >
      <Rig progress={progress} />
    </Canvas>
  )
}
