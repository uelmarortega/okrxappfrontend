export default function useFloat() {
  function countDecimals(val: number) {
    if (val) {
      if (Math.floor(val) === val) {
        return 0
      }

      if (val.toString().split('.')[1]) {
        return val ? val.toString().split('.')[1].length || 0 : 0
      } else {
        return 0
      }
    } else {
      return 0
    }
  }
  function customParseFloat(val: any) {
    if (val % 1 == 0) {
      return parseFloat(val)
    } else if (countDecimals(val) > 1) {
      return parseFloat(parseFloat(val).toFixed(val > 1000 ? 0 : 2))
    } else {
      return parseFloat(val)
    }
  }

  function placeCommas(number: number) {
    return customParseFloat(number)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }

  return {
    placeCommas,
    customParseFloat
  }
}
