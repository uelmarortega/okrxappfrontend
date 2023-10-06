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
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { organizationStore } from '@/stores/organization/organization'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})

//computed
const currentOrganization = computed(() => authStore().currentOrganization)

const client = computed(() => {
  if (currentOrganization.organization_id != computedOneOnONe.organization_id) {
    return organization
  } else {
    return computedOneOnONe.value?.one_on_one_client?.client
  }
})

const computedOneOnONe = computed(
  () =>
    oneOnOneStore().entries.find((i: any) => i.one_on_one_id == props.oneOnOne.one_on_one_id) ||
    props.oneOnOne
)

const organization = computed(() =>
  organizationStore().entries.find((i: any) => i.organization_id == props.oneOnOne.organization_id)
)
</script>
@/stores/one_on_one/one_on_one
