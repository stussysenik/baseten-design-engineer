export type DeploymentStatus = 'live' | 'scaling' | 'cold' | 'canary' | 'error'

export interface Deployment {
  id: string
  name: string
  model: string
  runtime: string
  status: DeploymentStatus
  replicas: string
  ttftMs: number
  throughput: number
  region: string
  accelerator: string
  updatedMin: number
}

export const deployments: Deployment[] = [
  { id: 'd1', name: 'qwen-32b-instruct', model: 'Qwen 3 32B', runtime: 'vLLM 0.11', status: 'live', replicas: '4 / 12', ttftMs: 162, throughput: 1420, region: 'us-west', accelerator: 'H100', updatedMin: 2 },
  { id: 'd2', name: 'embeddings-prod', model: 'BEI-large', runtime: 'BEI 2.1', status: 'live', replicas: '9 / 16', ttftMs: 158, throughput: 2310, region: 'us-east', accelerator: 'L40S', updatedMin: 4 },
  { id: 'd3', name: 'whisper-fleet', model: 'Whisper v3-turbo', runtime: 'TRT-LLM', status: 'scaling', replicas: '6 → 11', ttftMs: 288, throughput: 640, region: 'eu-west', accelerator: 'A100', updatedMin: 1 },
  { id: 'd4', name: 'glm-coding-canary', model: 'GLM-5.3', runtime: 'SGLang 0.5', status: 'canary', replicas: '1 · 5%', ttftMs: 171, throughput: 1180, region: 'us-west', accelerator: 'H200', updatedMin: 11 },
  { id: 'd5', name: 'tts-realtime', model: 'Dia-2', runtime: 'Custom', status: 'live', replicas: '3 / 8', ttftMs: 94, throughput: 410, region: 'apac', accelerator: 'L40S', updatedMin: 26 },
  { id: 'd6', name: 'flux-nightly', model: 'FLUX.2-dev', runtime: 'ComfyUI', status: 'cold', replicas: '0 / 4', ttftMs: 0, throughput: 0, region: 'us-east', accelerator: 'A100', updatedMin: 58 },
  { id: 'd7', name: 'rerank-search', model: 'bge-reranker-v3', runtime: 'BEI 2.1', status: 'live', replicas: '2 / 6', ttftMs: 41, throughput: 3890, region: 'eu-west', accelerator: 'L40S', updatedMin: 33 },
  { id: 'd8', name: 'deepseek-reasoner', model: 'DeepSeek V4', runtime: 'SGLang 0.5', status: 'error', replicas: '0 / 8', ttftMs: 0, throughput: 0, region: 'us-west', accelerator: 'H200', updatedMin: 47 },
]

export const statusMeta: Record<DeploymentStatus, { label: string; dot: string; text: string }> = {
  live: { label: 'Live', dot: 'bg-b-bgreen-500', text: 'text-b-bgreen-700' },
  scaling: { label: 'Scaling', dot: 'bg-b-bgreen-300', text: 'text-b-bgreen-800' },
  cold: { label: 'Cold', dot: 'bg-b-neutral-400', text: 'text-b-neutral-600' },
  canary: { label: 'Canary 5%', dot: 'bg-b-pink-500', text: 'text-b-pink-600' },
  error: { label: 'Error', dot: 'bg-[#DD403A]', text: 'text-[#B3261E]' },
}

export function histogram(seed: number, bars = 24): number[] {
  const out: number[] = []
  let s = seed
  for (let i = 0; i < bars; i += 1) {
    s = (s * 16807) % 2147483647
    const x = i / bars
    const bell = Math.exp(-Math.pow((x - 0.42) * 3.4, 2))
    out.push(Math.round((bell * 0.75 + (s % 1000) / 1000 * 0.25) * 100))
  }
  return out
}

export function sparkline(seed: number, points = 32): number[] {
  const out: number[] = []
  let s = seed
  let v = 50
  for (let i = 0; i < points; i += 1) {
    s = (s * 48271) % 2147483647
    v = Math.min(96, Math.max(8, v + ((s % 1000) / 1000 - 0.5) * 22))
    out.push(Math.round(v))
  }
  return out
}

export const logLines = [
  '14:02:11  scheduler   queue depth 12 → prewarming 2 replicas (us-west)',
  '14:02:09  router      canary glm-coding-canary holding at 5% · p99 242ms < 250ms slo',
  '14:01:58  kernels     fused attention profile matched · qwen-32b family v4',
  '14:01:44  cache       prefix hit 94.1% · system prompt reused across 9 replicas',
  '14:01:31  autoscale   embeddings-prod 7 → 9 replicas · target concurrency 32',
  '14:01:12  edge        tls handshake p99 8ms · 0 errors in window',
  '14:00:58  scheduler   whisper-fleet 6 → 11 · queue draining, eta 40s',
  '14:00:41  billing     metering checkpoint · 41.2M tokens this hour',
]
