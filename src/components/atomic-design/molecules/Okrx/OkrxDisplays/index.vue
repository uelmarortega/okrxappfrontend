<template>
  <div ref="display" class="flex flex-col">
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
    <div class="text-sm text-slate-400 absolute dark:text-black-400" v-else-if="okrxDisplays.length === 0">Nothing to display.</div>
    <Draggable ref="draggable" class="relative grow pb-3" :list="okrxDisplays" @sorted="handleSorted"
      :group="`okrx-display-${okrxDisplayType}`" handleButtonTop="5px" identifier-field="okrx_id">
      <template v-slot:body="{ item }">
        <OkrxDisplayVue class="mb-3" :okrx-display="item" />
      </template>
    </Draggable>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref, nextTick } from 'vue'
import { format, parseISO } from 'date-fns'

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
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort'
import { huddleStore } from '@/stores/huddle/huddle'
import Model from '@/enum/modules/Model'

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
  dateFilter: {
    type: Object,
    required: false
  },
  isDateCoverage: {
    type: Boolean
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

// methods
function handleSorted(data: OkrxDisplay[]) {
  useOkrxDisplaySort().sort(data, props.okrxDisplayableId, props.okrxDisplayableType, props.okrxDisplayType, props.ownerId)
}
function fetch() {
  isLoading.value = true

  const params = {
    okrx_displayable_id: props.okrxDisplayableId,
    okrx_displayable_type: props.okrxDisplayableType,
    type: props.okrxDisplayType,
    eager_loads: ['okrx.okrxIntegrations'],
    // eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
    // include_trends: true,
    nested_with_counts: ['okrx.unreadChats'],
    owner_id: props.ownerId,
    not_paginated: true,
  };

  if (props.dateFilter && props.isDateCoverage) {
    const fromDate = parseISO(props.dateFilter.date_range.from);
    const toDate = parseISO(props.dateFilter.date_range.to);
    // @ts-ignore
    params.date_range = JSON.stringify({
      from: format(fromDate, 'yyyy-MM-dd'),
      to: format(toDate, 'yyyy-MM-dd'),
    })
  }

  okrxDisplayStore()
    .get({ params: params, use_fetch_history: true })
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

watch(
  () => props.dateFilter,
  async (newVal) => {
    okrxDisplayStore().entries = okrxDisplayStore().entries.filter(entry => entry.okrx_displayable_type === 'organization')
    okrxDisplayStore().fetch_histories = []
    if (newVal) {
      fetch();
    }
  },
  { immediate: false, deep: true }
);
</script>
