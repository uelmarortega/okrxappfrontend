import { authStore } from "@/stores/auth";
// @ts-ignore
import * as Vapor from 'laravel-vapor';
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
       //  @ts-ignore
      Vapor.store(file, {
        progress: (progress:any) => {
         
          if (options.progress) {
            options.progress(progress);
          }
        },
           //  @ts-ignore
        signedStorageUrl: `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}${(options?.signedStorageUrl || '/api/vapor/signed-storage-url')}`,
        headers: {
          Authorization: `Bearer ${authStore().token}`
        }
      }).then((response:any) => {
        resolve(response)
      })
      .catch((err:any)=> {
        reject(err)
      })
    })
  }

  const createThumbnail = (canvas:any, options:options = {}) => {
    return new Promise((resolve, reject) => {
       //  @ts-ignore
      Vapor.store(usePictureFormatter().dataURLToBlob(usePictureFormatter().downScaleCanvas(canvas, 0.5).toDataURL('image/jpeg')), {
        progress: (progress:any) => {
          if (options.progress) {
            options.progress(progress);
          }
        },
           //  @ts-ignore
        signedStorageUrl: `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}${(options?.signedStorageUrl || '/api/vapor/signed-storage-url')}`,
        headers: {
          Authorization: `Bearer ${authStore().token}`
        }
      }).then((response:any) => {
        resolve(response)
      })
      .catch((err:any) => {
        reject(err)
      })
  })
  }

  return {
    uploadHandler,
    createThumbnail
  };
};