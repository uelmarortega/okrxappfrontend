<template>
  <div class="bg-white border-b flex dark:bg-black-900 dark:border-gray-600">
    <div class="p-2">
      <div class="bg-gray-100 text-gray-500 rounded px-2 py-1 dark:bg-black-600 dark:text-black-400">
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
    <div class="flex items-center pr-3 dark:text-black-400">
      <div v-if="reportOutReporter?.reporter_type == ReportOutReporterType.Department">
        {{ department?.name }}
      </div>
      <div v-else-if="reportOutReporter?.reporter_type == ReportOutReporterType.Huddle">
        {{ huddle?.name }}
      </div>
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

    <div class="border-l dark:border-l-gray-600 flex">
      <router-link v-if="isCurrentOrganizationGoTeam" :to="{ name: 'report_outs.wins' }" custom v-slot="{ route, isActive, href, navigate }">
        <a class="block relative p-3 dark:text-black-400" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <span> Wins </span>
          <div v-if="isActive" class="w-full h-[2px] bg-primary absolute left-0 bottom-0 dark:bg-white"></div>
        </a>
      </router-link>
      <router-link :to="{ name: 'report_outs.okrxs' }" custom v-slot="{ route, isActive, href, navigate }">
        <a class="block relative p-3 dark:text-black-400" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <span> Scoreboards </span>
          <div v-if="isActive" class="w-full h-[2px] bg-primary absolute left-0 bottom-0 dark:bg-white"></div>
        </a>
      </router-link>
      <router-link v-if="canNavigateToKPI && useSubscription().hasSubscriptionTier(Tier.Basic)" :to="{ name: 'report_outs.kpis' }" custom v-slot="{ route, isActive, href, navigate }">
        <a class="block relative p-3 dark:text-black-400" :href="href" @click="(evt) => {
            navigate(evt)
            macroControl.updateCurrentPage(route.name)
          }
          " :class="macroControl.getClass(route.name) + (isActive ? ' text-primary' : '')">
          <span> KPIs </span>
          <div v-if="isActive" class="w-full h-[2px] bg-primary absolute left-0 bottom-0 dark:bg-white"></div>
        </a>
      </router-link>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, type PropType } from 'vue'
import { useRouter } from 'vue-router'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut'

// stores
import { userStore } from '@/stores/user'
import { huddleStore } from '@/stores/huddle/huddle'
import { departmentStore } from '@/stores/department/department'
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'

// enums
import ReportOutReporterType from '@/enum/modules/report_out/ReportOutReporterType'
import Model from '@/enum/modules/Model'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { sessionStore } from '@/stores/session/session'
import useMacroControl from '@/composables/utils/Session/useMacroControl'
import { authStore } from '@/stores/auth'
import useSubscription from '@/composables/utils/Subscription/useSubscription'
import Tier from '@/enum/modules/subscription/Tier'

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

const router = useRouter()

// state
const macroControl = useMacroControl()

// computed
const isCurrentOrganizationGoTeam = computed(() => authStore().isCurrentOrganizationGoTeam)
const reportOutReporter = computed(() =>
  reportOutReporterStore().entries.find(
    (i) => sessionStore().meta?.report_out_reporter_id == i.report_out_reporter_id
  )
)
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === reportOutReporter.value?.reporter_id)
)
const department = computed(() =>
  departmentStore().entries.find((i) => i.department_id === reportOutReporter.value?.reporter_id)
)
const huddle = computed(() =>
  huddleStore().entries.find((i) => i.huddle_id === reportOutReporter.value?.reporter_id)
)
const canNavigateToKPI = computed(() => {
  return reportOutReporter.value?.reporter_type === Model.Huddle || reportOutReporter.value?.reporter_type === Model.User
})

onMounted(() => {
  if (!isCurrentOrganizationGoTeam.value) {
    router.replace({ name: 'report_outs.okrxs', params: { report_out_id: router.currentRoute.value.params.report_out_id } })
  }
})
</script>
