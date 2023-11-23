<template>
  <div class="relative">
    <div ref="waypoints-table" class="waypoints-table rounded border">
      <thead>
        <tr class="rounded-t">
          <td class="border-b border-r">Date (X axis)</td>
          <td class="border-b border-r">Values Acquired (Y axis)</td>
          <td class="border-b">Target Value</td>
        </tr>
      </thead>
      <tbody>

      </tbody>
    </div>
    <button @click="addWaypoint({ index: waypoints.length })" class="text-white bg-primary px-3 py-1.5 text-base rounded">
      + Add Row
    </button>
  </div>
</template>

<script setup lang="ts">

// npm dependencies
import { computed, ref } from 'vue';
import { format } from 'date-fns'
import { parseISO } from 'date-fns/fp'


// props
const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

// states
const tempId = ref(null)
const waypoints = ref([])
const isAdding = ref(false)
const tableWidth = ref(null)


const startDate = computed(() => {
  return format(parseISO(props.form.start_date), 'yyyy-MM-dd')
})

const endDate = computed(() => {
  return format(parseISO(props.form.end_date), 'yyyy-MM-dd')
})

const sortedWaypoints = computed(() => {
  return [...waypoints].sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime())
})

const initialWaypoints = computed(() => {
  return [
    {
      target_date: startDate,
      value: null,
      target_value: null,
      temp_id: new Date().getTime() + 'first'
    },
    {
      target_date: endDate,
      value: null,
      target_value: null,
      temp_id: new Date().getTime() + 'last'
    },
  ]
})

const validWaypoints = computed(() => {
  return sortedWaypoints.value.filter(i => i.target_date)
})

const wayPointStartDate = computed(() => {
  if (validWaypoints.value.length > 0) {
    return validWaypoints[0].target_date
  }
})

const wayPointEndDate = computed(() => {
  if (validWaypoints.value.length > 0) {
    return validWaypoints[validWaypoints.value.length - 1].target_date
  }
})


// functions

function addWaypoint(waypoint) {

  tempId.value = new Date().getTime()
  waypoint.temp_id = tempId

  waypoints.value.splice(waypoint.index, 0, waypoint)

}


</script>

<style lang="scss" scoped>
.waypoints-table {
  display: table;
  width: 100%;
  text-align: center;

  thead {
    tr {
      background: var(--light);
    }
  }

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