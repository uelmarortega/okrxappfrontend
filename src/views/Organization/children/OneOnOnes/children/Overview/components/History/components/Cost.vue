<template>
  <div v-if="usage">
    {{ usage }}
  </div>
  <div v-else-if="isBusy">
    Loading...
  </div>
  <button v-else @click="fetch">
    See Usage Cost
  </button>
</template>
<script setup lang="ts">
import { sessionStore } from '@/stores/session/session'
import type { Session } from '@/types/Session/Session'
import { ref, type PropType } from 'vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const usage = ref()
const isBusy = ref(false)

// functions
async function fetch() {
  isBusy.value = true
  sessionStore()
    .fetchAiUsage(props.session.session_id)
    .then(({ data }) => {
      usage.value = data
      isBusy.value = false
    })
}
</script>
