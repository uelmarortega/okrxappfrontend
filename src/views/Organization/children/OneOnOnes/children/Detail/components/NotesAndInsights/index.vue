<template>
  <div class="flex flex-col px-3 mb-3">
    <div class="flex">
      <div class="cursor-pointer px-3 py-1" :class="{ 'text-primary border-primary border-b': view == 'notes' }"
        @click="view = 'notes'">
        <Fa :icon="['fad', 'notes']" />
        Keep Notes
      </div>
      <div class="cursor-pointer px-3 py-1" :class="{ 'text-primary border-primary border-b': view == 'insights' }"
        @click="view = 'insights'">
        <Fa :icon="['fas', 'sparkles']" />
        Pre-Meeting Insights
      </div>
    </div>
    <Notes class="flex-1" :one-on-one="oneOnOne" :session="session" v-show="view == 'notes'" />
    <AiInsights class="flex-1" v-if="session && session?.meta?.pre_meeting_insight_status == 'completed'"
      :oneOnOne="oneOnOne" :session="session" v-show="view == 'insights'" />
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';

// relative components
import Notes from './components/Notes/index.vue'
import AiInsights from './components/AiInsights/index.vue'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
})

// refs
const view = ref('notes')
</script>