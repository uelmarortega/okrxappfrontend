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
    <td class="border-r border-b relative dark:border-r-gray-700 dark:border-b-gray-700 dark:text-white">
      <input class="dark:bg-black-900 dark:text-white" v-model="form.value" @change="submit" type="number" />
    </td>
  </tr>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch } from 'vue'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

const props = defineProps({
  waypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const emits = defineEmits(['updated'])

// state
const form = ref<Form>(
  new Form({
    value: 0
  })
)
const abortController = ref<AbortController>()

// methods
function submit() {
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  okrxWaypointStore().patch(props.waypoint.okrx_waypoint_id || 0, form.value, abortController.value)
  .then((data) => {
    emits('updated', data)
  })
}

watch(
  () => props.waypoint,
  () => {
    form.value.value = props.waypoint.value
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
input {
  position: absolute;
  text-align: center;
  outline: none;
  border: none;
  padding: 5px 10px;
  width: calc(100% - 3px);
  height: calc(100% - 3px);
  top: 0px;
  left: 0px;
  color: #6e707e;

  &:focus {
    border-color: #8bdffc;
    box-shadow: 0 0 0 0.2rem rgba(15, 188, 249, 0.25);
    color: black;
  }
}
</style>
