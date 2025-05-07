<template>
  <tr class="waypoint-create-form">
    <td style="width: 25%" class="border-b border-r dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 relative">
      <div
        v-if="canAddBelow"
        :style="`width: ${tableWidth}px`"
        class="add-btn"
        @click="$emit('create')"
      >
        <div class="line"></div>
        <button class="btn bg-primary text-white rounded-full h-[20px] w-[20px]">+</button>
      </div>
      A
    </td>
    <td style="width: 25%" class="border-b border-r dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 text-right">
      <input
        v-model="localStartValue"
        @change="validateTargetValue"
        type="number"
        class="text-right dark:bg-black-900 dark:text-white"
      />
    </td>
    <td style="width: 25%" class="border-b border-r dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 text-right" :class="!isStretchTargetValid ? '!border !border-danger' : ''" v-if="okrx.enable_stretch_target">
      <input
        v-model="localStretchTargetFrom"
        @change="validateStretchTargetFrom"
        type="number"
        class="text-right dark:bg-black-900 dark:text-white"
        v-tippy="{ trigger: 'focusin', content: isStretchTargetValid ? '' : `The stretch target field must be greater than ${okrx.start_value}.` }"
      />
    </td>
    <td style="width: 25%" class="border-b dark:text-white dark:border-b-gray-700 text-right !px-3">{{ startDate }}</td>
  </tr>
</template>
<script setup lang="ts">
import useFloat from '@/composables/utils/useFloat'
import { okrxStore } from '@/stores/okrx/okrx'
import type { Okrx } from '@/types/Okrx/Okrx'
import { format, parseISO } from 'date-fns'
import { ref, type PropType, watch, computed } from 'vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  tableWidth: {
    type: Number,
    required: true
  },
  canAddBelow: {
    type: Boolean
  }
})

// state
const localStartValue = ref()
const localStretchTargetFrom = ref()
const form = ref<Form>(
  new Form({
    start_value: null,
    stretch_target_from: null
  })
)
const isStretchTargetValid = ref(true)

// computed
const startDate = computed(() => format(parseISO(props.okrx.start_date), 'dd/MM/yyyy'))

// methods
function validateTargetValue() {
  if (Number.isNaN(useFloat().customParseFloat(localStartValue.value))) {
    localStartValue.value = form.value.start_value
  } else {
    localStartValue.value = useFloat().customParseFloat(localStartValue.value)
    form.value.start_value = localStartValue.value
    okrxStore().patch(props.okrx.okrx_id, form.value, null, true)
    // .then((data) => {
    //   // toastr.success('Successfully updated waypoint.', 'Success!')
    // })
  }
}
function validateStretchTargetFrom() {
  isStretchTargetValid.value = true

  if (Number.isNaN(useFloat().customParseFloat(localStretchTargetFrom.value))) {
    localStretchTargetFrom.value = form.value.stretch_target_from
  } else {
    localStretchTargetFrom.value = useFloat().customParseFloat(localStretchTargetFrom.value)
    form.value.stretch_target_from = localStretchTargetFrom.value

    if (props.okrx.start_value < form.value.stretch_target_from) {
      okrxStore().patch(props.okrx.okrx_id, form.value, null, true)
    } else {
      isStretchTargetValid.value = false
    }
    // .then((data) => {
    //   // toastr.success('Successfully updated waypoint.', 'Success!')
    // })
  }
}

watch(
  () => props.okrx,
  () => {
    form.value.fill(props.okrx)
    localStartValue.value = props.okrx.start_value
    localStretchTargetFrom.value = props.okrx.stretch_target_from
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.waypoint-create-form {
  td {
    padding: 0px;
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
