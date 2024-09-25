<template>
  <div>
    <div class="text-lg !text-left mb-4">How are you feeling and what will you do with this awareness?</div>

    <div class="!w-[800px]">
      <MemberMood :form="form" class="mb-4" />

      <Textarea rows="5" debounce="500" v-model="memberFeelingAndAwareness" emitChangeOnModelUpdate autoResize
        class="!text-md" />
      <HasError :form="form" field="power_word" />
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
      ...props.session.meta,
      feeling_and_do_with_awareness: memberFeelingAndAwareness.value
    }

    await sessionStore().patch(props.session.session_id, form.value, abortController, true)
    return true
  }
}
function validate() {
  if (!(memberFeelingAndAwareness.value || '').trim()) {
    form.value.errors.set({
      feeling_and_do_with_awareness: []
    })
    return false
  }

  if (!props.session.meta?.member_mood) {
    isValid.value = false
    return false
  }

  return true
}

watch(
  () => feelingAndDoWithAwareness.value,
  () => {
    memberFeelingAndAwareness.value = feelingAndDoWithAwareness.value
  },
  { immediate: true }
)
watch(() => props.session.meta?.member_mood, (value) => {
  form.value.meta = {
    ...form.value.meta,
    member_mood: value
  }
}, { immediate: true })

defineExpose({
  save
})
</script>
