<template>
  <div class="!w-[800px]">
    <div class="flex gap-3">
      <div class="flex-1 !text-left">
        <div class="text-lg mb-3 ml-3">Top Challenges</div>
        <div class="text-[14px] text-gray-500 ml-3">Outline key hurdles impacting your work.</div>
      </div>
      <div class="flex-1 !text-left">
        <div class="text-lg mb-3 ml-3">Options and Opportunities</div>
        <div class="text-[14px] text-gray-500 ml-3">Brainstorm potential pathways and growth opportunities.</div>
      </div>
    </div>

    <!-- items -->
    <div class="py-3">
      <Item :item="item" v-for="item in topChallenges" :key="item.id" @updated="handleUpdated"
        @removed="handleRemoved" />

      <AddItem :session="session" :topChallenges="topChallenges" class="!text-left ml-3" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'

// composables
import useRandomStringGenerator from '@/composables/utils/useRandomStringGenerator';

// types
import type { Session } from '@/types/Session/Session'

// stores
import { sessionStore } from '@/stores/session/session';

// relative components
import Item from './components/Item.vue'
import AddItem from './components/AddItem.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const form = ref(
  new Form({
    meta: null
  })
)

// computed
const topChallenges = computed(() => form.value.meta?.top_challenges)
let abortController: AbortController

// functions
function handleUpdated(data: any) {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    top_challenges: form.value.meta.top_challenges.map((item: any) => {
      if (item.id === data.id) {
        return { ...item, ...data }
      }
      return item
    })
  }

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}
function handleRemoved(data: any) {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta.top_challenges = form.value.meta.top_challenges.filter((item: any) => item.id !== data.id)

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

watch(() => props.session.meta?.top_challenges, () => {
  if (!props.session.meta?.top_challenges || props.session.meta?.top_challenges?.length == 0) {
    form.value.meta = {
      ...props.session.meta,
      top_challenges: [
        { id: useRandomStringGenerator().createRandomString(), top_challenge: '', option_opportunity: '' },
        { id: useRandomStringGenerator().createRandomString(), top_challenge: '', option_opportunity: '' },
        { id: useRandomStringGenerator().createRandomString(), top_challenge: '', option_opportunity: '' },
      ],
    }
  } else {
    form.value.meta = props.session.meta
  }
}, { immediate: true })
</script>
