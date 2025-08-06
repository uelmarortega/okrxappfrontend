<template>
  <div class="relative agenda-item flex gap-3">
    <Textarea :disabled="oneOnOne.deleted_at" class="flex-1" debounce="500" @change="submit" :form="form" v-model="item" emitChangeOnModelUpdate autoResize />
    <Textarea :disabled="oneOnOne.deleted_at" class="flex-1" debounce="500" @change="submit" :form="form" v-model="actionStep" emitChangeOnModelUpdate autoResize />

    <div
      v-if="!oneOnOne.deleted_at"
      @click="remove"
      v-tippy="'Remove Agenda Item'"
      class="remove-btn absolute top-0 right-0 translate-x-[50%] translate-y-[-50%] text-white bg-danger h-4 w-4 rounded-full cursor-pointer">
      <Fa :icon="['fal', 'close']" class="absolute-center text-sm" />
    </div>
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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  agendaItem: {
    type: Object as PropType<AgendaItem>,
    required: true
  }
})

const emits = defineEmits(['updated'])

// states
const item = ref()
const actionStep = ref()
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
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return agendaItemStore().delete(props.agendaItem.agenda_item_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      // 
    }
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
