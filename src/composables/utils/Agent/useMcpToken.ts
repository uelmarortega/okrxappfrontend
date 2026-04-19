// npm dependencies
import axios from 'axios'

// stores
import { authStore } from '@/stores/auth'

const RENEWAL_BUFFER_MS = 30_000

// Module-level singletons so every useMcpToken() call shares the same token.
let _token: string | null = null
let _expiresAt: number | null = null
let _pendingRequest: Promise<string> | null = null
let _renewalTimer: ReturnType<typeof setTimeout> | null = null

function isValid(): boolean {
  return _token !== null && _expiresAt !== null && Date.now() < _expiresAt
}

function scheduleRenewal(expiresIn: number): void {
  if (_renewalTimer !== null) clearTimeout(_renewalTimer)

  const delay = expiresIn * 1000 - RENEWAL_BUFFER_MS
  if (delay <= 0) return

  _renewalTimer = setTimeout(() => {
    _token = null
    _expiresAt = null
    _pendingRequest = null
    _renewalTimer = null
    fetchToken().catch(() => {
      // silent pre-fetch failure — getToken() will retry on the next actual call
    })
  }, delay)
}

async function fetchToken(): Promise<string> {
  const { data } = await axios.post<{ access_token: string; expires_in: number }>(
    `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/mcp/token`,
    {},
    {
      headers: {
        Authorization: `Bearer ${authStore().token}`,
      },
    },
  )

  _token = data.access_token
  _expiresAt = Date.now() + data.expires_in * 1000 - RENEWAL_BUFFER_MS
  scheduleRenewal(data.expires_in)

  return _token
}

export default function useMcpToken() {
  async function getToken(): Promise<string> {
    if (isValid()) return _token!

    if (_pendingRequest) return _pendingRequest

    _pendingRequest = fetchToken().finally(() => {
      _pendingRequest = null
    })

    return _pendingRequest
  }

  return { getToken }
}
