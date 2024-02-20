<template>
  <FormInput
    ref="input"
    :disabled="form.busy"
    @enter="submit"
    inputClass="text-sm"
    :form="form"
    field="title"
    placeholder="Write Action Item"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'

// stores
import { actionItemStore } from '@/stores/macro/action_item'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

const props = defineProps({
  actionableId: {
    type: Number,
    required: true
  },
  actionableType: {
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
    title: null,
    actionable_id: null,
    actionable_type: null,
    order: null
  })
)
const input = ref<InstanceType<typeof FormInput>>()

// methods
function submit() {
  actionItemStore()
    .post(form.value)
    .then(() => {
      reset()
      input.value?.focus()
    })
}
function reset() {
  form.value.reset()
  form.value.actionable_id = props.actionableId
  form.value.actionable_type = props.actionableType
  form.value.order = props.order
}

onMounted(() => {
  reset()
})
</script>
