<template>
  <div>
    <router-link
      class="border px-3 py-2 rounded text-primary"
      :to="{
        name: 'retrospective.introduction',
        params: { retrospective_id: retrospective.retrospective_id }
      }"
    >
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})
</script>
