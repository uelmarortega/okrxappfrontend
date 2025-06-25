<template>
  <div>
    <div class="mb-1 text-gray-500 dark:text-black-400">Your Answer</div>
    <div>
      <Textarea ref="textarea" :disabled="vform.busy || !isEditing || retrospective.deleted_at" v-model="vform.value" />
    </div>
    <div class="text-sm text-gray-500 dark:text-black-400">
      You can keep it short/brief. The facilitator will initiate the discussion.
    </div>

    <div class="text-right mt-4">
      <Button v-if="isEditing" :disabled="vform.busy" @click="submit">
        <div class="flex items-center">
          <Spinner color="purple" v-if="vform.busy" class="mr-2" />
          <div>Submit</div>
        </div>
      </Button>
      <Button v-else @click="edit">
        <div class="flex items-center">
          <Fa :icon="['fal', 'pen']" class="mr-2" />
          <div>Edit</div>
        </div>
      </Button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch, nextTick } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import { type Form as FormType } from '@/types/Form/Form'
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { formFieldStore } from '@/stores/form/form_field'
import { authStore } from '@/stores/auth'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import { formResponseStore } from '@/stores/form/form_response'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// states
const isEditing = ref(false)
const vform = ref<Form>(
  new Form({
    form_field_id: null,
    user_id: null,
    value: null
  })
)
const textarea = ref<InstanceType<typeof Textarea>>()

// computed
const formField = computed(() =>
  formFieldStore().entries.find((i) => i.form_id === props.form.form_id)
)
const formResponse = computed(() =>
  formResponseStore().entries.find(
    (i) =>
      i.form_field_id === formField.value?.form_field_id && i.user_id === authStore().user?.user_id
  )
)

// methods
async function submit() {
  vform.value.form_field_id = formField.value?.form_field_id
  vform.value.user_id = authStore().user?.user_id

  if (formResponse.value) {
    await formResponseStore().patch(formResponse.value.form_response_id, vform.value)
  } else {
    await formResponseStore().post(vform.value)
  }

  isEditing.value = false
}
function edit() {
  isEditing.value = true
  nextTick(() => {
    textarea.value?.focus()
  })
}

watch(
  () => formResponse.value,
  () => {
    if (formResponse.value) {
      vform.value.value = formResponse.value.value
    } else {
      isEditing.value = true
    }
  },
  { immediate: true }
)
</script>
