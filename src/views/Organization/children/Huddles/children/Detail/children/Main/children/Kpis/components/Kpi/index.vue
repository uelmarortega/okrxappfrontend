<template>
  <div class="kpi-item bg-white rounded hover:boder-gray-500">
    <div class="flex p-3 items-center">
      <div class="pr-3 pt-2">
        <Kpi :is-active="true" class="!relative mt-2" width="20" />
      </div>
      <div>{{ kpi.name }}</div>

      <div class="ml-auto">
        <div class="ml-auto">
          <button class="p-0 px-1" @click="updateCurrentView('table')"
            :class="{ 'text-primary': form.current_view == 'table' }">
            <Fa :icon="['fal', 'table']"></Fa>
          </button>
          <button class="p-0 px-1" @click="updateCurrentView('graph')"
            :class="{ 'text-primary': form.current_view == 'graph' }">
            <Fa :icon="['fal', 'chart-line']"></Fa>
          </button>
        </div>
      </div>
    </div>

    <div>
      <div class="px-3 pb-3" v-if="form.current_view == 'table'">
        <WaypointsTable :kpi="kpi" />
      </div>
      <GraphicalPresentation v-else-if="waypoints.length > 0" :waypoints="waypoints" />
      <div v-else class="px-3 pb-3">
        <div class="border p-3 rounded bg-light">
          No data available. <a href="javascript:void(0)" @click="updateCurrentView('table')">+ Add data.</a>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">

//npm dependencies
import { ref, computed, type PropType } from 'vue'
import { parseISO } from 'date-fns'

//common components
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'

// relative components
import GraphicalPresentation from './components/GraphicalPresentation.vue'
import WaypointsTable from './components/WaypointsTable/index.vue'

// lib
import Form from '@/lib/Form'

// store
import { kpiStore } from '@/stores/kpi/kpi'
import { kpiWaypointStore } from '@/stores/kpi/kpi_waypoint'

const props = defineProps({
  kpi: {
    type: Object,
    required: true
  }
})

const form: any = ref(
  new Form({
    current_view: null
  })
)

const waypoints = computed(() => kpiWaypointStore().entries.sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime()))
// const waypoints = computed(() => kpiWaypointStore().entries.filter(i => i.kpi_id === props.kpi.kpi_id)).sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime())

function updateCurrentView(view) {
  form.value.current_view = view

  kpiStore().patch(props.kpi.kpi_id, form.value)
}

</script>