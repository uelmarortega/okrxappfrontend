<template>
  <div class="relative agenda-item flex gap-3">
    <Textarea class="flex-1" debounce="500" @change="submit" :form="form" v-model="item" emitChangeOnModelUpdate />
    <Textarea class="flex-1" debounce="500" @change="submit" :form="form" v-model="actionStep" emitChangeOnModelUpdate />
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
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

const props = defineProps({
  agendaItem: {
    type: Object as PropType<AgendaItem>,
    required: true
  }
})

const emits = defineEmits(['updated'])

// states
const item = ref(null)
const actionStep = ref(null)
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

  form.value.text = JSON.stringify({
    item: item.value,
    action_step: actionStep.value
  })

  agendaItemStore().patch(props.agendaItem.agenda_item_id, form.value, abortController, true)
  .then(() => {
    emits('updated')
  })
}

watch(
  () => props.agendaItem.text,
  () => {
    if (props.agendaItem.text) {
      const obj = JSON.parse(props.agendaItem.text)

      item.value = obj.item
      actionStep.value = obj.action_step
    }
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
