<template>
  <div>
    <div class="text-lg !text-left mb-4">How are you feeling and what will you do with this awareness?</div>

    <div class="!w-[800px]">
      <MemberHood :session="session" class="mb-4" />

      <Textarea rows="5" debounce="500" @change="handleChange" v-model="model" emitChangeOnModelUpdate autoResize
        class="!text-md" />
    </div>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
import Form from '@/lib/Form'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

// relative components
import MemberHood from '@/views/Organization/children/OneOnOnes/children/Detail/children/CheckIn/components/FeelingAndDoWithAwareness/components/MemberMood.vue'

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


const model = ref()
const form = ref<Form>(
  new Form({
    meta: null
  })
)

let abortController: AbortController

const feelingAndDoWithAwareness = computed(() => props.session.meta?.feeling_and_do_with_awareness)


// methods
function handleChange() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    feeling_and_do_with_awareness: model.value
  }

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

watch(
  () => feelingAndDoWithAwareness.value,
  () => {
    model.value = feelingAndDoWithAwareness.value
  },
  { immediate: true }
)
</script>
