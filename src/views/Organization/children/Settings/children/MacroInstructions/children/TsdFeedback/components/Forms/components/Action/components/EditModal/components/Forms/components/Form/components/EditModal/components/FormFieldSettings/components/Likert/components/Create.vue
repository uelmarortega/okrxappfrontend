<template>
  <div>
    <FormInput ref="input" @enter="submit" :form="form" field="label" placeholder="Label" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

const props = defineProps({
  options: {
    type: Array<any>,
    required: true
  }
})

const emits = defineEmits(['created'])

// states
const input = ref<InstanceType<typeof FormInput>>()
const form = ref<Form>(
  new Form({
    label: null,
    value: null
  })
)

// functions
function submit() {
  if (form.value.label) {
    emits('created', {
      ...form.value.data(),
      id: new Date().getTime()
    })
  }
}

onMounted(() => {
  form.value.value = parseInt(props.options[props.options.length - 1]?.value) + 1 || 1
  input.value?.focus()
})
</script>
