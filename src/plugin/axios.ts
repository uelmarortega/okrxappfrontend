import axios from 'axios'
import Swal from 'sweetalert2'
import routerPlugin from '@/router'

// store
import { authStore } from '@/stores/auth'
import dothisAxiosInterceptor from '@/composables/utils/dothis/useAxiosInterceptor'
import { useToast } from 'vue-toast-notification'

export default function (app: any) {
  // Request interceptor
  axios.interceptors.request.use((request) => {
    const auth_store = authStore()
    const token = auth_store.token

    if (request.url?.charAt(0) == '/' || request.url?.match(import.meta.env.VITE_APP_URL) || request.url?.match(import.meta.env.VITE_BACKEND_URL)) {
      if (token && !request.headers.Authorization) {
        // @ts-ignore
        request.headers.Authorization = `Bearer ${token}`
      }

      // @ts-ignore
      request.headers['X-Socket-Id'] = window.Echo.socketId()
      request.headers['Access-Control-Max-Age'] = 7200
      request.headers['Accept'] = 'application/json'
    } else {
      dothisAxiosInterceptor().modifyRequest(request)
    }


    // @ts-ignore
    request.headers.OrganizationUUID =
      app.config.globalProperties.$route?.params?.uuid || auth_store.currentOrganization?.uuid

    // override url when on local env
    if (import.meta.env.VITE_APP_ENV == 'local' && request.url?.indexOf('/') == 0) {
      request.url = import.meta.env.VITE_BACKEND_URL + request.url
    }

    return request
  })

  // Response interceptor
  axios.interceptors.response.use(
    (response) => {
      return response
    },
    (error) => {
      const auth_store = authStore()

      if (error.response) {
        const { status, data: { message } } = error.response
        if (
          status === 401 &&
          auth_store.token &&
          (
            error.config?.url?.charAt(0) == '/' ||
            error.config?.url?.match(import.meta.env.VITE_APP_URL) ||
            error.config?.url?.match(import.meta.env.VITE_BACKEND_URL)
          )
        ) {
          if (!auth_store.revokeToken(auth_store.user_id || 0)) {
            Swal.fire({
              icon: 'warning',
              title: 'Login expired!',
              text: 'Your login access has expired. Please login again.',
              reverseButtons: true,
              confirmButtonText: 'ok'
            }).then(() => {
              window.location.reload()
            })
          } else {
            window.location.reload()
          }
        }

        if (status >= 500) {
          serverError(error.response)
        }

        if (status == 403) {
            if (message.includes('You do not have access to this product.')) {
              const router = routerPlugin.router
              console.log(router)
              router.push({ name: 'no-product-access', params: { uuid: auth_store.currentOrganization?.uuid } })
            }
        }
      }

      return Promise.reject(error)
    }
  )
}

let serverErrorModalShown = false
async function serverError(response: any) {
  if (serverErrorModalShown) {
    return
  }

  if ((response.headers['content-type'] || '').includes('text/html')) {
    const iframe = document.createElement('iframe')

    if (response.data instanceof Blob) {
      iframe.srcdoc = await response.data.text()
    } else {
      iframe.srcdoc = response.data
    }

    Swal.fire({
      html: iframe.outerHTML,
      confirmButtonText: 'Okay',
      customClass: { container: 'server-error-modal' },
      didDestroy: () => {
        serverErrorModalShown = false
      },
      grow: 'fullscreen',
      padding: 0
    })

    serverErrorModalShown = true
  } else {
    toast.error('Something went wrong.<br><small style="font-size: 0.85em; opacity: 0.9;">This error has been reported and our developers will be fixing it.</small>', {
      position: 'top-right',
      duration: 3000
    })
  }
}
