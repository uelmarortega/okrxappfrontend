<template>
  <div class="h-full flex flex-col">
    <div class="field-set-label flex">
      <div class="bg-white relative mx-3 px-3 dark:bg-black-400">FIELDSET</div>
    </div>

    <div class="grow p-3">
      <Draggable handleButtonTop="20px" class="main-content h-100" :list="fields" @sorted="handleSort"
        identifierField="form_field_id" :group="isSortingSection ? 'sections' : `form_fields`" @choose="handleChoose" @end="isSortingSection = false">
        <template v-slot:body="{ item }">
          <Section v-if="item.type === FormFieldType.Section" class="handle grab-this" :form="form" :formField="item" />
          <FormField v-else @remove="handleRemove" class="handle grab-this" :field="item" />
        </template>

        <template v-slot:footer>
          <div @click="createNewSection" class="cursor-pointer border border-dashed p-3 bg-light rounded dark:border-gray-600 dark:bg-black-800/50 dark:text-black-400 dark:border-gray-600">+ Click to add new section or Drag any rating scale here.</div>
        </template>
      </Draggable>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// enums
import FormFieldType from '@/enum/modules/form/FormFieldType';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import FormField from './components/FormField/index.vue'
import Section from './components/Section.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

// refs
const isSortingSection = ref(false)

// computed
const fields = computed(() => props.form.fields.filter((i: any) => i.type == FormFieldType.Section || !i.parent_id).sort((a: any, b: any) => a.order - b.order))

// methods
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
            parent_id: null,
            order: index + 1
          }
        } else {
          return i
        }
      })
      return {
        ...item,
        parent_id: null,
        order: index + 1
      }
    }
  })

}
function createNewSection() {
  var form_field_id = new Date().getTime() + '-section-temp'

  props.form.fields.push({
    form_field_id,
    label: 'Section Title',
    description: null,
    type: FormFieldType.Section,
    is_required: false,
    meta_data: null,
    order: fields.value.length + 1,
    create_new: true
  })
}
function handleChoose(data: any) {
  const form_field = fields.value[data.oldIndex]

  if (form_field?.type == FormFieldType.Section) {
    isSortingSection.value = true
  }
}
</script>
<style lang="scss" scoped>
.field-set-label {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    border-top: 1px solid #e2e3ea !important;
    width: 100%;
    top: 50%;
    transform: translateY(-50%);
  }

  .dark &::before {
    border-top: 1px solid #787E95 !important;
  }
}
</style>
