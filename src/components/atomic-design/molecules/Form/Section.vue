<template>
  <div>
    <div class="p-2">
      <div v-if="formField.label" class="mb-5">
        <div class="text-lg dark:text-black-400">
          <span>
            {{ formField.label }}
          </span>
        </div>
        <div class="tiptap ProseMirror p-0 my-3 dark:text-black-400" v-if="formField.description" v-html="formField.description"></div>
      </div>

      <FormFieldV v-for="form_field in formFields" :key="form_field.form_field_id" class="mb-4" :readonly="readonly"
        :form="form" :form-field="form_field" />
    </div>
    <div class="mb-4 border-b dark:border-b-gray-600"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { formFieldStore } from '@/stores/form/form_field';

// custom types
import type { FormField } from '@/types/Form/FormField'

// relative components
import FormFieldV from './FormField/index.vue';

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  formField: {
    type: Object as PropType<FormField>,
    required: true
  },
  readonly: {
    type: Boolean
  }
})

const formFields = computed(() => formFieldStore().entries.filter((item: any) => item.parent_id === props.formField.form_field_id).sort((a: any, b: any) => a.order - b.order))
</script>