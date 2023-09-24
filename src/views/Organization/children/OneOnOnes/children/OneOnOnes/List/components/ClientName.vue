<template>
  <span v-if="client">
    {{ client.name }}
  </span>
  <span v-else class="text-muted"> Internal </span>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// stores
import { authStore } from '@/stores/auth'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})

const currentOrganization = computed(() => authStore().currentOrganization)

//computed
const client = computed(() => {
  if (currentOrganization.organization_id != computedOneOnONe.organization_id) {
    return computedOneOnONe.organization
  } else {
    return computedOneOnONe.one_on_one_client?.client
  }
})
const computedOneOnONe =
  computed((): any =>
    oneOnOneStore().entries.find((i: any) => i.one_on_one_id === props.oneOnOne.one_on_one_id)
  ) || props.oneOnOne
</script>
@/stores/one_on_one/one_on_one
