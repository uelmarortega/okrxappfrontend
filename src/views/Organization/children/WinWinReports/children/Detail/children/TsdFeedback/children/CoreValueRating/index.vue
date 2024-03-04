<template>
  <div v-if="relevantUsers.length > 0">
    <ValueRating readOnly notExpanded notDisplayedWithoutResponse class="mb-3" v-for="user in relevantUsers"
      :key="user.user_id" :user="user" :winWinReport="winWinReport" />
  </div>
  <div v-else>
    <div class="text-gray-700">No ratings yet</div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { coreValueRatingStore } from '@/stores/core_value/core_value_rating';
import { userStore } from '@/stores/user';

// common components
import ValueRating from '@/views/Organization/children/WinWinReportTsdFeedbackForm/children/ValueRatings/components/ValueRating/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

// computed
const relevantUsers = computed(() => userStore().entries
  .map((user) => ({
    ...user, first_core_value_rating: coreValueRatingStore().entries.find(rating => {
      return rating.rater_id == user.user_id && rating.rater_type == 'user' && rating.core_value_ratingable_id == props.winWinReport.win_win_report_id && rating.core_value_ratingable_type == 'win_win_report'
    })
  }))
  .filter(user => user.first_core_value_rating)
  .sort((a: any, b: any) => {
    return a.first_core_value_rating?.created_at.localeCompare(b.first_core_value_rating?.created_at)
  })
)

onMounted(() => {
  coreValueRatingStore().get({
    params: {
      core_value_ratingable_id: props.winWinReport.win_win_report_id,
      core_value_ratingable_type: 'win_win_report',
      eager_loads: ['rater.profile'],
      not_paginated: true
    },
    use_fetch_history: true
  })
})
</script>