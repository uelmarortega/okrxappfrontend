// composables
import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { fileStore } from '@/stores/file/file'
import { addEventHandler, removeEventHandler, fileId } from './extensions/CustomKeyDownHandler'
import MakeId from '../MakeId'

export default function handlePaste(view: any, event: any, slice: any, placeholderPlugin: any) {
  function findPlaceholder(state: any, id: any) {
    object_found = null
    const decor = placeholderPlugin.getState(state)

    crawlObjectInObject(decor, id)
    console.log(object_found, decor)

    return object_found
  }

  if (event.clipboardData?.items[0]) {
 
    // A fresh object to act as the ID for this upload
    const id = MakeId(5)
    console.log(id)

    // if dropping external files
    let file = event.clipboardData?.items[0] // the dropped file
    // read the clipboard item or file
    file = file.getAsFile()
   
    const reader = new FileReader()
    reader.onload = () => {
      fileStore().fileStatus = 'uploading'
      const size = parseFloat((file.size / 1024 / 1024).toFixed(4)) // get the file size in MB
     
      if ((file.type === 'image/jpeg' || file.type === 'image/png') && size < 10) {
       
        const file_id = fileId()
        addEventHandler(view, file_id)

        // check valid image type under 10MB
        // check the dimensions
        const _URL = window.URL || window.webkitURL
        const img = new Image() /* global Image */
        img.src = _URL.createObjectURL(file)
        img.onload = function () {
          const tr = view.state.tr
          if (!tr.selection.empty) {
            tr.deleteSelection()
          }

          tr.setMeta(placeholderPlugin, {
            add: {
              id,
              pos: tr.selection.from,
              src: reader.result,
              width: img.width,
              height: img.height
            }
          })
          view.dispatch(tr)

          console.log(view)
          view.dom.editor.setEditable(false)

          if (img.width > 5000 || img.height > 5000) {
            window.alert('Your images need to be less than 5000 pixels in height and width.') // display alert
          } else {
            // valid image so upload to server
            // uploadImage will be your function to upload the image to the server or s3 bucket somewhere

            useFileUploader()
              .uploadFile(file, {
                progress: () => {}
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
                    // place the now uploaded image in the editor where it was pasted
                    const { schema } = view.state
                    const node = schema.nodes.image.create({
                      src: import.meta.env.VITE_BACKEND_URL + response.route
                    }) // creates the image element
                    node.attrs.style = `width: ${img.width}px; height: ${img.height}px; cursor: pointer;`
                    // const transaction = view.state.tr.replaceSelectionWith(node) // places it in the correct position
                    // view.dispatch(transaction)
                    // console.log(view)

                    const pos = findPlaceholder(view.state, id)
                    console.log(pos, id)
                    // If the content around the placeholder has been deleted, drop
                    // the image
                    if (pos == null) return
                    // Otherwise, insert it at the placeholder's position, and remove
                    // the placeholder
                    loadImage(import.meta.env.VITE_BACKEND_URL + response.route)
                    .finally(() => {
                      view.dom.editor.setEditable(true)
                     
                      view.dispatch(
                        view.state.tr
                          .replaceWith(pos.spec.pos, pos.spec.pos, node)
                          .setMeta(placeholderPlugin, { remove: { id } })
                      )
                    })
                  })
              })
              .catch(function (error) {
                if (error) {
                  window.alert('There was a problem uploading your image, please try again.')
                }
              })
              .finally(() => {
                removeEventHandler(view, file_id)
              })
          }
    
        }
      } else {
        window.alert('Images need to be in jpg or png format and less than 10mb in size.')
      }

    }
    reader.readAsDataURL(file);
    return true // handled
  }
  //fileStore().fileStatus = null
  return false // not handled use default behaviour
}

let object_found: any = null

function crawlObjectInObject(data: any, id: any) {
  console.log(id)
  if (!object_found) {
    console.log(data.spec?.id, id)
    if (data.spec?.id == id) {
      console.log(id)
      object_found = data
    } else {
      if (data.local?.length > 0) {
        data.local.map((item: any) => crawlObjectInObject(item, id))
      }

      if (data.children?.length > 0) {
        data.children.map((item: any) => crawlObjectInObject(item, id))
      }
    }
  }
}

function loadImage(src: string) {
  
  const image = new Image()
  image.src = src
  fileStore().fileStatus = null
  return new Promise((resolve, reject) => {
    image.onload = () => resolve(image)
    image.onerror = reject
  })
}
