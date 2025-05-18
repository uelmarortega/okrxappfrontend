<template>
  <div>
    <div class="mb-3">
      <div class="mb-1 dark:text-black-400">Input Label</div>
      <FormTextarea @keydown="update" :form="form" field="label" />
    </div>

    <div>
      <div class="mb-2 dark:text-black-400">Selectable Items</div>

      <div>
        <Item class="mb-2" v-for="option in options" :key="option.id" :option="option" @updated="handleOptionUpdated"
          @removed="handleOptionRemoved" />
      </div>
      <div class="mb-3">
        <button v-if="!isCreating" @click="isCreating = true" class="text-primary dark:text-white">
          + Add Item
        </button>
      </div>
      <Create class="mb-3" v-if="isCreating" :options="options" @created="handleOptionCreated"
        @cancelled="isCreating = false" />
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
import { ref, type PropType, onMounted, computed } from 'vue'
import { Toggle } from 'flowbite-vue'

// types
import type { FormField } from '@/types/Form/FormField'

// common components
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'

// relative components
import Create from './components/Create.vue'
import Item from './components/Item.vue'

const props = defineProps({
  formField: {
    type: Object as PropType<FormField>,
    required: true
  }
})

const emits = defineEmits(['updated'])

// states
const isCreating = ref(false)
const form = ref<Form>(
  new Form({
    type: '',
    label: '',
    description: null,
    placeholder: '',
    is_required: false
  })
)

// computed
const options = computed(() =>
  [...props.formField.meta_data.options].sort(
    (a: any, b: any) => parseInt(a.value) - parseInt(b.value)
  )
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
function handleOptionCreated(data: any) {
  setTimeout(() => {
    emits('updated', {
      ...props.formField,
      meta_data: {
        ...props.formField.meta_data,
        options: [...options.value, data]
      }
    })

    isCreating.value = false
  }, 100)
}
function handleOptionUpdated(data: any) {
  setTimeout(() => {
    emits('updated', {
      ...props.formField,
      meta_data: {
        ...props.formField.meta_data,
        options: options.value.map((option: any) => {
          if (option.id === data.id) {
            return data
          } else {
            return option
          }
        })
      }
    })
  }, 100)
}
function handleOptionRemoved(data: any) {
  setTimeout(() => {
    emits('updated', {
      ...props.formField,
      meta_data: {
        ...props.formField.meta_data,
        options: options.value.filter((option: any) => option.id !== data.id)
      }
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
