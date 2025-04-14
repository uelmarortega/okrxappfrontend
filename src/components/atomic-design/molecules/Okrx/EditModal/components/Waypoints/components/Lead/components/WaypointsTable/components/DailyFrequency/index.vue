<template>
  <div class="relative">
    <div ref="waypoints-table" class="waypoints-table rounded border dark:border-gray-600 dark:bg-black-900">
      <thead>
        <tr class="rounded-t bg-gray-100 dark:bg-black-700 dark:text-black-400">
          <td class="border-b border-r dark:border-r-gray-700 dark:border-b-gray-700">Waypoint</td>
          <td class="border-b border-r dark:border-r-gray-700 dark:border-b-gray-700">Start</td>
          <td class="border-b border-r dark:border-r-gray-700 dark:border-b-gray-700">End</td>
          <td
            class="border-b w-[60px] dark:border-b-gray-700"
            :title="day.full_label"
            v-for="day in useWeek().weekDays"
            :key="day.value"
          >
            {{ day.label }}
          </td>
        </tr>
      </thead>
      <tbody>
        <WaypointItem
          :okrx="okrx"
          :waypoint="waypoint"
          v-for="(waypoint, index) in okrxWaypoints"
          :key="waypoint.okrx_waypoint_id"
          :index="index"
          @updated="handleUpdated"
        />
      </tbody>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// composables
import useWeek from '@/composables/utils/useWeek'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// relative components
import WaypointItem from './components/WaypointItem/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
})

const emits = defineEmits(['updated'])

// functions
function handleUpdated(data: OkrxWaypoint) {
  emits('updated', data)
}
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
</style>
