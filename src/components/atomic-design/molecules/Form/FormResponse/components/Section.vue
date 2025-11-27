<template>
  <div>
    <div class="p-2">
      <div v-if="formField.form_field.label" class="mb-5">
        <div class="text-lg dark:text-black-400">
          <span>
            {{ formField.form_field.label }}
          </span>
        </div>
        <div class="tiptap ProseMirror p-0 my-3 dark:text-black-400" v-if="formField.form_field.description" v-html="formField.form_field.description"></div>
      </div>

      <FormFieldV class="mb-5" :form-field="form_field" v-for="form_field in formFields"
        :key="form_field.form_field.form_field_id" :isAbleToHideResponse="isAbleToHideResponse" />
    </div>
    <div class="mb-4 border-b dark:border-b-gray-600"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue';

// stores
import { formFieldStore } from '@/stores/form/form_field';
import { formResponseStore } from '@/stores/form/form_response';

// custom types
import type { FormField } from '@/types/Form/FormField'

// relative components
import FormFieldV from './FormField/index.vue';
import type { FormResponse } from '@/types/Form/FormResponse';
import Model from '@/enum/modules/Model';

const props = defineProps({
  formField: {
    type: Object as PropType<{ form_field: FormField, form_response?: FormResponse}>,
    required: true
  },
  formResponseableId : {
    type: Number,
    required: true
  },
  formResponseableType : {
    type: String,
    default: 'win_win_client_poc'
  },
  isAbleToHideResponse: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['emitResponseDate'])

// computed
const formFields = computed(() =>
  formFieldStore()
    .entries.filter((item) => item.parent_id === props.formField.form_field.form_field_id)
    .sort((a: any, b: any) => a.order - b.order)
    .map((form_field) => {
      return {
        form_field,
        form_response: formResponseStore().entries.find(
          (i) => i.form_field_id === form_field.form_field_id && (props.formResponseableType === Model.User ? i.user_id === props.formResponseableId : (i.form_responseable_id === props.formResponseableId && i.form_responseable_type === props.formResponseableType))
        )
      }
    })
)

watch(
  () => formFields.value,
  () => {
    if (formFields.value.length > 0) {
      const form_response = formFields.value.find(i => i.form_response)?.form_response

      if (form_response) {
        emits('emitResponseDate', form_response.updated_at)
      }
    }
  },
  { immediate: true }
)
</script>