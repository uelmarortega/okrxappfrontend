<template>
  <Fa v-if="macro === 'checkin'" :icon="['fal', 'user-check']" />
  <Fa v-else-if="macro === 'agenda'" :icon="['fal', 'circle-o']" />
  <OKRx v-else-if="macro === 'scoreboards'" />
  <TaskPriority v-else-if="macro === 'top_priorities'" />
  <RetrospectiveStatistic v-else-if="macro === 'retro_stats'" />
  <Coaching v-else-if="macro === 'coaching_log'" />
  <Framework v-else-if="macro === 'frameworks'" />
  <DeepWorkZone v-else-if="macro === 'deep_work_zone'" />
  <History v-else-if="macro === 'room_history'" />
  <Teramind v-else-if="macro === 'teramind'" />
  <LinkedInLearning v-else-if="macro === 'linkedin_learning'" />
</template>
<script setup lang="ts">
// common components
import TaskPriority from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import History from '@/components/atomic-design/atoms/icons/oneOnOne/History.vue'
import Framework from '@/components/atomic-design/atoms/icons/oneOnOne/Framework.vue'
import Coaching from '@/components/atomic-design/atoms/icons/oneOnOne/Coaching.vue'
import RetrospectiveStatistic from '@/components/atomic-design/atoms/icons/retrospective/RetrospectiveStatistic.vue'
import Teramind from '@/components/atomic-design/atoms/icons/oneOnOne/teramind.vue'
import DeepWorkZone from '@/components/atomic-design/atoms/icons/oneOnOne/DeepWorkZone.vue'
import LinkedInLearning from '@/components/atomic-design/atoms/icons/oneOnOne/LinkedInLearning.vue'

defineProps({
  macro: {
    type: String,
    required: true
  }
})
</script>