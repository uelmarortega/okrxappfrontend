import { authStore } from "@/stores/auth";
import Vapor from 'laravel-vapor';
import { usePictureFormatter } from '@/composables/utils/usePictureFormatter'

/**
 * A composable for formatting dates.
 *
 * @returns {object}
 */
export const useFileUploader = () => {
  type options = {
    progress?: any,
    abort_controller?: AbortController | null,
    signedStorageUrl?: any
    [key:string] :any
  }

  const uploadHandler = (file: any, options:options = {}) => {
    return new Promise((resolve, reject) => {
      Vapor.store(file, {
        progress: progress => {
         
          if (options.progress) {
            options.progress(progress);
          }
        },
         //  @ts-ignore
        signal:options.abort_controller ? options.abort_controller.signal : undefined,
        signedStorageUrl: import.meta.env.VITE_BACKEND_URL+(options?.signedStorageUrl || '/api/vapor/signed-storage-url'),
        headers: {
          Authorization: `Bearer ${authStore().token}`
        }
      }).then(response => {
        resolve(response)
      })
      .catch(err => {
        reject(err)
      })
    })
  }

  const createThumbnail = (canvas:any, options:options = {}) => {
    return new Promise((resolve, reject) => {
       //  @ts-ignore
      Vapor.store(usePictureFormatter().dataURLToBlob(usePictureFormatter().downScaleCanvas(canvas, 0.5).toDataURL('image/jpeg')), {
        progress: progress => {
          if (options.progress) {
            options.progress(progress);
          }
        },
        signal: options.abort_controller ? options.abort_controller.signal : undefined,
        signedStorageUrl: import.meta.env.VITE_BACKEND_URL+(options?.signedStorageUrl || '/api/vapor/signed-storage-url'),
        headers: {
          Authorization: `Bearer ${authStore().token}`
        }
      }).then(response => {
        resolve(response)
      })
      .catch(err => {
        reject(err)
      })
  })
  }

  return {
    uploadHandler,
    createThumbnail
  };
};