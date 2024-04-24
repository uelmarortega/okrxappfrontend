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
    <Draggable class="relative min-h-[20px] mr-4" :list="okrxDisplays" @sorted="handleSorted" :group="'okrx'" handleButtonTop="5px"
      identifier-field="okrx_id" hideHandle>
      <template v-slot:body="{ item }">
        <Okrxs :OkrxDisplay="item" :stateFilter="stateFilter" :isIncludeRetired="isIncludeRetired" :readOnly="readOnly"
          :form="form" />
      </template>
    </Draggable>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch, type PropType, computed, nextTick } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'
// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
// relative components
import Okrxs from './components/Okrx/index.vue'
// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
//types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import type { Okrx } from '@/types/Okrx/Okrx'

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
const isLoading = ref(false)
const scrollbar = ref<HTMLElement | null>(null)

// computed
const okrxDisplays = computed(() => {
  let okrx_displays = okrxDisplayStore().entries.filter((okrx_display: OkrxDisplay) => {
    let matched =
      okrx_display.okrx_displayable_id === props.okrxDisplayableId &&
      okrx_display.okrx_displayable_type === props.okrxDisplayableType &&
      okrx_display.type === props.okrxDisplayType

    if (props.ownerId) {
      matched = matched && okrx_display.owner_id === props.ownerId
    }

    return matched
  })
  let child_items: number[] = []

  okrx_displays = okrx_displays.map((okrx_display: OkrxDisplay) => {
    const children = okrx_displays
      .map((_okrx_display: OkrxDisplay) => {
        const okrx = okrxStore().entries.find(
          (okrx) => okrx.okrx_id === _okrx_display.okrx_id
        )

        if (okrx?.parent_id === okrx_display.okrx_id) {
          child_items.push(_okrx_display.okrx_display_id)
          return {
            ..._okrx_display,
            okrx: okrx
          }
        }
      })
      .filter((i) => i !== undefined)
      .sort((a: any, b: any) => a.order - b.order)

    return {
      ...okrx_display,
      okrx: okrxStore().entries.find((okrx: Okrx) => okrx.okrx_id === okrx_display.okrx_id),
      children
    } as OkrxDisplay
  })

  return okrx_displays
    .filter((okrx_display: OkrxDisplay) => {
      // @ts-ignore
      return child_items.indexOf(okrx_display.okrx_display_id) === -1
    })
    .sort((a, b) => a.order - b.order)
})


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
        scrollbar.value.closest('.ps').scrollTop = 0
      })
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
  () => [props.okrxDisplayableId, props.okrxDisplayType, props.okrxDisplayableType, props.ownerId],
  async () => {
    await okrxStore().listen(props.okrxDisplayType === 'user' ? (props.ownerId || 0) : props.okrxDisplayableId, props.okrxDisplayType === 'user' ? 'user' : 'huddle')
    await okrxDisplayStore().listen(props.okrxDisplayableId, props.okrxDisplayableType)
    fetch()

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
