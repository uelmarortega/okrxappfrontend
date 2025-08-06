<template>
  <div v-if="session" class="rounded bg-white grid grid-cols-4 border dark:bg-black-800 dark:border-gray-600">
    <Introduction
      :session="session"
      :index="0"
      :currentStepIndex="currentStepIndex"
      :retrospective="retrospective"
    />
    <RetroEntries
      :session="session"
      :index="1"
      :currentStepIndex="currentStepIndex"
      :retrospective="retrospective"
    />
    <Voting
      :session="session"
      :index="2"
      :currentStepIndex="currentStepIndex"
      :retrospective="retrospective"
    />
    <ActionItems
      :session="session"
      :index="3"
      :currentStepIndex="currentStepIndex"
      :retrospective="retrospective"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { Session } from '@/types/Session/Session'

// stores
import { sessionStore } from '@/stores/session/session'

// relative components
import Introduction from './components/Introduction.vue'
import RetroEntries from './components/RetroEntries.vue'
import Voting from './components/Voting.vue'
import ActionItems from './components/ActionItems.vue'
import SessionStatus from '@/enum/modules/session/SessionStatus'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// state
const route = useRoute()
const router = useRouter()

// computed
const currentPage = computed(() => sessionStore().meta?.current_page)
const currentStepIndex = computed(() => {
  switch (route.name) {
    case 'retrospective.introduction':
      return 0
    case 'retrospective.entries':
      return 1
    case 'retrospective.voting':
      return 2
    case 'retrospective.action_items':
      return 3
    default:
      return 0
  }
})

onMounted(() => {
  if (props.session.status == SessionStatus.InProgress) {
    if (currentPage.value == null) {
      sessionStore().setMeta({
        current_page: 'retrospective.introduction'  
      })
    } else {
      router.replace({ name: currentPage.value })
    }
  }
})

watch(
  () => [currentPage.value, props.session.status, props.session.session_id],
  () => {
    router.replace({
      name: currentPage.value,
      ...(route.query.trashed ? { query: { trashed: route.query.trashed } } : {})
    })
  }
)
</script>
