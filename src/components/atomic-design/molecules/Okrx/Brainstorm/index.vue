<template>
  <div v-if="isLoading" class="animate-pulse flex space-x-4">
    <div class="flex-1 p-3">
      <div class="space-y-3">
        <div class="h-2 bg-slate-300 rounded dark:bg-black-700"></div>
        <div class="grid grid-cols-3 gap-4">
          <div class="h-2 bg-slate-300 rounded col-span-2 dark:bg-gray-700"></div>
          <div class="h-2 bg-slate-200 rounded col-span-1 dark:bg-gray-700"></div>
        </div>
        <div class="h-2 bg-slate-300 rounded dark:bg-black-700"></div>
      </div>
    </div>
  </div>
  <div class="okrx-brainstorms-list relative" :style="{ opacity: isSorting ? '0.6' : '1' }" v-else>
    <Draggable class="relative min-h-[20px]" :list="okrxs" @sorted="handleSorted" :group="sortGroup" handleButtonTop="5px" 
      :handleButtonLeft="displayable ? '21px' : ''" identifier-field="okrx_id" :move="checkMove">
      <template v-slot:body="{ item }">
        <div class="flex items-start">
          <ObjectiveDisplayCheckbox v-if="displayable && !readOnly" :okrx="item"/>
          <Okrx :okrx="item" :stateFilter="stateFilter" :isIncludeRetired="isIncludeRetired" :readOnly="readOnly"
          :mode="mode" :displayable="displayable" @show-comments="passChatsOKrxId" :isXFactorAiInsightsDisplayed="isXFactorAiInsightsDisplayed" />
        </div>
      </template>
    </Draggable>
    <Create v-if="!readOnly" ref="create" :okrxableId="okrxableId" :okrxableType="okrxableType"
      :order="(okrxs[okrxs.length - 1]?.order || 0) + 1" />

    <!-- overlay when sorting is in-progress -->
    <div v-if="isSorting" class="absolute w-full h-full top-0 left-0 z-10 cursor-wait"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, watch, type PropType } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// enum
import Status from '@/enum/modules/okrx/Status'

// relative components
import Okrx from './components/Okrx/index.vue'
import Create from './components/Create.vue'
import useOkrxSort from '@/composables/utils/Okrx/useOkrxSort'
import ObjectiveDisplayCheckbox from './components/Okrx/components/ObjectiveStatement/components/ObjectiveDisplayCheckbox.vue'

const props = defineProps({
  okrxableId: {
    type: Number,
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  },
  query: {
    type: Object,
    default: () => ({})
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
  displayable: {
    type: Boolean
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user' | 'parked-okrx'>,
    default: 'okrx'
  },
  isXFactorAiInsightsDisplayed: {
    type: Boolean,
  },
})

//emits
const emits = defineEmits(['handleOpenChats'])

// state
const abortController: any = ref(null)
const isLoading = ref(true)
const create = ref<typeof Create>()
const isSorting = ref(false)
const isFocusAfterLoaded = ref(false)

// computed
const sortGroup = computed(() => {
  switch (props.mode) {
    case 'okrx':
      return 'okr'
    case 'parked-okrx':
      return 'parked-okrx'
    case 'okrx-display-team':
      return { name: 'okrx-display-team', pull: 'clone', put: false }
    case 'okrx-display-user':
      return { name: 'okrx-display-user', pull: 'clone', put: false }
    default:
      return
  }
})
const okrxs = computed(() =>
  okrxStore()
    .entries.filter((entry: any) => {
      let match = entry.okrxable_id === props.okrxableId &&
        entry.okrxable_type === props.okrxableType &&
        entry.type === 'okr'

      if (!props.isIncludeRetired) {
        match = match && entry.status !== Status.Retired
      }

      if (props.stateFilter) {
        match = match && props.stateFilter(entry)
      }

      return match
    })
    .sort((a: any, b: any) => a.order - b.order)
)

// methods
function fetch() {
  isLoading.value = true
  okrxStore()
    .get({
      params: {
        okrxable_id: props.okrxableId,
        okrxable_type: props.okrxableType,
        not_paginated: true,
        eager_loads: ['okrxIntegrations'],
        // eager_loads: ['okrxWaypoints', 'okrxEntries'],
        // include_trends: true,
        eager_load_counts: ['unreadChats'],
        ...props.query,
      },
      abort_controller: abortController.value,
      use_fetch_history: true
    })
    .then(() => {
      isLoading.value = false

      nextTick(() => {
        if (isFocusAfterLoaded.value) {
          focusCreate()
          isFocusAfterLoaded.value = false
        }
      })
    })
}

// function
async function handleSorted(data: Array<any>) {
  isSorting.value = true

  if (props.isIncludeRetired) {
    data = data.filter((data) => data.status !== Status.Retired)
  }

  await useOkrxSort().sort(data, props.okrxableId, props.okrxableType)
  isSorting.value = false
}

// create
function focusCreate() {
  if (create.value) {
    create.value.focus()
  } else {
    isFocusAfterLoaded.value = true
  }
}

function passChatsOKrxId(okrxId: number) {
  emits('handleOpenChats', okrxId)
}

function checkMove(event:any){
  if(sortGroup.value === 'parked-okrx'){
    if(event.draggedContext.element.status !== Status.Draft){
      return false
    }else{
      return true
    }
  }
}

defineExpose({
  focusCreate
})

// watch
watch(
  () => [props.okrxableId, props.okrxableType],
  async () => {
    await okrxStore().listen(props.okrxableId, props.okrxableType)
    fetch()
  },
  { immediate: true }
)
</script>
