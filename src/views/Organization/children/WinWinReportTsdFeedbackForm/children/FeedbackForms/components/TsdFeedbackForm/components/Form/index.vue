<template>
  <div>
    <form @submit.prevent="submit">
      <FormField
        class="mb-6"
        :readonly="readonly"
        :form="vform"
        :form-field="form_field"
        v-for="form_field in formFields"
        :key="form_field.form_field_id"
      />

      <div class="flex" v-if="!readonly">
        <div class="ml-auto">
          <Button :disabled="vform.busy">
            <div class="flex">
              <Spinner v-if="vform.busy" class="mr-2" />
              Submit
            </div>
          </Button>
        </div>
      </div>
    </form>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref, onBeforeMount } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// stores
import { formFieldStore } from '@/stores/form/form_field'

// types
import type { Form as FormType } from '@/types/Form/Form'

// relative components
import FormField from './components/FormField/index.vue'
import { formStore } from '@/stores/form/form'
import { formResponseStore } from '@/stores/form/form_response'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
  readonly: {
    type: Boolean
  }
})

const emits = defineEmits(['submitted'])

// state
const vform = ref<Form>(
  new Form({
    form_responses: []
  })
)

// computed
const formFields = computed(() =>
  formFieldStore()
    .entries.filter((i) => i.form_id === props.form.form_id)
    .sort((a, b) => a.order - b.order)
)
const formResponses = computed(() =>
  formResponseStore().entries.filter(
    (i) =>
      i.user_id === props.userId &&
      formFields.value.map((j) => j.form_field_id).includes(i.form_field_id)
  )
)
const isModified = computed(() => {
  return JSON.stringify(vform.value.form_responses) !== JSON.stringify(formResponses.value)
})

// methods
async function submit() {
  await formStore().submitResponse(props.form.form_id, vform.value)
  emits('submitted')
}

onBeforeMount(() => {
  vform.value.form_responses = formResponses.value
})

defineExpose({
  isModified
})
</script>
