<template>
  <div>
    <router-link v-if="link" :to="link"
      class="py-1 px-3 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-warning inline-flex items-center">
      <Fa class="mr-2" :icon="['fal', 'right-to-bracket']" />
      Join
    </router-link>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'
import useModule from '@/composables/utils/useModule';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// computed
const link = computed(() => {
  return useModule().getModuleLink(props.session.sessionable_id, props.session.sessionable_type)
})
</script>
