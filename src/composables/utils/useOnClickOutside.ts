import { onMounted, onUnmounted, ref } from 'vue';
import type { Ref } from 'vue';

type MaybeRef = Ref<HTMLElement | null>;

// the composable function
export function useOnClickOutside(elementRef: MaybeRef, callback: Function): void {
  const isClickingOutside = ref(false);
  const clickHandler = (event: MouseEvent) => {
    if (elementRef.value) {
      isClickingOutside.value = !elementRef.value.contains(event.target as Node);
    }
    if (isClickingOutside.value) {
      callback(event);
    }
  };
  onMounted(() => {
    document.addEventListener('click', clickHandler);
  });
  onUnmounted(() => {
    document.removeEventListener('click', clickHandler);
  });
}