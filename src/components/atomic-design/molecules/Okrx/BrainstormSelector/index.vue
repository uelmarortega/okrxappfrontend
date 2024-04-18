<template>
  <div v-if="isLoading" class="animate-pulse flex space-x-4 h-[600px]">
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
  <div  ref="scrollbar" v-else class="h-[600px] overflow-y-auto" :class="{' mt-1 ' : paginated}">
    <Draggable class="relative min-h-[20px] mr-4" :list="okrxs" @sorted="handleSorted" :group="'okrx'" handleButtonTop="5px"
      identifier-field="okrx_id" hideHandle>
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
import { useInfiniteScroll } from '@vueuse/core'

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
  },
  paginated:{
    type:Boolean,
    default:false
  }
})

// state
const abortController: any = ref(null)
const isLoading = ref(false)
const scrollbar = ref<HTMLElement | null>(null)
const lastPage = ref<number | null>(null)
const page = ref<number>(1)
const items = ref<any>([])

// computed
const okrxs: any = computed(() =>{
  if(props.paginated){
    return items.value
  }else{
    return okrxStore()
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
  }
})

// methods
function fetch() {
  isLoading.value = true
  let params = props.paginated ? {
    okrxable_id: props.okrxableId,
    okrxable_type: props.okrxableType,
    type: 'okr',
    status: 'active',
    eager_loads: ['okrxWaypoints', 'okrxEntries'],
    ...props.query,
    page: page.value++
  
  } : {
    okrxable_id: props.okrxableId,
    okrxable_type: props.okrxableType,
    not_paginated: true,
    eager_loads: ['okrxWaypoints', 'okrxEntries'],
    ...props.query,
  } 

  okrxStore()
    .get({
      params,
      abort_controller: abortController.value,
      use_fetch_history: false
    })
    .then((data) => {
      if(props.paginated && data.meta){
        lastPage.value = data.meta.last_page
        items.value = [...items.value, ...data.data]
      }

      isLoading.value = false
    })
}

// function
function handleSorted(data: Array<any>) {
  okrxStore().sort({
    sort_data: data.map((i: any, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 }))
  })
}

useInfiniteScroll(
  scrollbar,
  () => {
    if (!isLoading.value && props.paginated && lastPage.value && page.value < lastPage.value) {
      fetch()
    }
  },
  { distance: 5 }
)

// watch
watch(
  () => [props.okrxableId, props.okrxableType],
  async () => {
    await okrxStore().listen(props.okrxableId, props.okrxableType)
    if(props.paginated){
      if(okrxs.value.length === 0){
        fetch()
      }
    }else{
      fetch()
    }
  

    // props.form.value.okrx_ids = [okrxs[0].okrx_id]
  },
  { immediate: true }
)
</script>
<style scoped>
::-webkit-scrollbar {
  width: 7px;
  /* Width of the entire scrollbar */
}

::-webkit-scrollbar-track {
  background: transparent;
  /* Color of the tracking area */
}

::-webkit-scrollbar-track:hover {
  background: #f1f1f1;
  /* Color of the tracking area */
}


::-webkit-scrollbar-thumb {
  background-color: #c4c4c4;
  /* Color of the scroll thumb */
  border-radius: 5px;
  /* Rounded corners of the thumb */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #908f8f;
  /* Color of the thumb on hover */

}

</style>
