<template>
  <div>
    <div class="flex gap-3 dark:text-black-400">
      <div class="flex-1">
        <div>
          Top Challenges
        </div>
      </div>
      <div class="flex-1">
        <div>
          Opportunities and options for AI to assist
        </div>
      </div>
    </div>

    <!-- items -->
    <div class="mt-3">
      <Item :one-on-one="oneOnOne" :item="item" v-for="item in topChallenges" :key="item.id" @updated="handleUpdated"
        @removed="handleRemoved" />

      <AddItem v-if="!oneOnOne.deleted_at" :session="session" :topChallenges="topChallenges" />
    </div>
    <TopChallengesAndOpportunitiesCoaching v-if="isAICoachingShown" :session="session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'

// composables
import useRandomStringGenerator from '@/composables/utils/useRandomStringGenerator';

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { sessionStore } from '@/stores/session/session';

// relative components
import Item from './components/Item.vue'
import AddItem from './components/AddItem.vue'
import TopChallengesAndOpportunitiesCoaching from '../Coaching/TopChallengesAndOpportunitiesCoaching.vue';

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
  },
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
