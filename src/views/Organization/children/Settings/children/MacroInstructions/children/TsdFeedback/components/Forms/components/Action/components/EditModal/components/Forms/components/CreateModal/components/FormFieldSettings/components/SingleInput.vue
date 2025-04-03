<template>
  <div>
    <div class="mb-3 dark:bg-black-600">
      <div class="mb-1 dark:text-black-400">Input Label</div>
      <FormTextarea @change="update" :form="form" field="label" />
    </div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Description</div>
      <FormTextarea @keydown="update" :form="form" field="description" />
    </div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Placeholder</div>
      <FormInput @keydown="update" :form="form" field="placeholder" />
    </div>
    <div class="mb-3 flex">
      <div class="dark:text-black-400">Set as required</div>
      <div class="ml-auto">
        <Toggle @change="update" v-model="form.is_required" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { Toggle } from 'flowbite-vue'

// types
import type { FormField } from '@/types/Form/FormField'

// common components
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

const props = defineProps({
  formField: {
    type: Object as PropType<FormField>,
    required: true
  }
})

const emits = defineEmits(['updated'])

// states
const form = ref<Form>(
  new Form({
    type: '',
    label: '',
    description: null,
    placeholder: '',
    is_required: false
  })
)

// methods
function update() {
  setTimeout(() => {
    emits('updated', {
      ...props.formField,
      ...form.value.data()
    })
  }, 100)
}

onMounted(() => {
  form.value.fill(props.formField)
})
</script>
