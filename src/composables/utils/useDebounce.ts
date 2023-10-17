import { ref, watch, onUnmounted } from 'vue';
import type { Ref } from 'vue';

function useDebounce(input: Ref<string>, delay: number = 300): Ref<string> {
  const debouncedInput: Ref<string> = ref(input.value)
 
  let timeoutId: number | undefined;
  watch(input, (newValue) => {
    if(timeoutId !== undefined) {
      window.clearTimeout(timeoutId);
    }
    timeoutId = window.setTimeout(() => {
      debouncedInput.value = newValue;
    }, delay);
  });
    
  onUnmounted(() => {
    if(timeoutId !== undefined) {
      window.clearTimeout(timeoutId)
    }
  });
    
  return debouncedInput
}

export default useDebounce