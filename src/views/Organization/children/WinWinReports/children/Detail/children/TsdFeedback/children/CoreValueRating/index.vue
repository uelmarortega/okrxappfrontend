<template>
  <div v-if="isLoading">
    <LoaderPlaceholder />
  </div>
  <div v-else-if="coreValues.length > 0">
    <div v-if="relevantUsers.length > 0 || hasWinWinClientPocRating">
      <!-- client POC rating -->
      <ValueRating v-if="winWinClientPoc && hasWinWinClientPocRating" class="mb-3" readOnly
        :raterId="winWinClientPoc.win_win_client_poc_id" raterType="win_win_client_poc"
        :organizationId="clientable?.organization_id" :winWinReport="winWinReport" :winWinClientPoc="winWinClientPoc" />

      <ValueRating readOnly notDisplayedWithoutResponse class="mb-3" v-for="user in relevantUsers" :key="user.user_id"
        :user="user" :organizationId="clientable?.organization_id" :winWinReport="winWinReport" :raterId="user.user_id"
        raterType="user" />
    </div>
    <div v-else>
      <div class="text-gray-700 dark:text-black-400">No ratings yet</div>
    </div>
  </div>
  <div v-else>
    <p class="text-center text-gray-500 mt-9 dark:text-black-400">No core values found for this organization yet.</p>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import Model from '@/enum/modules/Model';

// stores
import { coreValueRatingStore } from '@/stores/core_value/core_value_rating';
import { userStore } from '@/stores/user';
import { coreValueStore } from '@/stores/core_value/core_value';
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc';
import { clientableStore } from '@/stores/clientable/clientable';

// common components
import ValueRating from '@/components/atomic-design/molecules/Tsd/ValueRating/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

// refs
const isLoading = ref(true)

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
const winWinClientPoc = computed(() => winWinClientPocStore().entries.find(i => i.win_win_report_id == props.winWinReport.win_win_report_id))
const hasWinWinClientPocRating = computed(() => {
  if (!winWinClientPoc.value) return false

  return coreValueRatingStore().entries.some(i => i.rater_id == winWinClientPoc.value?.win_win_client_poc_id && i.rater_type == 'win_win_client_poc' && i.core_value_ratingable_id == props.winWinReport.win_win_report_id && i.core_value_ratingable_type == 'win_win_report')
})
const clientable = computed(() => clientableStore().entries.find(i => i.resource_type === Model.WinWinReport && i.resource_id === props.winWinReport.win_win_report_id))
const coreValues = computed(() => coreValueStore().entries.filter(i => i.organization_id == (clientable.value?.organization_id || props.winWinReport.organization_id)))

onMounted(async () => {
  if (clientable.value) {
    // fetch core values from client
    await clientableStore().find(clientable.value.clientable_id, {
      eager_loads: ['organization.coreValues']
    })
  }

  await coreValueStore().get({
    use_fetch_history: true
  })
  coreValueRatingStore().get({
    params: {
      core_value_ratingable_id: props.winWinReport.win_win_report_id,
      core_value_ratingable_type: 'win_win_report',
      eager_loads: ['rater'],
      not_paginated: true
    },
    use_fetch_history: true
  })

  isLoading.value = false
})
</script>