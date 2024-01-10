<template>
  <button @click="submit" v-if="link"
    class="mr-2 whitespace-nowrap py-[0.30rem] px-[0.6rem] text-[12px] w-full border border-warning text-white focus:ring-warning-300 focus:outline-none focus:ring-2 rounded text-center bg-warning">
    <Fa class="mr-2" :icon="['fal', 'right-to-bracket']" />
    Join
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'
import useModule from '@/composables/utils/useModule';

import { useRouter } from 'vue-router';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const router = useRouter()

// computed
const link = computed(() => {
  return useModule().getModuleLink(props.session.sessionable_id, props.session.sessionable_type)
})

function submit() {
  return router.push(link.value)
}
</script>
