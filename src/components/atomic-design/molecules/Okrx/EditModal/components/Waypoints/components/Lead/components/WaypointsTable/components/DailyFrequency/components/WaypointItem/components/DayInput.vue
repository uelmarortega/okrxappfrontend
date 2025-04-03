<template>
  <td class="border-r border-b dark:border-r-gray-700 dark:border-b-gray-700 relative">
    <input class="dark:bg-black-900 dark:text-white" v-model="input" @change="submit" :disabled="isDisabled" type="number" />
  </td>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, watch } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { DailyTarget } from '@/types/Okrx/DailyTarget'
import { parseISO } from 'date-fns'
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

const props = defineProps({
  waypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  target: {
    type: Object as PropType<DailyTarget>,
    required: true
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const input = ref()
const form = ref<Form>(
  new Form({
    daily_targets: null
  })
)
const abortController = ref<AbortController>()
const emits = defineEmits(['updated'])

// computed
const isDisabled = computed(() => {
  const start_date = parseISO(props.okrx.start_date)
  const end_date = parseISO(props.okrx.end_date)
  const target_date = parseISO(props.target.date)

  if (start_date.getTime() > target_date.getTime()) {
    return true
  } else if (end_date.getTime() < target_date.getTime()) {
    return true
  }

  return false
})

// methods
function submit() {
  form.value.daily_targets = (props.waypoint.daily_targets || []).map((target: DailyTarget) => {
    if (target.day === props.target.day) {
      target.value = input.value
    }
    return target
  })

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
    input.value = props.target.value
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
  width: calc(100% - 2px);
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
