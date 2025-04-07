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
    <div class="shadow bg-white dark:bg-black-700">
      <div class="relative grow mt-[1px]" v-for="(okrxDisplay) in displayableOkrxDisplays" :key="okrxDisplay.okrx_display_id">
        <CardDisplay :okrxDisplay="okrxDisplay" />
      </div>
      <div @click="openAll" v-if="scoreboardsCount < okrxDisplays.length" class="border-t dark:border-t-gray-600 p-1 text-center text-sm font-semibold text-primary cursor-pointer dark:text-white">
        Show {{ okrxDisplays.length - scoreboardsCount  }} more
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
})

// state
const isLoading = ref(false)
const display = ref(null)
const scoreboardModal = ref<typeof ScoreboardDisplay>()

// computed
const okrxDisplays = computed(() => okrxDisplayStore().entries.filter((okrx_display: OkrxDisplay) => {
  let matched =
    okrx_display.okrx_displayable_id === props.okrxDisplayableId &&
    okrx_display.okrx_displayable_type === props.okrxDisplayableType &&
    okrx_display.type === props.okrxDisplayType

  if (props.ownerId) {
    matched = matched && okrx_display.owner_id === props.ownerId
  }

  return matched
}).sort((a, b) => a.order - b.order))
const displayableOkrxDisplays = computed(() => {
  let scoreboard_count = 0
  let okrx_displays: any = okrxDisplays.value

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

    if (scoreboard_count > 2) {
      return
    }

    scoreboard_count++
    const children = okrx_displays
      .map((_okrx_display: OkrxDisplay) => {
        if (scoreboard_count > 2) {
          return
        }

        const _okrx = okrxStore().entries.find(
          (i) => i.okrx_id === _okrx_display.okrx_id
        )

        if (_okrx?.parent_id === okrx_display.okrx_id) {
          scoreboard_count++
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

  return okrx_displays
    .filter((okrx_display: OkrxDisplay) => {
      // @ts-ignore
      return okrx_display && child_items.indexOf(okrx_display.okrx_display_id) === -1
    })
})
const scoreboardsCount = computed(() => {
  let scoreboard_count = 0

  displayableOkrxDisplays.value.map((okrx_display: OkrxDisplay) => {
    scoreboard_count++
    if (okrx_display.children) {
      scoreboard_count += okrx_display.children.length
    }
  })

  return scoreboard_count
})

function openAll() {
  scoreboardModal.value!.show()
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
