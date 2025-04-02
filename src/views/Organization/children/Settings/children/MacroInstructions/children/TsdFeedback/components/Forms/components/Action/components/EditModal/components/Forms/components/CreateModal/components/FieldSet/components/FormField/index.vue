<template>
  <div
    class="form-field p-2 hover:bg-gray-200 hover:shadow hover:border-gray-200 border border-transparent rounded relative cursor-grab active:cursor-grabbing dark:border-gray-600 dark:hover:bg-black-800/50 dark:text-black-400 dark:hover:!text-white"
    :class="isSelected ? 'ring-primary ring-0 bg-gray-100 shadow' : ''">
    <SingleInput v-if="field.type == 'single-input'" :field="field" />
    <Textarea v-else-if="field.type == 'textarea'" :field="field" />
    <YesNo v-else-if="field.type == 'yes-no'" :field="field" />
    <Numeric v-else-if="field.type == 'numeric'" :field="field" />
    <Likert v-else-if="field.type == 'likert'" :field="field" />
    <Semantic v-else-if="field.type == 'semantic'" :field="field" />

    <!-- transparent overlay -->
    <div class="absolute left-0 top-0 h-full w-full"></div>

    <div class="absolute right-[5px] top-[5px] options">
      <!-- edit and delete options -->
      <button @click="edit" class="hover:text-primary w-[30px] h-[30px] rounded-full border bg-white dark:bg-black-600 dark:border-gray-600 dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'pen']" />
      </button>
      <button @click="$emit('remove', field)" class="hover:text-danger w-[30px] h-[30px] rounded-full border bg-white dark:bg-black-600 dark:border-gray-600 dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'trash-alt']" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// relative components
import SingleInput from './components/SingleInput.vue'
import Textarea from './components/Textarea.vue'
import YesNo from './components/YesNo.vue'
import Numeric from './components/Numeric.vue'
import Likert from './components/Likert.vue'
import Semantic from './components/Semantic.vue'
import { computed, type PropType } from 'vue'
import type { FormField } from '@/types/Form/FormField'
import { formFieldStore } from '@/stores/form/form_field'

const props = defineProps({
  field: {
    type: Object as PropType<FormField>,
    required: true
  }
})

// computed
const isSelected = computed(() => props.field.form_field_id == formFieldStore().currentFormFieldId)

// methods
function edit() {
  formFieldStore().setCurrentFormFieldId(props.field.form_field_id)
}
</script>
<style scoped lang="scss">
.form-field {
  .options {
    display: none;
  }

  &:hover {
    .options {
      display: block;
    }
  }
}
</style>
