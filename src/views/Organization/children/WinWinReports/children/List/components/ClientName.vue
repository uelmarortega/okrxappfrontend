<template>
  <div>
    <span v-if="client">
      {{ client.name }}
    </span>
    <span v-else class="text-muted text-gray-500 dark:text-black-400"> Internal </span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// stores
import { authStore } from '@/stores/auth'

const props = defineProps({
  winWin: {
    type: Object,
    required: true
  }
})

//computed
const currentOrganization = computed(() => authStore().currentOrganization)

const client = computed(() => {
  if (currentOrganization.value.organization_id != props.winWin.organization_id) {
    return props.winWin.win_win_report_client?.client
  } else {
    return props.winWin.win_win_report_client?.client
  }
})
</script>
@/stores/one_on_one/one_on_one
