import { authStore } from '@/stores/auth'

export default (to: any, from: any, next: any) => {
  const auth_store = authStore()

  if (auth_store.user && to.query.force == undefined) {
    next({ name: 'organization_selection', replace: true })
  } else {
    next()
  }
}
