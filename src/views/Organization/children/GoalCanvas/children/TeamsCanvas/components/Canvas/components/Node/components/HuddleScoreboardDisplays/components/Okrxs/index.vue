<template>
  <div ref="display" class="flex flex-col">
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
    <div class="rounded-b shadow" @click="openAll()">
      <div class="relative grow mt-[1px]" v-for="(okrx, index) in okrxs" :key="okrx.okrx_id">
        <CardDisplay :okrx="okrx!"  :isLastMainGoal="index == okrxs.length - 1" :showAll="showAll"/>
      </div>
    </div>
  </div>
  <ScoreboardDisplay ref="scoreboardModal"/>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref, nextTick } from 'vue'
import { startOfYear, endOfYear, endOfMonth, parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'
import { huddleStore } from '@/stores/huddle/huddle'

// enum
import Model from '@/enum/modules/Model'

// relative components
import CardDisplay from './components/CardDisplay/index.vue'
import ScoreboardDisplay from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/Node/components/HuddleScoreboardDisplays/components/ScoreboardModal.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'


const props = defineProps({
  okrxableId: {
    type: Number,
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  },
  ownerId: {
    type: Number as PropType<number | null>,
    required: false
  },
  showAll: {
    type: Boolean,
    default: false
  }
})

// state
const isLoading = ref(false)
const display = ref(null)
const scoreboardModal = ref<typeof ScoreboardDisplay>()

// computed
const okrxs = computed(() => {
  let okrxs = okrxStore().entries.filter((okrx: Okrx) => {
    let matched =
      okrx.okrxable_id === props.okrxableId &&
      okrx.okrxable_type === props.okrxableType &&
      (quarterStart.value.getTime() <= parseISO(okrx.start_date).getTime()   && quarterEnd.value.getTime()  >= parseISO(okrx.start_date).getTime() ||
      quarterStart.value.getTime() >= parseISO(okrx.start_date).getTime() && parseISO(okrx.end_date).getTime() >= quarterStart.value.getTime())
    return matched
  })
 
  if(props.showAll) {
    return okrxs
  }
  return okrxs.filter((_,i) => i < 2)
  
})

const selectedQuarter = computed(() => {
  return goalCanvasStore().selectedQuarter
})  

const selectedYear = computed(() => {
  return goalCanvasStore().selectedYear
})

const quarterStart = computed(() => {
  if(!selectedQuarter.value) {
      return startOfYear(new Date(selectedYear.value, 0, 1))
   }
      return new Date(selectedYear.value, (selectedQuarter.value * 3) - 3, 1)
})

const quarterEnd = computed(() => {
  if(!selectedQuarter.value) {
    return endOfYear(new Date(selectedYear.value, 0, 1))
   }
    return endOfMonth(new Date(selectedYear.value, (selectedQuarter.value * 3) - 1, 1))
})



function openAll(){
  if(!props.showAll){
    scoreboardModal.value!.show()
  }
}



function fetch() {
  isLoading.value = true
  okrxStore()
    .get({
      params: {
        okrxable_id: props.okrxableId,
        okrxable_type: props.okrxableType,
        eager_loads: ['okrxEntries', 'okrxWaypoints'],
        quarter_start: quarterStart.value,
        quarter_end: quarterStart.value,
        not_paginated: true,
      },
      use_fetch_history: false
    })
    .then(() => {
      isLoading.value = false
      nextTick(() => {
        /* @ts-ignore */
        display.value.closest('.ps').scrollTop = 0
      })
    })

  if (props.okrxDisplayableType === Model.Huddle) {
    huddleStore().find(props.okrxDisplayableId, {
      huddle_id: props.okrxDisplayableId,
      eager_loads: ['authHuddleUser']
    }, null, true)
  }
}

watch(
  () => [props.okrxDisplayableId, props.okrxDisplayType, props.okrxDisplayableType, props.ownerId],
  async () => {
    await okrxStore().listen(props.okrxDisplayType === 'user' ? (props.ownerId || 0) : props.okrxDisplayableId, props.okrxDisplayType === 'user' ? 'user' : 'huddle')
    fetch()
  
  },
  { immediate: true }
)

watch(
  () => [selectedQuarter.value, selectedYear.value],
  async () => {
    fetch()
  
  },
  { immediate: true }
)
</script>
