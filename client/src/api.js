
import { useAuthStore } from './stores/auth'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? 'https://travelia-api-farzan.onrender.com/api' : 'http://localhost:4000/api')).replace(/\/$/, '')

export async function api(path, options = {}) {
  const auth = useAuthStore()

  const headers = { ...(options.headers || {}) }

  if (auth.token) {
    headers.Authorization = `Bearer ${auth.token}`
  }

  if (!(options.body instanceof FormData) && options.body) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'خطا در ارتباط با سرور')
  }

  return data
}

