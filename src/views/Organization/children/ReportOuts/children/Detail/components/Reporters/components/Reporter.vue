<template>
  <div class="rounded p-1">
    <div class="flex">
      <div v-if="children.length > 0">
        <button @click="expand" class="p-2 px-3">
          <Fa :icon="['fas', reportOutReporter.is_expanded ? 'chevron-up' : 'chevron-down']" class="dark:text-black-400" />
        </button>
      </div>
      <div class="p-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-black-700 dark:hover:text-black-400 dark:text-black-400 grow rounded" :class="(isSelectedInControlView
        ? '!bg-warning shadow-md text-white'
        : isSelected
          ? '!bg-primary shadow-md text-white'
          : '')
        " @click="select">
        <div v-if="reportOutReporter.reporter_type === ReportOutReporterType.Department">
          {{ department?.name }}
        </div>
        <div v-else-if="reportOutReporter.reporter_type === ReportOutReporterType.Huddle">
          {{ huddle?.name }}
        </div>
        <div v-else-if="reportOutReporter.reporter_type === ReportOutReporterType.User" class="flex">
          <UserAvatar class="mr-2" v-if="user" :user="user" />
          <div>
            <div class="line-clamp-1 dark:text-white">
              {{ user?.profile?.full_name }}
            </div>
            <div :class="{ 'text-white grow rounded': isSelectedInControlView || isSelected }"
              class="text-sm text-gray-600 line-clamp-1 dark:text-black-400">
              {{ user?.profile?.role ? user.profile.role : 'Unassigned' }}
            </div>
          </div>
        </div>
        <div v-else>
          {{ reportOutReporter.name }}
        </div>
      </div>
    </div>

    <div class="pl-5" v-show="children.length > 0 && props.reportOutReporter.is_expanded">
      <Reporter :reportOut="reportOut" :report-out-reporter="report_out_reporter" v-for="report_out_reporter in children"
        :key="report_out_reporter.report_out_reporter_id" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter'

// stores
import { userStore } from '@/stores/user'
import { departmentStore } from '@/stores/department/department'
import { huddleStore } from '@/stores/huddle/huddle'
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'

// enums
import ReportOutReporterType from '@/enum/modules/report_out/ReportOutReporterType'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import type { ReportOut } from '@/types/ReportOut/ReportOut'
import { sessionStore } from '@/stores/session/session'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

const props = defineProps({
  reportOutReporter: {
    type: Object as PropType<ReportOutReporter>,
    required: true
  },
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.reportOutReporter.reporter_id)
)
const department = computed(() =>
  departmentStore().entries.find((i) => i.department_id === props.reportOutReporter.reporter_id)
)
const huddle = computed(() =>
  huddleStore().entries.find((i) => i.huddle_id === props.reportOutReporter.reporter_id)
)
const children = computed(() =>
  reportOutReporterStore().entries.filter(
    (i) => i.parent_id === props.reportOutReporter.report_out_reporter_id
  )
  .sort((a, b) => a.order - b.order)
)
const isSelected = computed(() => {
  return (
    props.reportOutReporter.report_out_reporter_id ===
    (sessionStore().currentSession?.status == SessionStatus.InProgress
      ? sessionStore().currentSession?.meta?.report_out_reporter_id
      : sessionStore().meta?.report_out_reporter_id)
  )
})
const isSelectedInControlView = computed(() => {
  return (
    props.reportOutReporter.report_out_reporter_id === sessionStore().localMeta?.report_out_reporter_id &&
    sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view
  )
})

// methods
function expand() {
  const form = new Form({
    is_expanded: null
  })

  form.is_expanded = !props.reportOutReporter.is_expanded

  reportOutReporterStore().patch(props.reportOutReporter.report_out_reporter_id, form, null, true)
}
function select() {
  sessionStore().setMeta({ report_out_reporter_id: props.reportOutReporter.report_out_reporter_id })
}
</script>
