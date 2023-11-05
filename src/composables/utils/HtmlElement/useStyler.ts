export default function useStyler() {
  function setStyle(querySelector: string, style: object, parentNode?: HTMLElement) {
    const elements = (parentNode || document).querySelectorAll(
      querySelector
    ) as NodeListOf<HTMLElement>

    elements.forEach((element: HTMLElement) => {
      Object.assign(element.style, style)
    })
  }

  return {
    setStyle
  }
}
