<template>
  <div class="kpi-item bg-white rounded hover:border-gray-500 dark:bg-black-600">
    <div class="flex p-3 items-center">
      <div class="pr-3 pt-2">
        <VKpi :is-active="true" class="!relative mt-2" width="20" />
      </div>
      <div class="flex items-center space-x-2">
        <p class="dark:text-white">{{ kpi.objective_statement }}</p>
        <div v-if="kpi.recipient_id" class="flex items-center space-x-1 bg-green-50 text-green-500 p-1 text-xs rounded-md">
          <Fa :icon="['fas', 'chart-network']"/>
          <p>Connected</p>        
        </div>
      </div>

      <div class="ml-auto">
        <div class="ml-auto">
          <button v-tippy="'Table View'" class="p-0 px-1" @click="updateCurrentView('table')"
            :class="[ form.current_view == 'table' ? 'text-primary dark:text-white' : 'text-gray-600 dark:text-black-400 dark:hover:text-white' ]">
            <Fa :icon="['fal', 'table']"></Fa>
          </button>
          <button v-tippy="'Graph View'" class="p-0 px-1" @click="updateCurrentView('chart')"
            :class="[ form.current_view == 'chart' ? 'text-primary dark:text-white' : 'text-gray-600 dark:text-black-400 dark:hover:text-white' ]">
            <Fa :icon="['fal', 'chart-line']"></Fa>
          </button>
        </div>
      </div>
      <Options :kpi="kpi" @edit="handleEdit" @activity="handleViewActivity" />
    </div>

    <div>
      <div v-if="waypoints.length">
        <div class="px-3 pb-3" v-if="form.current_view === 'table'">
          <WaypointsTable :kpi="kpi" :kpi_detail="kpi_detail" :waypoints="waypoints" />
        </div>
        <div v-else-if="form.current_view === 'chart'">
          <GraphicalPresentation :waypoints="waypoints" />
        </div>
      </div>
      <div v-else class="px-3 pb-3">
        <div class="border p-3 rounded bg-light">
          No data available. <a href="javascript:void(0)" @click="updateCurrentView('table')">+ Add data.</a>
        </div>
      </div>
    </div>

    <Edit ref="edit" :kpi="kpi" />
    <Activity ref="activity" :kpi="kpi" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watch, type PropType } from 'vue'
import { parseISO } from 'date-fns'

// common components
import VKpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'

// store
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'
import { kpiDetailStore } from '@/stores/kpi/kpi_detail'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { KpiDetail } from '@/types/Kpi/KpiDetail'

// enum
import OkrxType from '@/enum/modules/okrx/OkrxType'

// relative components
import GraphicalPresentation from './components/GraphicalPresentation.vue'
import WaypointsTable from './components/WaypointsTable/index.vue'
import Options from './components/Options.vue'
import Edit from './components/Edit.vue'
import Activity from './components/Activity.vue'

const props = defineProps({
  kpi: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const edit = ref<InstanceType<typeof Edit>>()
const activity = ref<InstanceType<typeof Activity>>()
const currentViewAbortController = ref<AbortController | null>(null)
const form: any = ref(
  new Form({
    current_view: null
  })
)

const kpi_detail = computed(() => kpiDetailStore().entries.find((detail: KpiDetail) => detail.okrx_id === props.kpi.okrx_id))
const waypoints = computed(() => {
  const okrx_entries = okrxEntryStore().entries.filter((entries: OkrxEntry) => entries.okrx_id === props.kpi.okrx_id)
  const okrx_waypoints = okrxWaypointStore().entries.filter((waypoints: OkrxWaypoint) => waypoints.okrx_id === props.kpi.okrx_id)

  return combine(okrx_entries, okrx_waypoints)
})

// functions
function handleEdit() {
  edit.value?.show()
}

function updateCurrentView(view: string) {
  form.value.current_view = view

  if (kpi_detail.value) {
    if (currentViewAbortController.value) {
      currentViewAbortController.value.abort()
    }

    currentViewAbortController.value = new AbortController()
    kpiDetailStore().patch(kpi_detail.value.kpi_detail_id, form.value, currentViewAbortController.value, true)
  }
}

function combine(okrxEntries: OkrxEntry[], okrxWaypoints: OkrxWaypoint[]) {
  const map = new Map<string, { target_date: string, value: number | string, target_value: number | string, waypoint_id: number | null, entry_id: number | null }>()

  for (const { okrx_entry_id, date, value } of okrxEntries) {
    map.set(date, { target_date: date, value: value ?? "", target_value: "", waypoint_id: null, entry_id: okrx_entry_id })
  }

  for (const { okrx_waypoint_id, date, date_to, value } of okrxWaypoints) {
    let waypoint_date = props.kpi.type === OkrxType.Okr ? date : date_to

    if (waypoint_date && map.has(waypoint_date)) {
      map.get(waypoint_date)!.target_value = value
      map.get(waypoint_date)!.waypoint_id = okrx_waypoint_id
    } else {
      map.set(waypoint_date ?? date, { target_date: waypoint_date ?? date, value: "", target_value: value ?? "", waypoint_id: okrx_waypoint_id, entry_id: null })
    }
  }

  return Array.from(map.values()).sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime());
}

function handleViewActivity() {
  activity.value?.show()
}

onMounted(() => {
  form.value.current_view = kpi_detail.value?.current_view
})

watch(
  () => kpi_detail.value?.current_view,
  () => {
    form.value.current_view = kpi_detail.value?.current_view
  }
)

</script>