<template>
  <div class="relative">
    <div ref="waypointsTable" class="waypoints-table rounded border bg-white dark:bg-black-900 dark:border-gray-600">
      <thead>
        <tr class="rounded-t bg-gray-100 dark:bg-black-700 dark:text-black-400">
          <td class="border-b border-r dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-700">Waypoint</td>
          <td class="border-b border-r dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-700">Value (Y axis)</td>
          <td class="border-b border-r dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-700" v-if="okrx.enable_stretch_target">
            Stretch Target Value (Y axis)
          </td>
          <td class="border-b dark:border-b-gray-700">Date (X axis)</td>
        </tr>
      </thead>
      <tbody>
        <StartWaypoint
          @create="addBelowStartDate"
          :okrx="okrx"
          :tableWidth="tableWidth"
          :canAddBelow="canAddBelow"
        />
        <WaypointItem
          @create="addWaypoint"
          :okrxWaypoints="okrxWaypoints"
          :tableWidth="tableWidth"
          v-for="(waypoint, index) in okrxWaypoints"
          :key="waypoint.okrx_waypoint_id"
          :index="index"
          :okrxWaypoint="waypoint"
          :okrx="okrx"
          @updated="$evt => $emit('updated', $evt)"
          @deleted="$evt => $emit('deleted', $evt)"
        />
        <TargetWaypoint :okrx="okrx" />
      </tbody>
    </div>
    <!-- <button v-if="!adding && waypoints.length == 0" @click="addBelowStartDate" type="button"
      class="btn btn-link text-sm font-weight-bold text-decoration-none">+ Add Way Point</button> -->
    <div class="_overlay" v-if="isBusy"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, onMounted } from 'vue'
import { addDays, differenceInDays, format, parseISO } from 'date-fns'

// composables
import useFloat from '@/composables/utils/useFloat'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// stores
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

// relative components
import StartWaypoint from './components/StartWaypoint.vue'
import WaypointItem from './components/WaypointItem.vue'
import TargetWaypoint from './components/TargetWaypoint.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
})

const emits = defineEmits(['created', 'updated', 'deleted'])

// state
const isBusy = ref(false)
const waypointsTable = ref()
const tableWidth = ref(0)

// computed
const canAddBelow = computed(() => {
  let date_a
  let date_b
  if (props.okrxWaypoints.length > 0) {
    var _waypoint = props.okrxWaypoints[0]
    date_a = parseISO(props.okrx.start_date)
    date_b = parseISO(_waypoint.date)
  } else {
    date_a = parseISO(props.okrx.start_date)
    date_b = parseISO(props.okrx.end_date)
  }

  var date_diff = differenceInDays(date_b, date_a)

  return date_diff > 1
})

// methods
function addWaypoint(waypoint: any) {
  var form = new Form({
    name: 'Way Point',
    value: waypoint.value,
    stretch_target: waypoint.stretch_target,
    date: waypoint.date,
    okrx_id: props.okrx.okrx_id
  })

  isBusy.value = true
  okrxWaypointStore()
    .post(form)
    .then((data) => {
      emits('created', data)
    })
    .finally(() => {
      isBusy.value = false
    })
}
function addBelowStartDate() {
  let date_a
  let date_b
  let value_a
  let value_b
  if (props.okrxWaypoints.length > 0) {
    var _waypoint = props.okrxWaypoints[0]
    value_a = props.okrx.start_value
    value_b = _waypoint.value
    date_a = parseISO(props.okrx.start_date)
    date_b = parseISO(_waypoint.date)
  } else {
    date_a = parseISO(props.okrx.start_date)
    date_b = parseISO(props.okrx.end_date)
    value_a = props.okrx.start_value
    value_b = props.okrx.target_value
  }

  var date_diff = differenceInDays(date_b, date_a)
  var value_diff = useFloat().customParseFloat(value_a) - useFloat().customParseFloat(value_b)

  var waypoint: any = {
    index: 0,
    date: null,
    value: null
  }
  if (date_diff <= 1) {
    return false
  }

  waypoint.date = format(addDays(date_a, Math.round(date_diff / 2)), 'yyyy-MM-dd')
  waypoint.value = useFloat().customParseFloat(value_b) + Math.round(value_diff / 2)

  if (props.okrx.enable_stretch_target) {
    waypoint.stretch_target =
      props.okrx.stretch_target_from - props.okrx.start_value + waypoint.value
  }

  addWaypoint(waypoint)
}

onMounted(() => {
  tableWidth.value = waypointsTable.value.offsetWidth
})
</script>
<style lang="scss" scoped>
.waypoints-table {
  display: table;
  width: 100%;
  text-align: center;

  td {
    padding: 5px 10px;
  }

  tbody {
    tr:last-child {
      td {
        border-bottom: none !important;
      }
    }
  }

  .add-btn {
    cursor: pointer;
    position: absolute;
    top: 100%;
    transform: translateY(-50%);
    width: 100%;
    height: 10px;
    opacity: 0;
    left: 0px;
    z-index: 1;

    .btn {
      top: 50%;
      transform: translateX(-50%) translateY(-50%);
      position: absolute;
      left: 0px;
      width: 20px;
      height: 20px;
    }

    .line {
      height: 2px;
      width: 100%;
      background: var(--primary);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
    }

    &:hover {
      opacity: 1;
    }
  }
}

._overlay {
  position: absolute;
  z-index: 10000;
  width: 100%;
  height: 100%;
  left: 0px;
  top: 0px;
  cursor: progress;
}
</style>
