import { authStore } from '@/stores/auth'
import Cookies from 'js-cookie'

export default async (to: any, from: any, next: any) => {
  const auth_store = authStore()
  const urlObj = new URL(window.location.href);
  const params = new URLSearchParams(urlObj.search);
  const token = params.get('token');

  if (token != null ) {
    await auth_store.authenticateWithToken(token)
    next()
  } else if (!auth_store.check) {
    Cookies.set('intended_url', to.path)
    next({ name: 'login', replace: true })
  } else {
    next()
  }
}
