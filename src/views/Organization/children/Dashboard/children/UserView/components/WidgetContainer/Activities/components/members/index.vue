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
import { huddleUserStore } from '@/stores/huddle/huddle_user';
import { huddleStore } from '@/stores/huddle/huddle';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { reportOutStore } from '@/stores/report_out/report_out';
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user';
import { userStore } from '@/stores/user';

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
    return oneOnOneUserStore().entries.filter(i => i.one_on_one_id === props.schedule.scheduleable_id)
  } else if (props.schedule.scheduleable_type == Model.WinWinReport) {
    return winWinUsers.value
  } else if (props.schedule.scheduleable_type == Model.Huddle) {
    return huddleUserStore().entries.filter(i => i.huddle_id === props.schedule.scheduleable_id)
  } else if (props.schedule.scheduleable_type == Model.ReportOut) {
    return reportOutReporterStore().entries.filter(i => i.reporter_type === 'user' && i.report_out_id === props.schedule.scheduleable_id)
  } else if (props.schedule.scheduleable_type == Model.Retrospective) {
    return retrospectiveUserStore().entries.filter(i => i.retrospective_id === props.schedule.scheduleable_id)
  }
  return
})


// methods
async function fetch() {
  switch (props.schedule.scheduleable_type) {
    case Model.Huddle:
      await huddleStore().find(props.schedule.scheduleable_id, {
        eager_loads: ['huddleUsers.user.profile', 'dateSession'],
      }, undefined, true)
      break
    case Model.OneOnOne:
      await oneOnOneStore().find(props.schedule.scheduleable_id, {
        eager_loads: ['oneOnOneUsers.user.profile', 'dateSession'],
      }, undefined, true)
      break
    case Model.WinWinReport:
      await winWinReportStore().find(props.schedule.scheduleable_id, {
        eager_loads: ['user.profile', 'facilitator.profile', 'dateSession'],
      }, undefined, true)
      break
    case Model.Retrospective:
      await retrospectiveStore().find(props.schedule.scheduleable_id, {
        eager_loads: ['retrospectiveUsers.user.profile', 'dateSession'],
      }, undefined, true)
      break
    case Model.ReportOut:
      await reportOutStore().find(props.schedule.scheduleable_id, {
        eager_loads: ['reportOutReporters.reporter', 'dateSession'],
      }, undefined, true)
      break
  }

  isLoaded.value = true
}

watch(() => props.view, () => {
  fetch()
})

onMounted(async () => {
  await fetch()
})
</script>