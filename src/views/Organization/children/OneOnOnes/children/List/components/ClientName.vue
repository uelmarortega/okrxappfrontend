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
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  }
})

//computed
const client = computed(() => {
  return computedOneOnONe.value?.one_on_one_client?.client
})

const computedOneOnONe = computed<any>(
  () =>
    oneOnOneStore().entries.find((i: any) => i.one_on_one_id == props.oneOnOne.one_on_one_id) ||
    props.oneOnOne
)
</script>
