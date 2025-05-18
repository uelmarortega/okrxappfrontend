<template>
  <div class="p-4 border-b dark:border-b-gray-600">
    <div class="flex items-center mb-2">
      <div>
        <UserAvatarGroup :users="users" />
      </div>
      <div class="text-lg ml-3 dark:text-white">
        {{ huddle.name }}
      </div>
    </div>

    <Brainstorm ref="brainstorm" :query="query" :okrxable-id="huddle.huddle_id" isXFactorAiInsightsDisplayed okrxable-type="huddle"
      isIncludeRetired />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { format, parseISO } from 'date-fns';

// types
import type { Huddle } from '@/types/Huddle/Huddle';
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import UserAvatarGroup from '@/components/atomic-design/molecules/UserAvatarGroup.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// computed
const query = computed(() => ({ include_retired: true, date_range: { from: format(parseISO(props.winWinReport.period_start_date), 'yyyy-MM-dd'), to: format(parseISO(props.winWinReport.period_end_date), 'yyyy-MM-dd') } }))
const users = computed(() => props.huddle.limited_huddle_users?.map(i => i.user) || [])
</script>