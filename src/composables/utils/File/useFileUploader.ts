import { authStore } from '@/stores/auth'
// @ts-ignore
import * as Vapor from 'laravel-vapor'

/**
 * A composable for formatting dates.
 *
 * @returns {object}
 */
export const useFileUploader = () => {
  type options = {
    progress?: Function
    abort_controller?: AbortController | null
    signedStorageUrl?: any
    [key: string]: any
  }
  
  const uploadFile = (file: any, options: options = {}) => {
    return new Promise((resolve, reject) => {
      //  @ts-ignore
      Vapor.store(file, {
        progress: (progress: any) => {
          if (options.progress) {
            options.progress(progress)
          }
        },
        //  @ts-ignore
        signedStorageUrl: `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}${(options?.signedStorageUrl || '/api/vapor/signed-storage-url')}`,
        headers: {
          Authorization: `Bearer ${authStore().token}`
        }
      })
        .then((response: any) => {
          resolve(response)
        })
        .catch((err: any) => {
          reject(err)
        })
    })
  }

  return {
    uploadFile,
  }
}
