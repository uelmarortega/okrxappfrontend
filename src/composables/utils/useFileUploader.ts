import { authStore } from "@/stores/auth";
import Vapor from 'laravel-vapor';

/**
 * A composable for formatting dates.
 *
 * @returns {object}
 */
export const useFileUploader = () => {
  const uploadFile = (file, options = {}) => {
    return new Promise((resolve, reject) => {
      Vapor.store(file, {
        progress: progress => {
          if (options.progress) {
            options.progress(progress);
          }
        },
        signal: options.abort_controller ? options.abort_controller.signal : null,
        signedStorageUrl: import.meta.env.VITE_API_URL+(options?.signedStorageUrl || '/api/vapor/signed-storage-url'),
        headers: {
          Authorization: `Bearer ${authStore().token}`
        }
      }).then(response => {
        console.log(response)
        resolve(response)
      })
      .catch(err => {
        reject(err)
      })
    })
  }

  return {
    uploadFile,
  };
};