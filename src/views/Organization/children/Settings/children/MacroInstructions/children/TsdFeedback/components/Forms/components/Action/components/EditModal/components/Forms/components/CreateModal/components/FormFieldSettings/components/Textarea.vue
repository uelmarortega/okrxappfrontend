<template>
  <div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Input Label</div>
      <FormTextarea @change="update" :form="form" field="label" />
    </div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Description</div>
      <FormTextarea @change="update" :form="form" field="description" />
    </div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Placeholder</div>
      <FormInput @change="update" :form="form" field="placeholder" />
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
