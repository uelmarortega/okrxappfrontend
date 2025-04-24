<template>
  <div ref="display" class="flex flex-col relative overflow-hidden rounded-b">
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
    <div class="shadow bg-white dark:bg-black-700" v-else>
      <div class="relative grow mt-[1px]" v-for="(okrx) in displayableOkrx" :key="okrx.okrx.okrx_id">
        <CardDisplay :okrx="okrx" />
      </div>
      <div @click="openAll" v-if="scoreboardsCount > 4 " class="border-t p-1 text-center text-sm font-semibold text-primary cursor-pointer">
        Show {{scoreboardsCount - 4}} more
      </div>
    </div>
  </div>
  <ScoreboardDisplay ref="scoreboardModal" :okrxs="okrxs" />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref, nextTick } from 'vue'
import { startOfYear, endOfYear, endOfMonth, format, parseISO } from 'date-fns'

// store
import { okrxStore } from '@/stores/okrx/okrx'
import { goalCanvasStore } from '@/stores/huddle/goal_canvas'


// relative components
import CardDisplay from './components/CardDisplay/index.vue'
import ScoreboardDisplay from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/Node/components/HuddleScoreboardDisplays/components/ScoreboardModalOkrx.vue'

//type
import type { Okrx } from '@/types/Okrx/Okrx'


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
})

// state
const isLoading = ref(false)
const display = ref(null)
const scoreboardModal = ref<typeof ScoreboardDisplay>()
// computed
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

const okrxs = computed(() =>
  okrxStore()
    .entries.filter((entry: Okrx) => {
      let match = entry.okrxable_id === props.okrxableId &&
        entry.okrxable_type === props.okrxableType &&
        entry.type === 'okr' && 
        (quarterStart.value.getTime() <= parseISO(entry.start_date).getTime()   && quarterEnd.value.getTime()  >= parseISO(entry.start_date).getTime() ||
      quarterStart.value.getTime() >= parseISO(entry.start_date).getTime() && parseISO(entry.end_date).getTime() >= quarterStart.value.getTime())

      return match
    }).map((okrx: Okrx) => {
      const xFactors = okrxStore()
        .entries.filter(
          (entry: any) => {
            let match = entry.type == 'xfactor' && entry.parent_id == okrx.okrx_id &&
              entry.okrxable_type == okrx.okrxable_type
            return match
          }
        )
        .sort((a: any, b: any) => a.order - b.order)
      return {
        okrx,
        children: xFactors
      }
    })
    .sort((a: any, b: any) => a.order - b.order)
)

const scoreboardsCount = computed(() => {
  let scoreboard_count = 0

  okrxs.value.map((okrx: any) => {
    scoreboard_count++
    if (okrx.children) {
      scoreboard_count += okrx.children.length
    }
  })

  return scoreboard_count
})

const displayableOkrx = computed(() => {
      let totalCount = 0;
      return okrxs.value.filter((okrx) => {
        const xFactorCount = okrx.children.length;
        if (totalCount + 1 + xFactorCount <= 4) {
          totalCount += 1 + xFactorCount;
          return true;
        }
        if (totalCount < 4 && totalCount + 1 < 4) {
          okrx.children = okrx.children.slice(0, 4 - totalCount - 1);
          totalCount += 1 + okrx.children.length;
          return true;
        }
        return false;
      });
    });



console.log(displayableOkrx.value)

function openAll() {
  scoreboardModal.value!.show()
}

function fetch() {
  isLoading.value = true
  okrxStore()
    .get({
      params: {
        okrxable_id: props.okrxableId,
        okrxable_type: props.okrxableType,
        eager_loads: ['okrxEntries', 'okrxWaypoints'],
        date_range: {
          from: format(quarterStart.value, 'yyyy-MM-dd'),
          to: format(quarterEnd.value, 'yyyy-MM-dd')
        },
        not_paginated: true,
      },
      use_fetch_history: true
    })
    .then(() => {

      isLoading.value = false
      nextTick(() => {
         /* @ts-ignore */
        if(display.value.closest('.ps')){
              /* @ts-ignore */
          display.value.closest('.ps').scrollTop = 0
        }
    
      })
    })
}

watch(
  () => [selectedQuarter.value, selectedYear.value],
  async () => {
    fetch()
  
  },
  { immediate: true }
)
</script>
