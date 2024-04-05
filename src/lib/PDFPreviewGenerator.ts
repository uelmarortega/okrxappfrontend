export default function PDFPreviewGenerate(file: File) {
  return new Promise((resolve) => {
    const pdfScript = document.createElement('script')
    pdfScript.setAttribute(
      'src',
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.0.943/pdf.min.js'
    )
    document.head.appendChild(pdfScript)

    pdfScript.onload = () => {
      const myState = {
        pdf: null,
        currentPage: 1,
        zoom: 1
      }

      // @ts-ignore
      pdfjsLib.getDocument(URL.createObjectURL(file)).then((pdf: any) => {
        myState.pdf = pdf
        // @ts-ignore
        myState.pdf.getPage(myState.currentPage).then((page) => {
          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')

          const viewport = page.getViewport(myState.zoom)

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
