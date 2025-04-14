<template>
  <div class="mb-2 pl-0 pr-3">
    <div class="p-2 border dark:border-gray-600 rounded">
      <Radio v-if="isSelectable" v-model="form.recipient_id" :value="String(okrx.okrx_id)">
        <div class="bg-white dark:bg-black-800 border rounded px-1 py-0.5 border-gray-300 dark:border-gray-600 w-[92%]">
          <div class="p-1 flex">
            <div>
              <VKpi v-if="okrxStore().isKpi(okrx)" :is-active="true" :absolute-center="false" width="12" />
              <ObjectiveIcon v-else v-tippy="'Objective'" />
            </div>
            <div class="ml-2 text-sm whitespace-nowrap overflow-hidden text-ellipsis table-cell dark:text-black-400">{{ okrx.objective_statement }}</div>
          </div>
        </div>
      </Radio>
      <div class="flex items-center space-x-2" v-else>
        <div v-if="okrx.recipient_id">
          <Fa :icon="['fal', 'link']" v-tippy="okrxStore().isKpi(okrx) ? 'Contributing to another KPI.' : 'Contributing to another scoreboard.'" />
        </div>
        <div class="p-1 flex items-center">
          <div>
            <VKpi v-if="okrxStore().isKpi(okrx)" :is-active="true" :absolute-center="false" width="12" />
            <ObjectiveIcon v-else v-tippy="'Objective'" />
          </div>
          <div class="ml-2 text-sm dark:text-black-400">{{ okrx.objective_statement }}</div>
        </div>
      </div>
    </div>
    <div class="pl-[15px] relative x-factors-before" v-if="xFactors.length > 0">
      <XFactor v-for="(x_factor, index) in xFactors" :key="x_factor.okrx_id" :form="form"
        :class="index === xFactors.length - 1 ? 'last-child' : ''" :isRecipient="isRecipient" :okrx="x_factor"
        :recipient-scoreboard="okrx" @selected-xfactor="selectedOkrxFinal" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'
import { Radio } from 'flowbite-vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'

//related components
import XFactor from './components/ObjectiveKeyResult/XFactor.vue'
import VKpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'

//store
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard'


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  hideXfactors: {
    type: Boolean
  },
  stateFilter: {
    type: Function,
  },
  isIncludeRetired: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean
  },
  form: {
    type: Object,
    required: true
  },
  isRecipient: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['selected'])

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)


// computed
const okrxId = computed(() => props.okrx.okrx_id)
const xFactors = computed(() => {
  return okrxStore()
    .entries.filter(
      (entry: any) => {
        let match = entry.type == 'xfactor' && entry.parent_id == okrxId.value

        if (props.stateFilter) {
          match = match && props.stateFilter(entry)
        }

        if (!props.isIncludeRetired) {
          match = match && entry.status !== Status.Retired
        }
        return match
      }
    ).sort((a: any, b: any) => a.order - b.order)
})

const selectedScoreboard = computed(() => {
  return contributingScoreboardStore().selected_scoreboard
})

const isSelectable = computed(() => {
  var is_selectable = props.okrx.okrx_id != selectedScoreboard.value.okrx_id
  if (!props.isRecipient) {
    is_selectable = is_selectable && !props.okrx.recipient_id && !isAlreadyConnectedToChain(props.okrx.okrx_id, selectedScoreboard.value.recipient_id)
  }
  if (selectedScoreboard.value.scoreboard_type === 'lead') {
    is_selectable = is_selectable && props.okrx.scoreboard_type !== 'lag'
  }
  return is_selectable
})

// check if this okrx is already a recipient to the other scoreboards in this
// chain. this is to prevent infinite looping of scoreboards
function isAlreadyConnectedToChain(okrx_id: number, recipient_id: number | null) {
  if (recipient_id === null) {
    return false;
  }

  if (okrx_id === recipient_id) {
    return true
  }

  let current_recipient_id : number | null = recipient_id
  let isConnected = false
  while (current_recipient_id !== null) {
    let recipient = okrxStore().entries.find((okrx: Okrx) => okrx.okrx_id === current_recipient_id)

    if (recipient) {
      if (recipient.recipient_id === okrx_id) {
        isConnected = true
        current_recipient_id = null
      } else {
        current_recipient_id = recipient.recipient_id
      }
    } else {
      current_recipient_id = null
    }
  }
  
  return isConnected
}

watch(
  () => props.okrx.key_result_statement,
  () => {
    if (props.okrx.key_result_statement) {
      isKeyResultVisible.value = true
    }
  }, { immediate: true }
)

watch(
  () => xFactors.value,
  () => {
    if (xFactors.value.length > 0) {
      isXFactorsVisible.value = true
    }
  }, { immediate: true }
)

function selectedOkrxFinal(value: any) {
  emits('selected', value)
}

watch(
  () => props.form.recipient_id,
  () => {
    if (!props.isRecipient) {
      var scoreboard = okrxStore().entries.find((i: any) => {
        return i.okrx_id === Number(props.form.recipient_id)
      })
      emits('selected', scoreboard)
    }
  }
)
</script>
<style scoped>
.x-factors-before::before {
  content: '';
  position: absolute;
  top: 0px;
  width: 0.5px;
  left: 15px;
  height: calc(100% - 22px);
  background: #d1d3e2;
}

.dark .x-factors-before::before {
  background: #787E95;
}
</style>
  