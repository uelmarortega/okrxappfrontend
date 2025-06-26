<template>
  <div>
    <Input :disabled="oneOnOne.deleted_at" @change="handleChange" inputClass="text-sm" v-model="model" />
    <div class="text-sm text-gray-500 mt-1">Release Word</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, watch, computed } from 'vue'

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
import { sessionStore } from '@/stores/session/session'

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
const releaseWord = computed(() => props.session.meta?.release_word)

// methods
function handleChange() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    release_word: model.value
  }

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

watch(
  () => releaseWord.value,
  () => {
    model.value = releaseWord.value
  },
  { immediate: true }
)
</script>
