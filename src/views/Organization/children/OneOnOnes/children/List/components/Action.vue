<template>
  <div>
    <router-link
      class="border px-3 py-2 rounded text-primary"
      :to="{ name: 'one_on_one.main', params: { one_on_one_id: oneOnOne.one_on_one_id } }"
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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})
</script>
