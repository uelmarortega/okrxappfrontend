<template>
  <div ref="display">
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
    <Draggable
      ref="draggable"
      v-else-if="okrxDisplays.length !== 0"
      class="relative"
      :list="okrxDisplays"
      @sorted="handleSorted"
      :group="`okrx-${okrxDisplayType}`"
      handleButtonTop="5px"
      identifier-field="okrx_id"
    >
      <template v-slot:body="{ item }">
        <OkrxDisplayVue class="mb-3" :okrx-display="item" />
      </template>
    </Draggable>
    <div class="text-sm text-slate-400" v-else>Nothing to display.</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, watch, type PropType, ref, nextTick } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'
import { okrxStore } from '@/stores/okrx/okrx'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import OkrxDisplayVue from './components/OkrxDisplay/index.vue'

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
    type: Number,
    required: false
  }
})

// state
const isLoading = ref(false)
const display = ref(null)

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
        const okrx: Okrx = okrxStore().entries.find(
          (okrx: Okrx) => okrx.okrx_id === _okrx_display.okrx_id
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

// methods
function handleSorted(data: OkrxDisplay[]) {
  okrxDisplayStore().sort({
    sort_data: data.map((i, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 }))
  })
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
        owner_id: props.ownerId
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
}

onMounted(() => {
  fetch()
})

watch(
  () => [props.okrxDisplayableId, props.okrxDisplayType, props.okrxDisplayableType, props.ownerId],
  () => {
    fetch()
  }
)
</script>
