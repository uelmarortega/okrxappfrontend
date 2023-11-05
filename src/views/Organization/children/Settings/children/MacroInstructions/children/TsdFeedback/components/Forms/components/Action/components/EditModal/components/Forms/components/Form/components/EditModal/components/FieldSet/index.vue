<template>
  <div class="h-full flex flex-col">
    <div class="field-set-label flex">
      <div class="bg-white relative mx-3 px-3">FIELDSET</div>
    </div>

    <div class="grow p-3">
      <Draggable
        handleButtonTop="20px"
        class="main-content h-100"
        :list="fields"
        @sorted="handleSort"
        identifierField="form_field_id"
        :group="`form_fields`"
      >
        <template v-slot:body="{ item }">
          <FormField @remove="handleRemove" class="handle grab-this" :field="item" />
        </template>

        <template v-slot:footer>
          <div class="border border-dashed p-3 bg-light rounded">+ Drag any rating scale here.</div>
        </template>
      </Draggable>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import FormField from './components/FormField/index.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

// computed
const fields = computed(() => [...props.form.fields].sort((a: any, b: any) => a.order - b.order))

// functions
function handleRemove(data: any) {
  Swal.fire({
    title: `Remove Form Field`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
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
  props.form.fields = data.map((item, index) => {
    if (!item.form_field_id) {
      var form_field_id = new Date().getTime() + '-temp'

      return {
        form_field_id,
        label: item.label,
        type: item.type,
        description: item.description,
        is_required: item.is_required,
        meta_data: item.meta_data,
        order: index + 1,
        create_new: true
      }
    }

    return {
      ...item,
      order: index + 1
    }
  })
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
}
</style>
