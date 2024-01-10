<template>
  <FormInput
    ref="input"
    :disabled="form.busy"
    @enter="submit"
    inputClass="text-sm"
    :form="form"
    field="text"
    placeholder="Write agenda"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'

// stores
import { agendaItemStore } from '@/stores/macro/agenda_item'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

const props = defineProps({
  agendableId: {
    type: Number,
    required: true
  },
  agendableType: {
    type: String,
    required: true
  },
  order: {
    type: Number,
    default: 1
  }
})

// states
const form = ref<Form>(
  new Form({
    text: null,
    agenda_itemable_id: null,
    agenda_itemable_type: null,
    order: null
  })
)
const input = ref<InstanceType<typeof FormInput>>()

// methods
function submit() {
  agendaItemStore()
    .post(form.value)
    .then(() => {
      reset()
      input.value?.focus()
    })
}
function reset() {
  form.value.reset()
  form.value.agenda_itemable_id = props.agendableId
  form.value.agenda_itemable_type = props.agendableType
  form.value.order = props.order
}

onMounted(() => {
  reset()
})
</script>
