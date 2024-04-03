// composables
import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { fileStore } from '@/stores/file/file'
import { addEventHandler, removeEventHandler, fileId } from './extensions/CustomKeyDownHandler'

export default function handleDrop(view: any, event: any, slice: any, moved: any) {
  if (!moved && event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
    // if dropping external files
    const file = event.dataTransfer.files[0] // the dropped file
    const size = parseFloat((file.size / 1024 / 1024).toFixed(4)) // get the file size in MB


    if ((file.type === 'image/jpeg' || file.type === 'image/png') && size < 10) {
      const id = fileId()
      addEventHandler(view, id)
      fileStore().fileStatus = 'uploading'
      // check valid image type under 10MB
      // check the dimensions
      const _URL = window.URL || window.webkitURL
      const img = new Image() /* global Image */
      img.src = _URL.createObjectURL(file)
      img.onload = function () {
        if (img.width > 5000 || img.height > 5000) {
          window.alert('Your images need to be less than 5000 pixels in height and width.') // display alert
        } else {
          // valid image so upload to server
          // uploadImage will be your function to upload the image to the server or s3 bucket somewhere
          useFileUploader()
            .uploadFile(file, {
              progress: () => {
                //
              }
            })
            .then((response: any) => {
              // acknowledge file
              const form = new Form({
                name: file.name,
                mime: file.type,
                size: file.size,
                file_key: response.key
              })
              fileStore()
                .post(form)
                .then((response: any) => {
                  // console.log(response)
                  // let image = new Image()
                  // image.onload = function () {
                  //   // place the now uploaded image in the editor where it was dropped
                  //   const { schema } = view.state
                  //   const coordinates = view.posAtCoords({
                  //     left: event.clientX,
                  //     top: event.clientY
                  //   })
                  //   const node = schema.nodes.image.create({ src: response }) // creates the image element
                  //   const transaction = view.state.tr.insert(coordinates.pos, node) // places it in the correct position
                  //   return view.dispatch(transaction)
                  // }
                  // image.src = response.route

                  // place the now uploaded image in the editor where it was dropped
                  const { schema } = view.state
                  const coordinates = view.posAtCoords({
                    left: event.clientX,
                    top: event.clientY
                  })
                  const node = schema.nodes.image.create({ src: import.meta.env.VITE_BACKEND_URL + response.route }) // creates the image element
                  const transaction = view.state.tr.insert(coordinates.pos, node) // places it in the correct position
                  fileStore().fileStatus = null
                  return view.dispatch(transaction)
                })

               
            })
            .catch(function (error) {
              if (error) {
                window.alert('There was a problem uploading your image, please try again.')
              }
            }).finally(() => { 
              removeEventHandler(view, id)
             
            })
        }
      }
    } else {
      window.alert('Images need to be in jpg or png format and less than 10mb in size.')
    }
   
    return true // handled
  }
  return false // not handled use default behaviour
}
