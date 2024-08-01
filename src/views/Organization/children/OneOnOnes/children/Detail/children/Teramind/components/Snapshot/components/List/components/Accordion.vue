<template>

  <div class="shadow rounded">
    <div @click="showContent = !showContent" class="px-4 py-3 flex items-center select-none bg-gray-100">
      <div class="mr-auto">
        <slot name="header" />
      </div>
      <Fa :icon="['fal', 'chevron-down']" :class="{ 'fa-rotate-180': showContent }" class="fa-lg cursor-pointer" />
    </div>
    <div v-if="showContent" class="px-4 py-3">
      <slot name="body" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, watchEffect } from 'vue'

const props = defineProps({
  activities: {
    type: Object,
    required: true
  },
})

const showContent = ref(false)

watch(() => props.activities, () => {
  showContent.value = false //ensuring closed all accordion when there's an update in props.activities
}, { immediate: true })

</script>
