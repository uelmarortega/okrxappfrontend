<template>
  <div>
    <div class="text-lg !text-left mb-4 dark:text-white">How are you feeling and what will you do with this awareness?</div>

    <div class="!w-[800px]">
      <div  class="mb-4">
        <MemberMood :form="form" />
        <div v-if="!isValid" class="text-danger mt-3 text-left">
          Please select a mood.
        </div>
      </div>

      <Textarea @keydown="form.errors.clear('feeling_and_do_with_awareness')" rows="5" debounce="500"
        v-model="memberFeelingAndAwareness" emitChangeOnModelUpdate autoResize class="!text-md"
        :class="(form.errors && form.errors.has('feeling_and_do_with_awareness') ? ' !border-danger focus:ring-red-300' : '')" />
      <HasError class="text-left" :form="form" field="feeling_and_do_with_awareness" />
    </div>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

// relative components
import MemberMood from './components/MemberMood.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})


const memberFeelingAndAwareness = ref()
const form = ref<Form>(
  new Form({
    meta: null
  })
)
const isValid = ref(true)

let abortController: AbortController

const feelingAndDoWithAwareness = computed(() => props.session.meta?.feeling_and_do_with_awareness)


// methods
async function save() {
  if (validate()) {
    if (abortController) {
      abortController.abort()
    }

    abortController = new AbortController()

    form.value.meta = {
      ...form.value.meta,
      feeling_and_do_with_awareness: memberFeelingAndAwareness.value
    }

    await sessionStore().patch(props.session.session_id, form.value, abortController, true)
    return true
  }
}
function validate() {
  isValid.value = true
  if (!(memberFeelingAndAwareness.value || '').trim()) {
    form.value.errors.set({
      feeling_and_do_with_awareness: ['Please enter a value.']
    })
    isValid.value = false
  }

  if (!form.value.meta?.member_mood) {
    isValid.value = false
  }

  return isValid.value
}

watch(
  () => feelingAndDoWithAwareness.value,
  () => {
    memberFeelingAndAwareness.value = feelingAndDoWithAwareness.value
  },
  { immediate: true }
)
watch(() => props.session.meta, (value) => {
  form.value.meta = value
}, { immediate: true })

defineExpose({
  save
})
</script>
