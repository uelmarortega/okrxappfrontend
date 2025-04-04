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
  <PerfectScrollbar class="relative max-h-[170px]" :style="{ opacity: isSorting ? '0.6' : '1' }" v-else >
    <div v-for="okrx in okrxs" :key="okrx.okrx_id">
        <OkrxCard :okrx="okrx" :form="form" :isRecipient="isRecipient" :recipientScoreboard="okrx" @selected="selectedFinal"/>
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'
import type { PerfectScrollbar } from 'vue3-perfect-scrollbar'
  
// store
import { okrxStore } from '@/stores/okrx/okrx'
// types
import type { Okrx } from '@/types/Okrx/Okrx'
  
// relative components
import OkrxCard from '../BrainstormSelect/components/Okrx/index.vue'


const props = defineProps({
  okrxableId: {
    type: Number,
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  isRecipient: {
    type: Boolean,
    default: false
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})
  
  // state
const abortController: any = ref(null)
const isLoading = ref(false)
const isSorting = ref(false)
  
const emits = defineEmits(['selected'])

const okrxs = computed(() =>{
  if(props.okrx.okrxable_type === 'huddle'){
    return okrxStore()
      .entries.filter((entry: any) => {
        let match = entry.okrxable_id === props.okrxableId &&
        entry.okrxable_type === props.okrxableType &&
        entry.type === 'okr'
        return match
    })
  }else{
    return okrxStore()
      .entries.filter((entry: any) => {
        let match = entry.okrxable_id === props.okrxableId &&
        entry.okrxable_type === props.okrxableType &&
        entry.type === 'okr'
        return match
      }).sort((a: any, b: any) => a.order - b.order)
  }
})
  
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
        },
        abort_controller: abortController.value,
        use_fetch_history: true
    })
    .then(() => {
        isLoading.value = false
    })
}

function selectedFinal(value:any){
  emits('selected', value)
}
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
  