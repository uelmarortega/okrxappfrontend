<template>
  <div class="h-full">
    <PerfectScrollbar>
      <div class="flex p-3">
        <div class="text-lg dark:text-white">
          Key Performance Indicators
        </div>
      </div>
      <div v-if="isLoaded" class="px-3 mt-4">
        <div v-if="kpis?.length">
          <h3 class="text-gray-700 font-medium mb-2">{{ text }}</h3>
          <Draggable class="relative min-h-[20px]" @sorted="handleSorted" :list="kpis" :group="'kpis'"
            handleButtonTop="5px" identifier-field="okrx_id">
            <template v-slot:body="{ item }">
              <KpiDisplay class="mb-2" :kpi="item" />
            </template>
          </Draggable>
        </div>
        <div v-else class="flex flex-col items-center justify-center">
          <VKpi :is-active="true" :absolute-center="false" class="mt-56" width="100" />
          <div class="text-muted text-lg dark:text-black-400">
            No KPI Found
          </div>
        </div>
      </div>
      <div class="p-5" v-else>
        <LoaderPlaceholder />
      </div>
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue';
import { useRouter } from 'vue-router';

// stores
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter';
import { sessionStore } from '@/stores/session/session';
import { huddleStore } from '@/stores/huddle/huddle';
import { okrxStore } from '@/stores/okrx/okrx';
import { userStore } from '@/stores/user';
import { profileStore } from '@/stores/profile';

// custom types
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import type { Okrx } from '@/types/Okrx/Okrx';
import type { Profile } from '@/types/Profile/Profile';

// enums
import Model from '@/enum/modules/Model';

// module components
import VKpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import KpiDisplay from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Kpis/components/Kpi/index.vue'

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  },
})

// refs
const router = useRouter()
const isLoaded = ref(false)
const abortController = ref<AbortController>()
const kpis = ref<Okrx[]>([])

// computed
const currentReportOutReporter = computed(() => {
  return reportOutReporterStore().entries.find((i) => i.report_out_reporter_id === sessionStore().meta?.report_out_reporter_id)
})

const user = computed(() => {
  if (currentReportOutReporter.value?.reporter_type === Model.User) {
    return userStore().entries.find(i => i.user_id === currentReportOutReporter.value?.reporter_id)
  }

  return null
})

const text = computed(() => {
  if (currentReportOutReporter.value?.reporter_type === Model.Huddle) {
    return 'Team KPIs'
  } else {
    const profile = profileStore().entries.find((profile: Profile) => profile.user_id === user.value?.user_id)

    return `${profile?.first_name}'s Individual KPIs`
  }
})

const isOkrxable = computed(() => {
  return currentReportOutReporter.value?.reporter_type === Model.Huddle || currentReportOutReporter.value?.reporter_type === Model.User
})

// functions
function handleSorted(data: Okrx[]) {
  okrxStore().sort({
    sort_data: data.map((okrx: Okrx, index: number) => ({ okrx_id: okrx.okrx_id, order: index + 1 }))
  })
}

function getKpis() {
  isLoaded.value = false
  let okrxable

  if (abortController.value) {
    abortController.value.abort()
  }

  if (currentReportOutReporter.value?.reporter_type === Model.Huddle) {
    okrxable = {
      okrxable_type: 'huddle-kpi',
      okrxable_id: huddleStore().entries.find(i => i.huddle_id === currentReportOutReporter.value?.reporter_id)?.huddle_id
    }
  } else {
    okrxable = {
      okrxable_type: 'user-kpi',
      okrxable_id: user.value?.user_id
    }
  }

  abortController.value = new AbortController()

  okrxStore().get({
    params: {
      ...okrxable,
      eager_loads: ['kpiDetail', 'okrxEntries', 'okrxWaypoints']
    },
    abort_controller: abortController.value
  })
    .then((kpi: any) => {
      kpis.value = kpi.data
    })
    .finally(() => isLoaded.value = true)
}

// watchers
watch(
  currentReportOutReporter,
  () => getKpis()
)

watch(
  isOkrxable,
  () => {
    if (!isOkrxable.value) {
      router.push({ name: 'report_outs.wins' })
    }
  }
)

onMounted(() => {
  if (!isOkrxable.value) {
    router.push({ name: 'report_outs.wins' })
    return
  }

  getKpis()
})
</script>