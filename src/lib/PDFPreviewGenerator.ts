export default function PDFPreviewGenerate(file: File) {
  return new Promise((resolve, reject) => {
    let pdfScript = document.createElement('script')
    pdfScript.setAttribute(
      'src',
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.0.943/pdf.min.js'
    )
    document.head.appendChild(pdfScript)

    pdfScript.onload = () => {
      var myState = {
        pdf: null,
        currentPage: 1,
        zoom: 1
      }

      // @ts-ignore
      pdfjsLib.getDocument(URL.createObjectURL(file)).then((pdf: any) => {
        myState.pdf = pdf
        // @ts-ignore
        myState.pdf.getPage(myState.currentPage).then((page) => {
          var canvas = document.createElement('canvas')
          var ctx = canvas.getContext('2d')

          var viewport = page.getViewport(myState.zoom)

          canvas.width = viewport.width
          canvas.height = viewport.height

          page
            .render({
              canvasContext: ctx,
              viewport: viewport
            })
            .then(() => {
              resolve(canvas.toDataURL())
            })
        })
      })
    }
  })
}
