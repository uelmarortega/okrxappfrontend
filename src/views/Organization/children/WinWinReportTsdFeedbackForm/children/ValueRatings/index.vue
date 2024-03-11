<template>
  <div>
    <ValueRating ref="authValueRating" class="mb-3" v-if="auth" :user="auth" :winWinReport="winWinReport" />

    <div v-if="isAuthReviewer">
      <ValueRating readOnly notExpanded notDisplayedWithoutResponse class="mb-3" v-for="user in relevantUsers"
        :key="user.user_id" :user="user" :winWinReport="winWinReport" />
    </div>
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

// common components
import ValueRating from './components/ValueRating/index.vue'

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