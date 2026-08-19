export class HttpError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

const DEFAULT_TIMEOUT_MS = 10_000

/** Thin fetch wrapper: JSON parsing, timeout, and a single typed error shape. */
export async function getJson<T>(url: string, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<T> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) {
      throw new HttpError(`Request failed with status ${response.status}`, response.status)
    }
    return (await response.json()) as T
  } catch (error) {
    if (error instanceof HttpError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new HttpError('Request timed out')
    }
    throw new HttpError(error instanceof Error ? error.message : 'Network error')
  } finally {
    clearTimeout(timeout)
  }
}
