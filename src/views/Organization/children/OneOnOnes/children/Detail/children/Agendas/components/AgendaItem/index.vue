<template>
  <div class="relative agenda-item">
    <Checkbox class="absolute left-3 top-2" :agendaItem="agendaItem" />
    <RemoveBtn :agenda-item="agendaItem" class="absolute right-3 top-2 remove-btn" />
    <FormInput
      @change="submit"
      :inputClass="'text-sm pl-10 ' + (agendaItem.is_checked ? 'line-through' : '')"
      :form="form"
      field="text"
      placeholder="Write agenda"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue'

// stores
import { agendaItemStore } from '@/stores/macro/agenda_item'

// types
import type { AgendaItem } from '@/types/Macro/AgendaItem'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

// relative components
import Checkbox from './components/Checkbox.vue'
import RemoveBtn from './components/RemoveBtn.vue'

const props = defineProps({
  agendaItem: {
    type: Object as PropType<AgendaItem>,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    text: null
  })
)
let abortController: AbortController

// methods
function submit() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  agendaItemStore().patch(props.agendaItem.agenda_item_id, form.value, abortController, true)
}

watch(
  () => props.agendaItem.text,
  () => {
    form.value.fill(props.agendaItem)
  },
  { immediate: true }
)
</script>
<style scoped lang="scss">
.agenda-item {
  .remove-btn {
    display: none;
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}
</style>
