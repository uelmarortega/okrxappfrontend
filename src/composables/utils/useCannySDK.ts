import { ref } from "vue"


// stores
import { cannyStore } from '@/stores/canny'

// Extending the Window interface to include Canny
declare global {
  interface Window {
    Canny: (command: 'render' | 'initChangelog', options:
      | {
        boardToken: string
        ssoToken: string
        onLoadCallback: () => void
        theme: 'light' | 'dark'
      }
      | {
        appID: string
        position?: string
        align?: string
        theme: 'light' | 'dark'
      }
    ) => void
  }
}

type CallbackFunction = () => void

export function useCannySDK(boardToken?: string, theme: 'light' | 'dark' = 'light') {
  const isLoading = ref(false)
  const cannySSOTokenStore = cannyStore()
  const appID = "213d2e24-cecd-aa93-fc6c-7ccafa531752"

  function loadCannySDK(callback: CallbackFunction) {
    const sdkId = 'canny-jssdk'
    if (!document.getElementById(sdkId)) {
      const script = document.createElement('script')
      script.id = sdkId
      script.type = 'text/javascript'
      script.async = true
      script.src = 'https://canny.io/sdk.js'
      script.onload = () => {
        callback()
      }
      document.head.appendChild(script)
    }
    else {
      callback()
    }
  }

  function initCanny() {
    if (typeof window !== 'undefined') {
      isLoading.value = true
      loadCannySDK(() => {
        window.Canny('render', {
          boardToken: boardToken ?? '',
          ssoToken: cannySSOTokenStore.ssoToken,
          onLoadCallback: () => isLoading.value = false,
          theme,
        })
      })
    }
  }

  function initChangelog() {
    if (typeof window !== 'undefined') {
      loadCannySDK(() => {
        window.Canny('initChangelog', {
          appID,
          position: 'top',
          align: 'right',
          theme,
        })
      })
    }
  }

  return { initCanny, initChangelog, isLoading }
}
