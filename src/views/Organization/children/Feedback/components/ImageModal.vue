<template>
  <div
    v-if="modelValue"
    class="fixed inset-0 flex items-center justify-center p-4"
    style="background-color: rgba(0, 0, 0, 0.8); z-index: 9999;"
    @click.self="close"
  >
    <div class="relative max-w-5xl w-full flex items-center justify-center min-h-[200px]">
      <button
        type="button"
        class="absolute -top-10 right-0 z-10 text-white hover:text-gray-300 focus:outline-none"
        @click="close"
      >
        <Fa :icon="['fal', 'times']" class="text-2xl" />
      </button>

      <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center">
        <Fa :icon="['fas', 'spinner-third']" class="animate-spin text-4xl text-white" />
      </div>

      <img
        v-show="!isLoading"
        :src="modelValue"
        alt="Full size screenshot"
        class="w-full h-auto max-h-[90vh] object-contain rounded-lg shadow-2xl bg-white"
        @load="isLoading = false"
        @error="isLoading = false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, watch, onMounted, onUnmounted } from 'vue'
import type { PropType } from 'vue'

const props = defineProps({
  modelValue: {
    type: String as PropType<string | null>,
    default: null
  }
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | null): void
}>()

const isLoading = ref(true)

watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    isLoading.value = true
  }
})

const close = () => {
  emit('update:modelValue', null)
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) {
    close()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>