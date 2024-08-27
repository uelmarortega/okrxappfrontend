<template>
  <div class="kpi-item bg-white rounded hover:boder-gray-500">
    <div class="flex p-3 items-center">
      <div class="pr-3 pt-2">
        <VKpi :is-active="true" class="!relative mt-2" width="20" />
      </div>
      <div>{{ kpi.name }}</div>

      <div class="ml-auto">
        <div class="ml-auto">
          <button v-tippy="'Table View'" class="p-0 px-1" @click="updateCurrentView('table')"
            :class="{ 'text-primary': form.current_view == 'table' }">
            <Fa :icon="['fal', 'table']"></Fa>
          </button>
          <button v-tippy="'Graph View'" class="p-0 px-1" @click="updateCurrentView('graph')"
            :class="{ 'text-primary': form.current_view == 'graph' }">
            <Fa :icon="['fal', 'chart-line']"></Fa>
          </button>
        </div>
      </div>
      <Options :kpi="kpi" @edit="handleEdit" />
    </div>

    <div>
      <div class="px-3 pb-3" v-if="form.current_view == 'table'">
        <WaypointsTable :kpi="kpi" :waypoints="waypoints" />
      </div>
      <GraphicalPresentation v-else-if="waypoints.length > 0" :waypoints="waypoints" />
      <div v-else class="px-3 pb-3">
        <div class="border p-3 rounded bg-light">
          No data available. <a href="javascript:void(0)" @click="updateCurrentView('table')">+ Add data.</a>
        </div>
      </div>
    </div>

    <Edit ref="edit" :kpi="kpi" />
  </div>
</template>

<script setup lang="ts">

//npm dependencies
import { ref, computed, onMounted, watch, type PropType } from 'vue'
import { parseISO } from 'date-fns'

//common components
import VKpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'

// store
import { kpiStore } from '@/stores/kpi/kpi'
import { kpiWaypointStore } from '@/stores/kpi/kpi_waypoint'

// types
import type { Kpi } from '@/types/Kpi/Kpi'

// relative components
import GraphicalPresentation from './components/GraphicalPresentation.vue'
import WaypointsTable from './components/WaypointsTable/index.vue'
import Options from './components/Options.vue'
import Edit from './components/Edit.vue'

const props = defineProps({
  kpi: {
    type: Object as PropType<Kpi>,
    required: true
  }
})

// state
const edit = ref<InstanceType<typeof Edit>>()
const form: any = ref(
  new Form({
    current_view: null
  })
)

const waypoints = computed(() => kpiWaypointStore()
  .entries.filter(i => i.kpi_id == props.kpi.kpi_id)
  .sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime())
)

// functions
function handleEdit() {
  edit.value?.show()
}
function updateCurrentView(view: any) {
  form.value.current_view = view

  kpiStore().patch(props.kpi.kpi_id, form.value)
}

onMounted(() => {
  form.value.current_view = props.kpi.current_view
})

watch(() => props.kpi.current_view, () => {
  form.value.current_view = props.kpi.current_view
})

</script>