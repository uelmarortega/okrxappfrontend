export const useDataURLToBlob = () => {
    const dataURLToBlob = (data_url:any) => {
      try {
        // convert base64 to raw binary data held in a string
        // doesn't handle URLEncoded DataURIs - see SO answer #6850276 for code that does this
        const byteString = atob(data_url.split(',')[1]);
          // separate out the mime component
        const mimeString = data_url.split(',')[0].split(':')[1].split(';')[0];

          // write the bytes of the string to an ArrayBuffer
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (var i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
        }

        const blob = new Blob([ab], {type: mimeString});
        blob.name = 'blob.'+mimeString.split('/')[1]
        return blob
      } catch (err) {
        console.error(err)
      }
    }
  
  
    return {
        dataURLToBlob
    };
  };