<template>
  <div>
    <div class="mb-2 dark:text-black-400">What can you do to make today great?</div>
    <Textarea :disabled="oneOnOne.deleted_at" rows="5" @change="handleChange" inputClass="text-sm" v-model="model" />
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

// states
const form = ref<Form>(
  new Form({
    meta: null
  })
)
const model = ref()
let abortController: AbortController

// computed
const memberCanDo = computed(() => props.session.meta?.member_can_do)

// methods
function handleChange() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    member_can_do: model.value
  }

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

watch(
  () => memberCanDo.value,
  () => {
    model.value = memberCanDo.value
  },
  { immediate: true }
)
</script>
