<template>
  <tr>
    <td class="border-r border-b relative dark:border-r-gray-700 dark:border-b-gray-700 dark:text-white">
      {{ waypoint.name }}
    </td>
    <td class="border-r border-b dark:border-r-gray-700 dark:border-b-gray-700 dark:text-white">
      {{ useDateFormatter().formatDate(waypoint.date) }}
    </td>
    <td class="border-r border-b dark:border-r-gray-700 dark:border-b-gray-700 dark:text-white" v-if="waypoint.date_to">
      {{ useDateFormatter().formatDate(waypoint.date_to) }}
    </td>
    <DayInput
      :target="target"
      v-for="target in waypoint.daily_targets || []"
      :key="target.day"
      :okrx="okrx"
      :waypoint="waypoint"
      @updated="$evt => $emit('updated', $evt)"
    />
  </tr>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// relative components
import DayInput from './components/DayInput.vue'

defineProps({
  waypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
</script>
