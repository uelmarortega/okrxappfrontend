<template>
  <div v-if="authRetrospectiveUser" class="px-3">
    <RetrospectiveEntry
      v-if="route.name === 'retrospective.entries'"
      :retrospective="retrospective"
      :authRetrospectiveUser="authRetrospectiveUser"
      :retrospectiveUsers="retrospectiveUsers"
    />
    <VoteCounts
      v-if="route.name === 'retrospective.voting'"
      :retrospective="retrospective"
      :retrospectiveUsers="retrospectiveUsers"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { useRoute } from 'vue-router'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { authStore } from '@/stores/auth'

// relative components
import RetrospectiveEntry from './components/RetrospectiveEntry/index.vue'
import VoteCounts from './components/VoteCounts.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const route = useRoute()

// computed
const retrospectiveUsers = computed(() =>
  retrospectiveUserStore().entries.filter(
    (i) => i.retrospective_id === props.retrospective.retrospective_id
  )
)
const authRetrospectiveUser = computed(() =>
  retrospectiveUsers.value.find((i) => i.user_id === authStore().user?.user_id)
)
</script>
