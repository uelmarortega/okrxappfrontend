<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">
      Team Purpose
      <Fa :icon="['fal', 'info-circle']" class="text-primary mr-2" />
    </h6>
    <div class="mt-4">
      <TipTapEditor
        v-model="form.team_purpose"
        placeholder="Description..."
        height="h-48"
        class="mb-5"
        hideFooter
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import TipTapEditor from '@/components/TipTap/index.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
