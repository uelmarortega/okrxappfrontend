<template>
  <div class="bg-white border-b flex">
    <div class="p-2">
      <div class="bg-gray-100 text-gray-500 rounded px-2 py-1">
        <span v-if="reportOutReporter?.reporter_type == ReportOutReporterType.Department">
          Department
        </span>
        <span v-else-if="reportOutReporter?.reporter_type == ReportOutReporterType.Huddle">
          Huddle
        </span>
        <span v-else-if="reportOutReporter?.reporter_type == ReportOutReporterType.User">
          Team Member
        </span>
      </div>
    </div>
    <div class="flex items-center pr-3">
      <div v-if="reportOutReporter?.reporter_type == ReportOutReporterType.Department"> {{ department?.name }} </div>
      <div v-else-if="reportOutReporter?.reporter_type == ReportOutReporterType.Huddle"> {{ huddle?.name }} </div>
      <div class="flex items-center" v-else-if="reportOutReporter?.reporter_type == ReportOutReporterType.User">
        <div class="mr-2">
          <UserAvatar v-if="user" :user="user" />
        </div>
        <div>
          <div>
            {{ user?.profile?.full_name }}
          </div>
        </div>
      </div>
    </div>

    <div class="border-l flex">
      <RouterLink v-slot="{ isActive }" class="p-3 relative"
        :to="{ name: 'report_outs.wins' }">
        <span :class="{'text-primary' : isActive}">
          Wins
        </span>
        <div v-if="isActive" class="w-full h-[2px] bg-primary absolute left-0 bottom-0"></div>
      </RouterLink>
      <RouterLink v-slot="{ isActive }" class="p-3 relative"
        :to="{ name: 'report_outs.okrxs' }">
        <span :class="{'text-primary' : isActive}">
          Scoreboards
        </span>
        <div v-if="isActive" class="w-full h-[2px] bg-primary absolute left-0 bottom-0"></div>
      </RouterLink>
      <RouterLink v-slot="{ isActive }" class="p-3 relative"
        :to="{ name: 'report_outs.kpis' }">
        <span :class="{'text-primary' : isActive}">
          KPIs
        </span>
        <div v-if="isActive" class="w-full h-[2px] bg-primary absolute left-0 bottom-0"></div>
      </RouterLink>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// stores
import { userStore } from '@/stores/user';
import { huddleStore } from '@/stores/huddle/huddle';
import { departmentStore } from '@/stores/department/department';
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';

// enums
import ReportOutReporterType from '@/enum/modules/report_out/ReportOutReporterType';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// computed
const reportOutReporter = computed(() => reportOutReporterStore().entries.find(i => i.report_out_reporter_id == props.reportOut.current_reporter_id))
const user = computed(() => userStore().entries.find((i) => i.user_id === reportOutReporter.value?.reporter_id))
const department = computed(() => departmentStore().entries.find(i => i.department_id === reportOutReporter.value?.reporter_id))
const huddle = computed(() => huddleStore().entries.find((i) => i.huddle_id === reportOutReporter.value?.reporter_id))
</script>