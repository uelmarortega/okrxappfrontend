import BasePusher from 'pusher-js'
import InitializeLaravelEcho from '../lib/InitializeLaravelEcho'
import BaseForm from '@/lib/Form'
import { SelfieSegmentation, type Results } from '@mediapipe/selfie_segmentation'
import BaseSwal from 'sweetalert2'
import { useToast, type ToastPluginApi }  from 'vue-toast-notification'

;(window as any).Pusher = BasePusher
;(window as any).Form = BaseForm
;(window as any).Swal = BaseSwal
;(window as any).toast = useToast()
;(window as any).initializeSelfieSegmentation
// @ts-ignore
;(window as any).ProdCamp = ProdCamp
;(window as any).ProdCampSettings = ProdCampSettings

declare global {
  class Form extends BaseForm {}
  class Pusher extends BasePusher {}

  let initializeSelfieSegmentation: Function
  let selfieSegmentation: SelfieSegmentation
  let selfieSegmentationOnResults: Function
  let Swal: typeof BaseSwal
  let toast: ToastPluginApi
  let ProdCamp: any
  let ProdCampSettings: any
}

(window as any).selfieSegmentationOnResults = () => {}
(window as any).initializeSelfieSegmentation = async function () {
  if ((window as any).selfieSegmentation == null) {
    // @ts-ignore
    (window as any).selfieSegmentation = new (SelfieSegmentation || window.SelfieSegmentation)({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`
      }
    })

    selfieSegmentation.setOptions({
      modelSelection: 1
    })

    selfieSegmentation.onResults((results: Results) => {
      if ((window as any).selfieSegmentationOnResults) {
        ;(window as any).selfieSegmentationOnResults(results)
      }
    })
  }
}

InitializeLaravelEcho()
