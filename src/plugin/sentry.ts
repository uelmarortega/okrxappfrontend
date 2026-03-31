import { authStore } from '@/stores/auth'
import * as Sentry from '@sentry/vue'
import { watch } from 'vue'

export default {
  install: (app: any) => {
    // this will only run on production environment
    if (import.meta.env.VITE_ENV == 'production') {
      Sentry.init({
        app,
        dsn: "https://6416de0c00544b23d9c832e1b20e2359@o4511136154386432.ingest.us.sentry.io/4511136234274816",
        environment: 'production',
        // Setting this option to true will send default PII data to Sentry.
        // For example, automatic IP address collection on events
        sendDefaultPii: true,
        integrations: [
          Sentry.vueIntegration({
            tracingOptions: {
              trackComponents: true,
            },
          }),
        ],
      })

      watch(() => authStore().user, (user) => {
        if (user) {
          Sentry.setUser({
            id: user.user_id,
            username: user.profile?.full_name
          })
        }
      })
    }
  }
}