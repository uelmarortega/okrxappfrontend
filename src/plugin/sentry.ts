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
          Sentry.replayIntegration(),
          Sentry.vueIntegration({
            tracingOptions: {
              trackComponents: true,
            },
          }),
        ],
        // Session Replay
        replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
        replaysOnErrorSampleRate: 1.0 // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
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