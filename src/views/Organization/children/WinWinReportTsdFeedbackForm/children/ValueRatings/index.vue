<template>
  <div v-if="coreValues.length > 0">
    <div v-if="isAuthReviewer">
      <!-- client POC rating -->
      <ValueRating v-if="winWinClientPoc && hasWinWinClientPocRating" class="mb-3" readOnly
        :organizationId="clientable?.organization_id" :user="winWinClientPocUser"
        :raterId="winWinClientPoc.win_win_client_poc_id" raterType="win_win_client_poc" :winWinReport="winWinReport"
        :winWinClientPoc="winWinClientPoc" />

      <ValueRating readOnly notExpanded notDisplayedWithoutResponse class="mb-3" v-for="user in relevantUsers"
        :organizationId="clientable?.organization_id" :key="user.user_id" :user="user" :winWinReport="winWinReport"
        :raterId="user.user_id" raterType="user" />
    </div>
    <ValueRating ref="authValueRating" class="mb-3" v-if="auth" :organizationId="clientable?.organization_id"
      :user="auth" :winWinReport="winWinReport" :raterId="auth.user_id" raterType="user" />
  </div>
  <div v-else>
    <p class="text-center text-gray-500 mt-9 dark:text-black-400">No core values found for this organization yet.</p>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { authStore } from '@/stores/auth';
import { coreValueRatingStore } from '@/stores/core_value/core_value_rating';
import { userStore } from '@/stores/user';
import { winWinClientPocStore } from '@/stores/win_win/win_win_client_poc';

// common components
import ValueRating from '@/components/atomic-design/molecules/Tsd/ValueRating/index.vue'
import Model from '@/enum/modules/Model';
import { clientableStore } from '@/stores/clientable/clientable';
import { coreValueStore } from '@/stores/core_value/core_value';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

// refs
const authValueRating = ref<InstanceType<typeof ValueRating>>()

// computed
const auth = computed(() => authStore().user)
const isAuthReviewer = computed(
  () => props.winWinReport.facilitator_id === authStore().user?.user_id
)
const relevantUsers = computed(() => userStore().entries
  .map((user) => ({
    ...user, first_core_value_rating: coreValueRatingStore().entries.find(rating => {
      return rating.rater_id == user.user_id && rating.rater_type == 'user' && rating.core_value_ratingable_id == props.winWinReport.win_win_report_id && rating.core_value_ratingable_type == 'win_win_report'
    })
  }))
  .filter(user => user.first_core_value_rating && user.user_id != auth.value?.user_id)
  .sort((a: any, b: any) => {
    return a.first_core_value_rating?.created_at.localeCompare(b.first_core_value_rating?.created_at)
  })
)
const winWinClientPoc = computed(() => winWinClientPocStore().entries.find(i => i.win_win_report_id == props.winWinReport.win_win_report_id))
const winWinClientPocUser = computed(() => userStore().entries.find(i => i.user_id === winWinClientPoc.value?.user_id))
const clientable = computed(() => clientableStore().entries.find(i => i.resource_type === Model.WinWinReport && i.resource_id === props.winWinReport.win_win_report_id))
const coreValues = computed(() => coreValueStore().entries.filter(i => i.organization_id == (clientable.value?.organization_id || authStore().currentOrganization.organization_id)))
const hasWinWinClientPocRating = computed(() => {
  if (!winWinClientPoc.value) return false

  return coreValueRatingStore().entries.some(i => i.rater_id == winWinClientPoc.value?.win_win_client_poc_id && i.rater_type == 'win_win_client_poc' && i.core_value_ratingable_id == props.winWinReport.win_win_report_id && i.core_value_ratingable_type == 'win_win_report')
})

onBeforeRouteLeave(async (to, from, next) => {
  if (authValueRating.value?.isUnsaved) {
    var result = await confirm("There are unsaved changes, do you wish to discard them?")

    if (result) {
      next()
    } else {
      return false
    }
  }
  next()
})
onMounted(() => {
  window.addEventListener('beforeunload', (event) => {
    if (authValueRating.value?.isUnsaved) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
})
</script>