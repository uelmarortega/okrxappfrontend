<template>
  <div v-if="isLoading" class="animate-pulse flex space-x-4">
    <div class="flex-1 p-3">
      <div class="space-y-3">
        <div class="h-2 bg-slate-300 rounded"></div>
        <div class="grid grid-cols-3 gap-4">
          <div class="h-2 bg-slate-300 rounded col-span-2"></div>
          <div class="h-2 bg-slate-200 rounded col-span-1"></div>
        </div>
        <div class="h-2 bg-slate-300 rounded"></div>
      </div>
    </div>
  </div>
  <div v-else>
    <Draggable class="relative min-h-[20px] max-h-[500px] overflow-x-hidden overflow-y-scroll scroll-section pl-1"
      :list="okrxs" @sorted="handleSorted" :group="'okrx'" handleButtonTop="5px" identifier-field="okrx_id" hideHandle>
      <template v-slot:body="{ item }">
        <Okrx :okrx="item" :stateFilter="stateFilter" :isIncludeRetired="isIncludeRetired" :readOnly="readOnly"
          :form="form" />
      </template>
    </Draggable>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'


// relative components
import Okrx from './components/Okrx/index.vue'
import Status from '@/enum/modules/okrx/Status'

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
  form: {
    type: Object,
    required: true
  }
})

// state
const abortController: any = ref(null)
const isLoading = ref(false)

// computed
const okrxs: any = computed(() =>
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
        eager_loads: ['okrxWaypoints', 'okrxEntries'],
        ...props.query,
      },
      abort_controller: abortController.value,
      use_fetch_history: true
    })
    .then(() => {
      isLoading.value = false
    })
}

// function
function handleSorted(data: Array<any>) {
  okrxStore().sort({
    sort_data: data.map((i: any, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 }))
  })
}

// watch
watch(
  () => [props.okrxableId, props.okrxableType],
  async () => {
    await okrxStore().listen(props.okrxableId, props.okrxableType)
    fetch()

    // props.form.value.okrx_ids = [okrxs[0].okrx_id]
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
/* Styling for WebKit browsers (Chrome, Safari) */
.scroll-section::-webkit-scrollbar {
  width: 6px;
  /* Adjust the width as needed */
}

.scroll-section::-webkit-scrollbar-thumb {

  /* Scrollbar thumb color */
  border-radius: 5px;
  /* Round the corners of the thumb */
}

/* Styling for Firefox */
.scroll-section {
  scrollbar-width: thin;

  /* Scrollbar thumb and track color */
}
</style>