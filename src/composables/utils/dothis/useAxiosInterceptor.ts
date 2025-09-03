import { authStore } from "@/stores/auth"

export default function useAxiosInterceptor() {
  function modifyRequest(request: any) {
    console.log(request.url.includes(import.meta.env.VITE_DTT_API_URL))
    if (request.url.includes(import.meta.env.VITE_DTT_API_URL)) {
      console.log('modifyRequest', request)
      // use goteam_token from local storage
      const goteam_token = window.localStorage.getItem('goteam_token')
      if (goteam_token) {
        request.headers.Authorization = `Bearer ${goteam_token}`
      }

      request.headers['X-DTT-ORG'] = authStore().currentOrganization?.subdomain
    }
  }

  return {
    modifyRequest
  }
}