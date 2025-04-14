<template>
  <div v-if="reviewDate && nextWinWinReport" class="mb-[60px]">
    <h6 class="mb-1 dark:text-black-400">Next WIN:WIN Schedule</h6>
    <router-link :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: nextWinWinReport.win_win_report_id } }" class="bg-blue-600 flex h-[150px] text-white rounded-md py-6 px-10">
      <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 dark:border-r-gray-600">
        <h1 class="font-weight-normal text-5xl">{{ useDateFormatter().formatDate(reviewDate, 'dd') }}</h1>
        <p class="text-[16px]">{{ useDateFormatter().formatDate(reviewDate, 'LLL yyyy') }}</p>
      </div>
      <div class="border-l px-4 dark:border-l-gray-600">
        <p class="text-md font-semibold">{{ nextWinWinReport.name }}</p>
        <p>{{ useDateFormatter().formatDate(reviewDate, 'hh:mm a') }}</p>
        <div class="flex" v-if="facilitator">
          <UserAvatar :user="facilitator" :size="30" class="w-8 flex items-center justify-center" />
          <div class="flex flex-col p-2">
            <span class="text-[15px] font-semibold">{{ facilitator.profile?.full_name }}</span>
            <span class="text-[13px]">{{ Position.extractPositionTitle(facilitator) }}</span>
          </div>
        </div>
      </div>

    </router-link>
  </div>
</template>
<script setup lang="ts">
// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { useDateFormatter } from '@/composables/utils/useDateFormatter';
import Model from '@/enum/modules/Model';
import Position from '@/lib/Position'
import { scheduleStore } from '@/stores/schedule/schedule';
import { userStore } from '@/stores/user';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import type { User } from '@/types/User/User';
import { parseISO } from 'date-fns';
import { computed, onMounted, type PropType } from 'vue';


const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  }
})

// computed
const nextWinWinReport = computed(() => {
  // upcoming WIN:WIN Reviews
  const win_win_reports = winWinReportStore().entries.filter((i) => i.user_id === props.user.user_id &&
    i.status === 'on-schedule' &&
    scheduleStore().entries.find(schedule => schedule.scheduleable_type === Model.WinWinReport && schedule.scheduleable_id === i.win_win_report_id) != null)
    .sort((a, b) => {
      const a_schedule = scheduleStore().entries.find(schedule => schedule.scheduleable_type === Model.WinWinReport && schedule.scheduleable_id === a.win_win_report_id)
      const b_schedule = scheduleStore().entries.find(schedule => schedule.scheduleable_type === Model.WinWinReport && schedule.scheduleable_id === b.win_win_report_id)

      return parseISO(a_schedule?.start_date + ' ' + a_schedule?.start_time).getTime() - parseISO(b_schedule?.start_date + ' ' + b_schedule?.start_time).getTime()
    })

  if (win_win_reports.length > 0) {
    return win_win_reports[0]
  }

  return
})
const schedule = computed(() => scheduleStore().entries.find(schedule => schedule.scheduleable_type === Model.WinWinReport && schedule.scheduleable_id === nextWinWinReport.value?.win_win_report_id))
const reviewDate = computed(() => {
  if (schedule.value) {
    return new Date(schedule.value.start_date + ' ' + schedule.value.start_time)
  }

  return
})
const facilitator = computed(() => userStore().entries.find(i => i.user_id === nextWinWinReport.value?.facilitator_id))

// functions
function fetch() {
  winWinReportStore().get({
    params: {
      user_id: props.user.user_id,
      status: 'on-schedule',
      eager_loads: ['schedule','facilitator.profile'],
      per_page: 1,
      order_by: 'schedule',
      order_direction: 'desc'
    },
    use_fetch_history: true
  })
}

onMounted(() => {
  fetch()
})
</script>