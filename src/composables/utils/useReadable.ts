//npm dependencies
// @ts-ignore
import HRNumbers from "human-readable-numbers"

export default function useReadable() {
  function makeHumanReadable(number: number) {
    if (number < 1 || number > -1) {
      return number
    } else {
      return HRNumbers.toHumanString(number)
    }
  }

  return {
    makeHumanReadable,
  }
}