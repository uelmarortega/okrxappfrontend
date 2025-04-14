<template>
  <div>
    <div class="shadow rounded">
      <div @click="showContent = !showContent" class="flex items-center select-none bg-white">
        <div class="w-full">
          <slot name="header" />
        </div>
      </div>
      <div v-if="showContent" class="pr-4 bg-white dark:bg-black-900">
        <slot name="body" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, watch } from 'vue'

const props = defineProps({
  activities: {
    type: Object,
    required: true
  },
})
const emit = defineEmits(['collapsed'])
const showContent = ref(false)


watch(() => props.activities, () => {
  showContent.value = false //ensuring closed all accordion when there's an update in props.activities
}, { immediate: true })

watch(() => showContent.value, () => {
  emit('collapsed', showContent.value)
}, { immediate: true })

</script>