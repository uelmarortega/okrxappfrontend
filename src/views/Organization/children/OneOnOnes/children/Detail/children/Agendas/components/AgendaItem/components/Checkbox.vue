<template>
  <div>
    <Checkbox @change="handleChange" v-model="form.is_checked" :value="true" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue'
import { Checkbox } from 'flowbite-vue'

// types
import type { AgendaItem } from '@/types/Macro/AgendaItem'

// stores
import { agendaItemStore } from '@/stores/macro/agenda_item'

const props = defineProps({
  agendaItem: {
    type: Object as PropType<AgendaItem>,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    is_checked: null
  })
)

// methods
function handleChange() {
  agendaItemStore().patch(props.agendaItem.agenda_item_id, form.value, null, true)
}

watch(
  () => props.agendaItem.is_checked,
  () => {
    form.value.fill(props.agendaItem)
  },
  { immediate: true }
)
</script>
