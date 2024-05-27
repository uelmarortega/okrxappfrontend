<template>
  <div>
    <form @submit.prevent="submit">
      <FormField class="mb-6" :readonly="readonly" :form="vform" :form-field="form_field"
        v-for="form_field in formFields" :key="form_field.form_field_id" />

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
import { formResponseStore } from '@/stores/form/form_response'
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc'

// types
import type { Form as FormType } from '@/types/Form/Form'
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc'

// common components
import FormField from '@/components/atomic-design/molecules/Form/FormField/index.vue'
import { formStore } from '@/stores/form/form'

// relative components

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
  },
  userId: {
    type: Number,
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
    (i) => {
      let match = formFields.value.map((j) => j.form_field_id).includes(i.form_field_id)

      if (match) {
        if (!props.winWinClientPoc) {
          return i.user_id === props.userId
        } else {
          return i.form_responseable_id == props.winWinClientPoc?.win_win_client_poc_id && i.form_responseable_type == 'win_win_client_poc'
        }
      }
      return false
    }
  )
)
const isModified = computed(() => {
  return JSON.stringify(vform.value.form_responses) !== JSON.stringify(formResponses.value)
})

// methods
async function submit() {
  if (props.winWinClientPoc) {
    vform.value.form_responseable_id = props.winWinClientPoc?.win_win_client_poc_id
    vform.value.form_responseable_type = 'win_win_client_poc'

    await winWinClientPocStore().submitFormResponse(props.winWinClientPoc?.uuid || 0, vform.value)
  } else {
    await formStore().submitResponse(props.form.form_id, vform.value)
  }
  emits('submitted')
}

onBeforeMount(() => {
  vform.value.form_responses = formResponses.value
})

defineExpose({
  isModified
})
</script>
