<template>
  <div>
    <div class="text-lg !text-left mb-4">Two-word Barometer</div>

    <div class="flex gap-5 items-center !text-left">
      <div class="flex-1">
        <div class="!w-[400px]">
          <div class="text-md text-gray-500 mb-2">Release Word
            <Fa :icon="['fas', 'info-circle']" class="cursor-pointer text-gray-400 ml-1"
              v-tippy="`Think of a word that represents how you're feeling right now. The Release Word helps you let go of any feelings that might hinder your progress today.`" />
          </div>
          <Input @input="handleChange" size="lg" v-model="release" class="h-[45px] !text-md"
            placeholder="Example: 'Uncertain' or 'Hesitant'" />
        </div>
      </div>

      <div class="flex-1">
        <div class="!w-[400px]">
          <div class="text-md text-gray-500 mb-2">Power Word
            <Fa :icon="['fas', 'info-circle']" class="cursor-pointer text-gray-400 ml-1"
              v-tippy="`Choose a word that empowers you to move forward. Your Power Word should inspire how you'll approach challenges today.`" />
          </div>
          <Input @input="handleChange" size="lg" v-model="power" class="h-[45px] !text-md"
            placeholder="Example: 'Assured' or 'Focused'" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch } from 'vue'
import { useRouter } from 'vue-router'
import Form from '@/lib/Form'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'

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


const release = ref()
const power = ref()


const form = ref<Form>(
  new Form({
    meta: null
  })
)


let abortController: AbortController

// computed
const releaseWord = computed(() => props.session.meta?.release_word)
const powerWord = computed(() => props.session.meta?.power_word)

// methods
function handleChange() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    release_word: release.value,
    power_word: power.value
  }

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

watch(
  () => releaseWord.value,
  () => {
    release.value = releaseWord.value
  },
  { immediate: true }
)

watch(
  () => powerWord.value,
  () => {
    power.value = powerWord.value
  },
  { immediate: true }
)

</script>
