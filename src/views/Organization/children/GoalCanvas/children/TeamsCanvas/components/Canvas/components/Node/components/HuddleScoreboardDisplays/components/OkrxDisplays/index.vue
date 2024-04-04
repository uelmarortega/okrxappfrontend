<template>
  <div ref="display" class="flex flex-col relative overflow-hidden rounded-b">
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
    <div class="shadow bg-white" @click="openAll()">
      <div class="relative grow mt-[1px]" v-for="(okrxDisplay, index) in okrxDisplays"
        :key="okrxDisplay.okrx_display_id">
        <CardDisplay :okrxDisplay="okrxDisplay" :isLastMainGoal="index == okrxDisplays.length - 1" :showAll="showAll" />
      </div>
    </div>
  </div>
  <ScoreboardDisplay ref="scoreboardModal" />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref, nextTick } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'
import { okrxStore } from '@/stores/okrx/okrx'
import { huddleStore } from '@/stores/huddle/huddle'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
import Model from '@/enum/modules/Model'

// relative components
import CardDisplay from './components/CardDisplay/index.vue'
import ScoreboardDisplay from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/Node/components/HuddleScoreboardDisplays/components/ScoreboardModal.vue'



const props = defineProps({
  okrxDisplayableId: {
    type: Number,
    required: true
  },
  okrxDisplayableType: {
    type: String,
    required: true
  },
  okrxDisplayType: {
    type: String as PropType<OkrxDisplayType>,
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
// const okrxDisplays = computed(() => {
//   let okrx_displays = okrxDisplayStore().entries.filter((okrx_display: OkrxDisplay) => {
//     let matched =
//       okrx_display.okrx_displayable_id === props.okrxDisplayableId &&
//       okrx_display.okrx_displayable_type === props.okrxDisplayableType &&
//       okrx_display.type === props.okrxDisplayType

//     if (props.ownerId) {
//       matched = matched && okrx_display.owner_id === props.ownerId
//     }

//     return matched
//   })
//   if(props.showAll){
//       okrx_displays = okrx_displays.map((okrx_display: OkrxDisplay) => {

//     return {
//       ...okrx_display,

//       okrx: okrxStore().entries.find((okrx: Okrx) => okrx.okrx_id === okrx_display.okrx_id) as Okrx,

//       } as OkrxDisplay
//     })
//   }else{      
//     okrx_displays = okrx_displays.filter((_,i) => i < 2).map((okrx_display: OkrxDisplay) => {

//     return {
//       ...okrx_display,
//       okrx: okrxStore().entries.find((okrx: Okrx) => okrx.okrx_id === okrx_display.okrx_id),

//       } as OkrxDisplay
//     })}


//   return okrx_displays

// })
const okrxDisplays = computed(() => {
  let scoreboards_count = 0;
  let okrx_displays: any = okrxDisplayStore().entries.filter((okrx_display: OkrxDisplay) => {
    let matched =
      okrx_display.okrx_displayable_id === props.okrxDisplayableId &&
      okrx_display.okrx_displayable_type === props.okrxDisplayableType &&
      okrx_display.type === props.okrxDisplayType

    if (props.ownerId) {
      matched = matched && okrx_display.owner_id === props.ownerId
    }

    return matched
  }).sort((a, b) => a.order - b.order)

  if (props.okrxDisplayableId == 120) {
    console.log(okrx_displays)
  }

  let child_items: number[] = []

  okrx_displays = okrx_displays.map((okrx_display: OkrxDisplay) => {
    const okrx = okrxStore().entries.find(
      (okrx) => okrx.okrx_id === okrx_display.okrx_id
    )

    // find parent
    if (okrx_displays.find((i: any) => i.okrx_id === okrx?.parent_id)) {
      child_items.push(okrx_display.okrx_display_id)
      return
    }

    if (scoreboards_count > 2) {
      return
    }

    scoreboards_count++
    const children = okrx_displays
      .map((_okrx_display: OkrxDisplay) => {
        if (scoreboards_count > 2) {
          return
        }

        const _okrx = okrxStore().entries.find(
          (i) => i.okrx_id === _okrx_display.okrx_id
        )

        if (_okrx?.parent_id === okrx_display.okrx_id) {
          scoreboards_count++
          child_items.push(_okrx_display.okrx_display_id)
          return {
            ..._okrx_display,
            okrx: _okrx
          }
        }
      })
      .filter((i: any) => i != undefined)

    return {
      ...okrx_display,
      okrx,
      children
    } as OkrxDisplay
  })

  if (props.okrxDisplayableId == 120) {
    console.log(okrx_displays)
  }

  return okrx_displays
    .filter((okrx_display: OkrxDisplay) => {
      // @ts-ignore
      return okrx_display && child_items.indexOf(okrx_display.okrx_display_id) === -1
    })
})

function openAll() {
  if (!props.showAll) {
    scoreboardModal.value!.show()
  }
}



function fetch() {
  isLoading.value = true
  okrxDisplayStore()
    .get({
      params: {
        okrx_displayable_id: props.okrxDisplayableId,
        okrx_displayable_type: props.okrxDisplayableType,
        type: props.okrxDisplayType,
        eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
        owner_id: props.ownerId,
        not_paginated: true
      },
      use_fetch_history: true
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
    await okrxDisplayStore().listen(props.okrxDisplayableId, props.okrxDisplayableType)
    fetch()

  },
  { immediate: true }
)
</script>
