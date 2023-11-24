import { authStore } from '@/stores/auth'
import Cookies from 'js-cookie'

export default (to: any, from: any, next: any) => {
  const auth_store = authStore()
  if (!auth_store.check) {
    Cookies.set('intended_url', to.path)
    next({ name: 'login', replace: true })
  } else {
    next()
  }
}
