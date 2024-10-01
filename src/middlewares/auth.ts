import { authStore } from '@/stores/auth'
import Cookies from 'js-cookie'

export default (to: any, from: any, next: any) => {
  const auth_store = authStore()
  const urlObj = new URL(window.location.href);
  const params = new URLSearchParams(urlObj.search);

  if (params.has('token')) {
    auth_store.authenticateWithToken(params.get('token'))
    next()
  } else if (!auth_store.check) {
    Cookies.set('intended_url', to.path)
    next({ name: 'login', replace: true })
  } else {
    next()
  }
}
