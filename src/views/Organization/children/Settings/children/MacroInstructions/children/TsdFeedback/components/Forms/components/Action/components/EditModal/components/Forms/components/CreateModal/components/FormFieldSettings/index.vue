<template>
  <div class="border-b dark:border-b-gray-600 flex">
    <div class="p-3 text-lg dark:text-white">Field Settings</div>
    <div class="ml-auto p-3">
      <button
        @click="formFieldStore().setCurrentFormFieldId(null)"
        class="px-2 rounded hover:bg-gray-200"
      >
        <Fa :icon="['fal', 'times']" class="dark:text-black-400" />
      </button>
    </div>
  </div>
  <div class="relative grow" v-if="currentFormField">
    <PerfectScrollbar class="!absolute w-full h-full">
      <div class="p-4 border-b dark:border-b-gray-600" :key="currentFormField.form_field_id">
        <SingleInput
          v-if="currentFormField.type == FormFieldType.SingleInput"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
        <TextArea
          v-else-if="currentFormField.type == FormFieldType.Textarea"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
        <YesNo
          v-else-if="currentFormField.type == FormFieldType.YesNo"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
        <Numeric
          v-else-if="currentFormField.type == FormFieldType.Numeric"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
        <Likert
          v-else-if="currentFormField.type == FormFieldType.Likert"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
        <Semantic
          v-else-if="currentFormField.type == FormFieldType.Semantic"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
        <Section
          v-else-if="currentFormField.type == FormFieldType.Section"
          @updated="handleUpdated"
          :form-field="currentFormField"
        />
      </div>
      <div @click="duplicate" class="cursor-pointer px-3 py-2 dark:text-black-400">
        <Fa :icon="['fal', 'copy']" class="mr-2 dark:text-black-400" /> Duplicate
      </div>
      <div @click="remove" class="cursor-pointer px-3 py-2 text-danger">
        <Fa :icon="['fal', 'trash-alt']" class="mr-2" /> Remove
      </div>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// stores
import { formFieldStore } from '@/stores/form/form_field'

// enums
import FormFieldType from '@/enum/modules/form/FormFieldType'

// types
import type { FormField } from '@/types/Form/FormField'

// relative components
import SingleInput from './components/SingleInput.vue'
import TextArea from './components/Textarea.vue'
import YesNo from './components/YesNo.vue'
import Numeric from './components/Numeric.vue'
import Likert from './components/Likert/index.vue'
import Semantic from './components/Semantic/index.vue'
import Section from './components/Section.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

// computed
const currentFormField = computed<FormField>(() =>
  props.form.fields.find(
    (field: any) => field.form_field_id === formFieldStore().currentFormFieldId
  )
)

// methods
function handleUpdated(data: FormField) {
  props.form.fields = props.form.fields.map((field: any) => {
    if (field.form_field_id === data.form_field_id) {
      return data
    }
    return field
  })
}
function remove() {
  Swal.fire({
    title: `Remove ${ currentFormField.value.type == FormFieldType.Section ? 'Section' : 'Form Field'}`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.close()

      if (currentFormField.value.type == FormFieldType.Section) {
        props.form.fields = props.form.fields.filter(
          (field: any) => field.parent_id !== currentFormField.value.form_field_id
        )
      }

      props.form.fields = props.form.fields.filter(
        (field: any) => field.form_field_id !== currentFormField.value.form_field_id
      )
    }
  })
}
function duplicate() {
  if (currentFormField.value.type == FormFieldType.Section) {
    const new_section = {
      ...currentFormField.value,
      form_field_id: new Date().getTime() + '-section-temp',
      create_new: true
    }

    props.form.fields.map((field: any, index: number) => {
      if (field.parent_id === currentFormField.value.form_field_id) {
        props.form.fields.push({
          ...field,
          parent_id: new_section.form_field_id,
          form_field_id: new Date().getTime() + '-temp-' + index,
          create_new: true
        })
      }
    })

    props.form.fields.push(new_section)
  } else {
    props.form.fields.push({
      ...currentFormField.value,
      form_field_id: new Date().getTime() + '-temp',
      create_new: true
    })
  }
}
</script>
