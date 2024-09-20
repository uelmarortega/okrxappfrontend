<template>
  <div>
    test
  </div>
  <div v-if="session" class="rounded bg-white grid grid-cols-4 border">
    <CheckIn :session="session" :index="0" :currentStepIndex="currentStepIndex" />
    <MeetAndDiscuss :session="session" :index="1" :currentStepIndex="currentStepIndex" />
    <WrapUpAndPlanAhead :session="session" :index="2" :currentStepIndex="currentStepIndex" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// stores
import { sessionStore } from '@/stores/session/session'

// types
import type { Session } from '@/types/Session/Session'

// relative components
import CheckIn from './components/CheckIn.vue'
import MeetAndDiscuss from './components/MeetAndDiscuss.vue'
import WrapUpAndPlanAhead from './components/WrapUpAndPlanAhead.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// state
const route = useRoute()
const router = useRouter()

const currentPage = computed(() => sessionStore().meta?.current_page)

const currentStepIndex = computed(() => {
  switch (route.name) {
    case 'ai_powered.check_in':
      return 0
    case 'ai_powered.meet_and_discuss':
      return 1
    case 'ai_powered.wrap_up_and_plan_ahead':
      return 2
    default:
      return 0
  }
})

watch(
  () => [currentPage.value, props.session.status, props.session.session_id],
  () => {
    router.replace({ name: currentPage.value })
  }
)

</script>