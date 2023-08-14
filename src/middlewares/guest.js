import { authStore } from '@/stores/auth'

export default (to, from, next) => {
  const auth_store = authStore()
  if (auth_store.check && to.query.force == undefined) {
    next({ name: 'organization_selection', replace: true })
  } else {
    next()
  }
}
