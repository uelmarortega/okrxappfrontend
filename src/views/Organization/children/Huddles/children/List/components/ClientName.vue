<template>
  <div>
    <span v-if="client">
      {{ client.name }}
    </span>
    <span v-else class="text-muted"> Internal </span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// stores
import { authStore } from '@/stores/auth'

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  }
})

//computed
const currentOrganization = computed(() => authStore().currentOrganization)

const client = computed(() => {
  if (currentOrganization.value.organization_id != props.huddle.organization_id) {
    return props.huddle.huddle_client?.client
  } else {
    return props.huddle?.huddle_client?.client
  }
})
</script>
@/stores/one_on_one/one_on_one
