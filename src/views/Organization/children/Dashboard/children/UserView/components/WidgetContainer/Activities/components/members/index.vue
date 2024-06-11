<template>
  <div>
    <!-- @vue-ignore -->
    <MemberListView v-if="isLoaded" :members="users" :module-type="schedule.scheduleable_type" />
    <div v-else>loading...</div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, type PropType, onMounted } from 'vue'

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { userStore } from '@/stores/user';
import { scheduleUserStore } from '@/stores/schedule/schedule_user';

// enums
import Model from '@/enum/modules/Model';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// common components
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  },
  view: {
    type: String,
    required: true
  }
})

const isLoaded = ref(false)

// win:win cases
const winWinReport = computed(() => winWinReportStore().entries.find(i => i.win_win_report_id === props.schedule.scheduleable_id))
const facilitator = computed(() => userStore().entries.find(i => i.user_id === winWinReport.value?.facilitator_id))
const member = computed(() => userStore().entries.find(i => i.user_id === winWinReport.value?.user_id))
const winWinUsers = computed(() => {
  return [facilitator.value, member.value]
})

const users = computed<any>(() => {
  if (props.schedule.scheduleable_type == Model.OneOnOne) {
    return scheduleUserStore().entries.filter(i => i.schedule_id === props.schedule.schedule_id)
  } else if (props.schedule.scheduleable_type == Model.WinWinReport) {
    return winWinUsers.value
  } else if (props.schedule.scheduleable_type == Model.Huddle) {
    return scheduleUserStore().entries.filter(i => i.schedule_id === props.schedule.schedule_id)
  } else if (props.schedule.scheduleable_type == Model.ReportOut) {
    return scheduleUserStore().entries.filter(i => i.schedule_id === props.schedule.schedule_id)
  } else if (props.schedule.scheduleable_type == Model.Retrospective) {
    return scheduleUserStore().entries.filter(i => i.schedule_id === props.schedule.schedule_id)
  }
  return
})

watch(() => props.view, () => {
  isLoaded.value = true
})

onMounted(() => {
  isLoaded.value = true
})
</script>