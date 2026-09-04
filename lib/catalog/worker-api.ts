import type { SupportedLocale } from "@/lib/domain/search"

export interface WorkerConfig {
  appName: string
  releaseModel: string
  quoteRequestLabel: string
  whatsapp: { e164: string; display: string }
  defaultLocale: string
  locales: Array<{ code: string; direction: string }>
  mediaOrigin: string
}

export function isWorkerApiConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_WORKER_API_URL?.trim()
}

export function getWorkerApiUrl(): string {
  const configured = process.env.NEXT_PUBLIC_WORKER_API_URL?.trim()
  if (configured) return configured.replace(/\/$/, "")
  return "https://api.sehzademobilya.com.tr"
}

export async function workerFetch(path: string): Promise<Response> {
  const url = new URL(path, getWorkerApiUrl())
  const response = await fetch(url.toString())
  return response
}

export async function fetchWorkerConfig(
  locale: SupportedLocale,
): Promise<WorkerConfig> {
  const response = await workerFetch(`/v1/config?locale=${locale}`)
  if (!response.ok) {
    throw new Error(`Worker config failed: ${response.status}`)
  }
  const body = (await response.json()) as { data: WorkerConfig }
  return body.data
}
