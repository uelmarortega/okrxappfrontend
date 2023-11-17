<template>
  <div class="relative">
    <div ref="waypoints-table" class="waypoints-table rounded border">
      <thead>
        <tr class="rounded-t bg-gray-100">
          <td class="border-b border-r">Waypoint</td>
          <td class="border-b border-r">Start</td>
          <td class="border-b border-r">End</td>
          <td
            class="border-b w-[60px]"
            v-b-tooltip.hover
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
        />
      </tbody>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { parseISO } from 'date-fns'

// composables
import useWeek from '@/composables/utils/useWeek'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// stores
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

// relative components
import WaypointItem from './components/WaypointItem/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// computed
const okrxWaypoints = computed<OkrxWaypoint[]>(() =>
  okrxWaypointStore()
    .entries.filter((i: OkrxWaypoint) => i.okrx_id == props.okrx.okrx_id)
    .sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
)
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
        border-b: none !important;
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
