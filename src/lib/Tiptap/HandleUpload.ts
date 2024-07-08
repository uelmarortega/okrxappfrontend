import { useFileUploader } from '@/composables/utils/File/useFileUploader'
import { fileStore } from '@/stores/file/file'
import { addEventHandler, removeEventHandler, fileId } from './extensions/CustomKeyDownHandler'

export default function handleUpload(view:any, file:any) {
  const size = parseFloat((file.size / 1024 / 1024).toFixed(4)); // get the file size in MB

  if ((file.type === 'image/jpeg' || file.type === 'image/png') && size < 10) {
    const id = fileId();
    addEventHandler(view, id);
    fileStore().fileStatus = 'uploading';

    const _URL = window.URL || window.webkitURL;
    const img = new Image(); /* global Image */
    img.src = _URL.createObjectURL(file);

    img.onload = function () {
      if (img.width > 5000 || img.height > 5000) {
        window.alert('Your images need to be less than 5000 pixels in height and width.'); // display alert
      } else {
        // valid image so upload to server
        useFileUploader()
          .uploadFile(file, {
            progress: () => {
              // Handle progress if needed
            }
          })
          .then((response:any) => {
            const form = new Form({
              name: file.name,
              mime: file.type,
              size: file.size,
              file_key: response.key
            });
            fileStore()
              .post(form)
              .then((response:any) => {
                const { schema } = view.state
  
                const pos = view.state.selection.from || 0 // Use selection start position or default to 0

                const node = schema.nodes.image.create({ src: import.meta.env.VITE_BACKEND_URL + response.route })
                const transaction = view.state.tr.insert(pos, node)

                fileStore().fileStatus = null
                return view.dispatch(transaction)

              });
          })
          .catch(function (error) {
            if (error) {
              window.alert('There was a problem uploading your image, please try again.');
            }
          })
          .finally(() => {
            removeEventHandler(view, id);
          });
      }
    };
  } else {
    window.alert('Images need to be in jpg or png format and less than 10mb in size.');
  }
}