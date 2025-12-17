<template>
  <div>
    <button v-if="isAbleToJoin && link" class="__join __report-status" @click="submit">
      <Fa class="mr-2" :icon="['fal', 'right-to-bracket']" />
      Join
    </button>
    <div v-else class="font-bold whitespace-nowrap bg-warning/10 text-warning px-2 py-1 rounded">
      In-progress
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'
import useModule from '@/composables/utils/useModule'

import { useRouter } from 'vue-router'
import Model from '@/enum/modules/Model'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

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
const isAbleToJoin = computed(() => {
  if (props.session.sessionable_type === Model.OneOnOne) {
    return useOneOnOne().getAuthOneOnOneUser(props.session.sessionable_id) != null
  }
  return true
})

function submit() {
  return router.push(link.value)
}
</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__join {
    color: #ffffff;
    border: 1px solid #ffa953;
    background-color: #ffa953;
  }
}
</style>
