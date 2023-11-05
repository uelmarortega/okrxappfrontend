import { authStore } from '@/stores/auth'

export default (to: any, from: any, next: any) => {
  const auth_store = authStore()
  if (!auth_store.check) {
    next({ name: 'login', replace: true })
  } else {
    next()
  }
}
