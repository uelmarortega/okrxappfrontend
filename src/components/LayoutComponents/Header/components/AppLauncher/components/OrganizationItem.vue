<template>
  <div class="flex items-center">
    <ImageContainer
      class="bg-white me-3 border rounded"
      contain
      height="42px"
      width="42px"
      :src="organization.brand"
    />
    <div class="font-medium">
      {{ organization.name }}
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import ImageContainer from '@/components/atomic-design/molecules/ImageContainer.vue'

defineProps({
  organization: {
    type: Object,
    required: true
  },
  user: {
    type: Object,
    required: true
  }
})
</script>
