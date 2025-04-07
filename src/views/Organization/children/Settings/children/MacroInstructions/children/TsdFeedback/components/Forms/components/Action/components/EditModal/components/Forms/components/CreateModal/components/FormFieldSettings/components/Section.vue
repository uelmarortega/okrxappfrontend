<template>
  <div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Section Title</div>
      <FormTextarea @keydown="update" :form="form" field="label" />
    </div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Description</div>
      <!-- <FormTextarea @keydown="update" :form="form" field="description" /> -->
      <Default class="bg-white rounded border dark:bg-black-600 dark:text-white" @update:modelValue="update" v-model="form.description" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'

// types
import type { FormField } from '@/types/Form/FormField'

// common components
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import Default from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'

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
    label: '',
    description: null,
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
<style lang="scss" scoped>
.scale {
  width: 115px;
  height: 75px;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  padding: 10px;
  transition: all 0.3s ease;
  background-color: #ffffffad;

  &:hover {
    background: white;
    box-shadow: 0 0.125rem 0.25rem 0 rgb(11 21 62 / 20%) !important;
  }
}
</style>
