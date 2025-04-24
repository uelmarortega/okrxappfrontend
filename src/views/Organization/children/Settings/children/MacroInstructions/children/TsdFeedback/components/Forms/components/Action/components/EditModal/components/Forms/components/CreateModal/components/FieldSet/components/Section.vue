<template>
  <div>
    <div class="section p-2 hover:bg-gray-100 hover:shadow rounded relative cursor-grab active:cursor-grabbing dark:bg-black-600"
      :class="isSelected ? 'ring-primary ring-0 bg-gray-100 shadow' : ''">
      <div class="p-3">
        <div class="text-lg">
          <span v-if="formField.label" class="dark:text-white">
            {{ formField.label }}
          </span>
          <span v-else class="text-gray-500 dark:text-white">
            Title Placeholder
          </span>
        </div>
        <div class="tiptap ProseMirror p-0 my-3 dark:text-black-400" v-if="formField.description" v-html="formField.description">
        </div>
      </div>

      <Draggable handleButtonTop="20px" hideHandle :list="formFields" @sorted="handleSort"
        identifierField="form_field_id" :group="`form_fields`">
        <template v-slot:body="{ item }">
          <FormFieldV @remove="handleRemove" class="handle" :field="item" />
        </template>

        <template v-slot:footer>
          <div class="border border-dashed p-3 bg-light rounded dark:bg-black-800/50 dark:text-black-400 dark:border-gray-600">+ Drag any rating scale here.</div>
        </template>
      </Draggable>

      <div class="absolute right-[5px] top-[5px] options">
        <!-- edit and delete options -->
        <button @click="edit" class="hover:text-primary w-[30px] h-[30px] rounded-full border bg-white dark:bg-black-600 dark:border-gray-600 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fal', 'pen']" />
        </button>
        <button @click="removeSection" class="hover:text-danger w-[30px] h-[30px] rounded-full border bg-white dark:bg-black-600 dark:border-gray-600 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fal', 'trash-alt']" />
        </button>
      </div>
    </div>
    <div class="my-4 border-b dark:border-b-gray-600"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { FormField } from '@/types/Form/FormField';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import FormFieldV from './FormField/index.vue';
import { formFieldStore } from '@/stores/form/form_field';

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  formField: {
    type: Object as PropType<FormField>,
    required: true,
  },
})

// computed
const isSelected = computed(() => props.formField.form_field_id == formFieldStore().currentFormFieldId)
const formFields = computed(() => props.form.fields.filter((item: any) => item.parent_id === props.formField.form_field_id).sort((a: any, b: any) => a.order - b.order))

// methods
function edit() {
  formFieldStore().setCurrentFormFieldId(props.formField.form_field_id)
}
function removeSection() {
  Swal.fire({
    title: `Remove Section`,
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
      props.form.fields = props.form.fields.filter(
        (field: any) => field.parent_id !== props.formField.form_field_id
      )
      props.form.fields = props.form.fields.filter(
        (field: any) => field.form_field_id !== props.formField.form_field_id
      )
    }
  })
}
function handleRemove(data: any) {
  Swal.fire({
    title: `Remove Form Field`,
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
      props.form.fields = props.form.fields.filter(
        (field: any) => field.form_field_id !== data.form_field_id
      )
    }
  })
}
function handleSort(data: Array<any>) {
  data.map((item, index) => {
    if (!item.form_field_id) {
      var form_field_id = new Date().getTime() + '-temp'

      props.form.fields.push({
        parent_id: props.formField.form_field_id,
        form_field_id,
        label: item.label,
        type: item.type,
        description: item.description,
        is_required: item.is_required,
        meta_data: item.meta_data,
        order: index + 1,
        create_new: true
      })
    } else {
      props.form.fields = props.form.fields.map((i: any) => {
        if (i.form_field_id === item.form_field_id) {
          return {
            ...i,
            parent_id: props.formField.form_field_id,
            order: index + 1
          }
        } else {
          return i
        }
      })
    }
  })
}
</script>
<style scoped lang="scss">
.section {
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
