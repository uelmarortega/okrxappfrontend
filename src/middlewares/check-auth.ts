import { authStore } from '@/stores/auth'
import { notificationStore } from '@/stores/notification'

export default async (to: any, from: any, next: any) => {
  const auth_store = authStore()
  if (!auth_store.check) {
    if (auth_store.token) {
      await auth_store.fetchAccounts()
    }

    if (to.query.switch_user_id) {
      authStore().switchAccount(to.query.switch_user_id)
    }

    if (auth_store.check) {
      notificationStore().listen()
    }
  }

  next()
}
