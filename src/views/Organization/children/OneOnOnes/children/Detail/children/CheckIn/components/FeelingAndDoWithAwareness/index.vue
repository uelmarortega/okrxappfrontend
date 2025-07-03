<template>
  <div>
    <div class="mb-2 flex items-center">
      <div class="dark:text-black-400"> How are you feeling and what will you do with this awareness?</div>
      <div class="ml-auto">
        <MemberMood :session="session" :one-on-one="oneOnOne" />
      </div>
    </div>
    <Textarea :disabled="oneOnOne.deleted_at" rows="2" debounce="500" @change="handleChange" inputClass="text-sm" v-model="model"
      emitChangeOnModelUpdate autoResize />

    <TeamMemberEmotionalStateCoaching v-if="isAICoachingShown" :session="session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, watch, computed } from 'vue'

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

// relative components
import MemberMood from './components/MemberMood.vue'
import TeamMemberEmotionalStateCoaching from '../Coaching/TeamMemberEmotionalStateCoaching.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isAICoachingShown: {
    type: Boolean
  }
})

// states
const form = ref<Form>(
  new Form({
    meta: null
  })
)
const model = ref()
let abortController: AbortController

// computed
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
