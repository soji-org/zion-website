const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') ?? ''

type AppLinks = { ios?: string | null; android?: string | null }
type AppLinksResponse = (AppLinks & { data?: AppLinks | null }) | null

async function fetchAppLinks(): Promise<AppLinks> {
  if (!API_BASE) return {}
  try {
    const res = await fetch(`${API_BASE}/config/app-links`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(2500),
    })
    if (!res.ok) return {}
    const json = (await res.json()) as AppLinksResponse
    return json?.data ?? json ?? {}
  } catch {
    return {}
  }
}

export async function getStoreLinks() {
  const appLinks = await fetchAppLinks()
  return {
    ios:
      appLinks.ios ||
      process.env.NEXT_PUBLIC_IOS_APP_URL ||
      'https://apps.apple.com/app/nsppd/id6444704413',
    android:
      appLinks.android ||
      process.env.NEXT_PUBLIC_ANDROID_APP_URL ||
      'https://play.google.com/store/apps/details?id=com.consonant.soji',
  }
}
