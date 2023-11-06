<template>
  <div class="rounded p-1">
    <div class="flex">
      <div v-if="children.length > 0">
        <button @click="expand" class="p-2 px-3">
          <Fa :icon="['fas', reportOutReporter.is_expanded ? 'chevron-up' : 'chevron-down']" />
        </button>
      </div>
      <div
        class="p-2 cursor-pointer hover:bg-gray-200 grow rounded"
        :class="{ '!bg-primary text-white': isActive }"
        @click="select"
      >
        <div v-if="reportOutReporter.reporter_type === ReportOutReporterType.Department">
          {{ department?.name }}
        </div>
        <div v-else-if="reportOutReporter.reporter_type === ReportOutReporterType.Huddle">
          {{ huddle?.name }}
        </div>
        <div
          v-else-if="reportOutReporter.reporter_type === ReportOutReporterType.User"
          class="flex"
        >
          <UserAvatar class="mr-2" v-if="user" :user="user" />
          <div>
            <div class="line-clamp-1">
              {{ user?.profile?.full_name }}
            </div>
            <div
              :class="{ 'text-white grow rounded': isActive }"
              class="text-sm text-gray-600 line-clamp-1"
            >
              {{ user?.profile?.role }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="pl-5" v-show="children.length > 0 && props.reportOutReporter.is_expanded">
      <Reporter
        :reportOut="reportOut"
        :report-out-reporter="report_out_reporter"
        v-for="report_out_reporter in children"
        :key="report_out_reporter.report_out_reporter_id"
      />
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
import { reportOutStore } from '@/stores/report_out/report_out'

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
)
const isActive = computed(
  () => props.reportOut.current_reporter_id == props.reportOutReporter.report_out_reporter_id
)

// functions
function expand() {
  const form = new Form({
    is_expanded: null
  })

  form.is_expanded = !props.reportOutReporter.is_expanded

  reportOutReporterStore().patch(props.reportOutReporter.report_out_reporter_id, form, null, true)
}
function select() {
  const form = new Form({
    current_reporter_id: props.reportOutReporter.report_out_reporter_id
  })

  reportOutStore().patch(props.reportOut.report_out_id, form, null, true)
}
</script>
