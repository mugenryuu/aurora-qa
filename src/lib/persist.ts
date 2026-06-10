const STORAGE_PREFIX = "aurora-qa:result:"

export function saveResult(key: string, data: unknown) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data))
  } catch {}
}

export function loadResult(key: string): unknown | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearResult(key: string) {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_PREFIX + key)
}
