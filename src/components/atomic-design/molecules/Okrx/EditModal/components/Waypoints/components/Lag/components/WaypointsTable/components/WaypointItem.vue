<template>
  <tr class="waypoint-create-form">
    <td class="border-r border-b dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 relative">
      <div class="delete-btn">
        <button @click="remove" class="btn btn-sm p-0 text-danger">
          <Fa :icon="['fal', 'trash-alt']" />
        </button>
      </div>
      <input @change="validateName" v-model="localName" type="text" class="text-center dark:bg-black-900 dark:text-white" />
      <div
        v-if="canAddBelow"
        :style="`width: ${tableWidth}px`"
        class="add-btn"
        @click="addWaypointBelow"
      >
        <div class="line"></div>
        <button class="btn bg-primary text-white rounded-full h-[20px] w-[20px]">+</button>
      </div>
    </td>
    <td class="border-r border-b dark:text-white dark:border-b-gray-700 dark:border-r-gray-700">
      <input v-model="localValue" @change="validateValue" type="number" class="text-right dark:bg-black-900 dark:text-white" />
    </td>
    <td class="border-r border-b dark:text-white dark:border-b-gray-700 dark:border-r-gray-700" v-if="okrx.enable_stretch_target">
      <input
        v-model="localStretchTarget"
        @change="validateStretchTarget"
        type="number"
        class="text-right dark:bg-black-900 dark:text-white"
      />
    </td>
    <td class="border-b dark:text-white dark:border-b-gray-700">
      <div class="relative">
        <input
          v-model="localDate"
          @change="blurDate"
          type="date"
          :min="minDate"
          :max="maxDate"
          class="text-right dark:bg-black-900 dark:text-white color"
          :style="{ 'color-scheme': isDark ? 'dark' : 'light' }"
        />
      </div>
    </td>
  </tr>
</template>
<script setup lang="ts">
// npm dependencies
import { addDays, differenceInDays, format, parseISO } from 'date-fns'
import { ref, type PropType, watch, computed } from 'vue'

// composables
import useFloat from '@/composables/utils/useFloat'
import { useThemeStore } from '@/stores/theme/theme'

// stores
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

const props = defineProps({
  okrxWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  tableWidth: {
    type: Number,
    required: true
  }
})

const emits = defineEmits(['create', 'updated', 'deleted'])

// state
const localName = ref('')
const localValue = ref(0)
const localStretchTarget = ref(0)
const localDate = ref()
const isDark = computed(() => useThemeStore().theme === "dark")
const form = ref<Form>(
  new Form({
    name: null,
    value: 0,
    stretch_target: null,
    date: null
  })
)

// computed
const minDate = computed(() => {
  return format(addDays(parseISO(props.okrx.start_date), 1), 'yyyy-MM-dd')
})
const maxDate = computed(() => {
  return props.okrx.end_date
})
const canAddBelow = computed(() => {
  var date_a, date_b

  if (props.okrxWaypoints.length > 1 && props.index != props.okrxWaypoints.length - 1) {
    var _waypoint = props.okrxWaypoints[props.index + 1]
    date_a = parseISO(form.value.date)
    date_b = parseISO(_waypoint.date)
  } else {
    date_a = parseISO(form.value.date)
    date_b = parseISO(props.okrx.end_date)
  }

  var date_diff = differenceInDays(date_b, date_a)
  return date_diff > 1
})

// methods
function validateName() {
  var str = localName.value.replace(' ', '')
  if (str) {
    form.value.name = localName.value
    okrxWaypointStore().patch(props.okrxWaypoint.okrx_waypoint_id || 0, form.value)
    .then((data) => {
      emits('updated', data)
    })
  } else {
    localName.value = props.okrxWaypoint.name
  }
}
function validateValue() {
  if (Number.isNaN(useFloat().customParseFloat(localValue.value))) {
    localValue.value = props.okrxWaypoint.value
  } else {
    form.value.value = useFloat().customParseFloat(localValue.value)
    okrxWaypointStore().patch(props.okrxWaypoint.okrx_waypoint_id || 0, form.value)
    .then((data) => {
      emits('updated', data)
    })
  }
}
function validateStretchTarget() {
  if (Number.isNaN(useFloat().customParseFloat(localStretchTarget.value))) {
    localStretchTarget.value = props.okrxWaypoint.stretch_target
  } else {
    form.value.stretch_target = useFloat().customParseFloat(localStretchTarget.value)
    okrxWaypointStore().patch(props.okrxWaypoint.okrx_waypoint_id || 0, form.value)
    .then((data) => {
      emits('updated', data)
    })
  }
}
function blurDate() {
  form.value.date = localDate.value
  okrxWaypointStore().patch(props.okrxWaypoint.okrx_waypoint_id || 0, form.value)
  .then((data) => {
      emits('updated', data)
    })
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'You are about to remove a waypoint.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return okrxWaypointStore().delete(props.okrxWaypoint.okrx_waypoint_id || 0)
      .then(() => {
        emits('deleted', props.okrxWaypoint)
      })
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'OKRx Waypoint Removed.', 'success')
    }
  })
}

function addWaypointBelow() {
  var date_a, date_b, value_a, value_b

  if (props.okrxWaypoints.length > 1 && props.index != props.okrxWaypoints.length - 1) {
    var _waypoint = props.okrxWaypoints[props.index + 1]
    value_a = form.value.value
    value_b = _waypoint.value
    date_a = parseISO(form.value.date)
    date_b = parseISO(_waypoint.date)
  } else {
    value_a = form.value.value
    value_b = props.okrx.target_value
    date_a = parseISO(form.value.date)
    date_b = parseISO(props.okrx.end_date)
  }

  var date_diff = differenceInDays(date_b, date_a)
  var value_diff = useFloat().customParseFloat(value_a) - useFloat().customParseFloat(value_b)

  var waypoint = {
    index: props.index + 1,
    date: null as any,
    value: null as any,
    stretch_target: null as any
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

  emits('create', waypoint)
}

watch(
  () => props.okrxWaypoint,
  () => {
    form.value.fill(props.okrxWaypoint)
    localName.value = props.okrxWaypoint.name
    localValue.value = props.okrxWaypoint.value
    localStretchTarget.value = props.okrxWaypoint.stretch_target
    localDate.value = props.okrxWaypoint.date
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.waypoint-create-form {
  td {
    padding: 0px !important;
  }

  input {
    outline: none;
    border: none;
    padding: 5px 10px;
    width: calc(100% - 3px);

    &:focus {
      border-color: #8bdffc;
      box-shadow: 0 0 0 0.2rem rgba(15, 188, 249, 0.25);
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
      background: #4D11F6;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
    }

    &:hover {
      opacity: 1;
    }
  }

  .delete-btn {
    position: absolute;
    opacity: 0;
    left: 5px;
    top: 5px;
  }

  &:hover {
    .delete-btn {
      opacity: 1;
    }
  }
}
</style>
