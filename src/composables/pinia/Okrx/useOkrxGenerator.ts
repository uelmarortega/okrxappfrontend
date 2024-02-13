import { ref } from "vue"

// composables
export default function useOkrxGenerator() {
  const xFactorGeneratorCallback = ref()

  // functions
  function setXFactorGeneratorCallback(callback: any) {
    xFactorGeneratorCallback.value = callback
  }

  return {
    xFactorGeneratorCallback,
    setXFactorGeneratorCallback
  }
}
