<template>
  <tr class="waypoint-create-form">
    <td style="width: 25%" class="border-b border-r dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 relative">B</td>
    <td style="width: 25%" class="border-b border-r dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 text-right">
      <input
        v-model="localTargetValue"
        @change="validateTargetValue"
        type="number"
        class="text-right dark:bg-black-900 dark:text-white"
      />
    </td>
    <td style="width: 25%" class="border-b border-r dark:text-white dark:border-b-gray-700 dark:border-r-gray-700 text-right" :class="!isStretchTargetValid ? '!border !border-danger' : ''" v-if="okrx.enable_stretch_target">
      <input
        v-model="localStretchTargetTo"
        @change="validateStretchTargetTo"
        type="number"
        class="text-right dark:bg-black-900 dark:text-white"
        v-tippy="{ trigger: 'focusin', content: isStretchTargetValid ? '' : `The stretch target field must be greater than ${okrx.target_value}.` }"
      />
    </td>
    <td style="width: 25%" class="border-b dark:text-white dark:border-b-gray-700 text-right !px-3">{{ endDate }}</td>
  </tr>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import useFloat from '@/composables/utils/useFloat'
import { okrxStore } from '@/stores/okrx/okrx'
import { format, parseISO } from 'date-fns'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const localTargetValue = ref(0)
const localStretchTargetTo = ref(0)
const form = ref<Form>(
  new Form({
    target_value: null,
    stretch_target_to: null
  })
)
const isStretchTargetValid = ref(true)

// computed
const endDate = computed(() => format(parseISO(props.okrx.end_date), 'dd/MM/yyyy'))

// methods
function validateTargetValue() {
  if (Number.isNaN(useFloat().customParseFloat(localTargetValue.value))) {
    localTargetValue.value = props.okrx.target_value
  } else {
    localTargetValue.value = useFloat().customParseFloat(localTargetValue.value)
    form.value.target_value = localTargetValue.value
    okrxStore().patch(props.okrx.okrx_id, form.value, null, true)
  }
}
function validateStretchTargetTo() {
  isStretchTargetValid.value = true
  
  if (Number.isNaN(useFloat().customParseFloat(localStretchTargetTo.value))) {
    localStretchTargetTo.value = form.value.stretch_target_to
  } else {
    localStretchTargetTo.value = useFloat().customParseFloat(localStretchTargetTo.value)
    form.value.stretch_target_to = localStretchTargetTo.value

    if (props.okrx.target_value < form.value.stretch_target_to) {
      okrxStore().patch(props.okrx.okrx_id, form.value, null, true)
    } else {
      isStretchTargetValid.value = false
    }
  }
}

watch(
  () => props.okrx,
  () => {
    form.value.fill(props.okrx)
    localTargetValue.value = props.okrx.target_value
    localStretchTargetTo.value = props.okrx.stretch_target_to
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
      background: var(--primary);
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
