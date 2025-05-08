<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full pb-[300px]">
      <div class="flex p-3">
        <div class="text-md dark:text-white capitalize">
          Key Performance Indicators
        </div>
        <div class="ml-auto">
          <Button size="sm" variant="primary" @click="createKPI"> + Add KPI </Button>
        </div>
      </div>
      <div class="w-[157px] ml-3 mb-3 items-center bg-gray-300 border-2 border-gray-300 rounded dark:bg-black-600 dark:border-gray-600">
        <button type="button" @click="view = 'team'" :class="{ 'bg-white text-primary dark:bg-black-900 dark:text-white': view === 'team' }"
          class="px-2 py-1 h-full text-sm rounded-l whitespace-nowrap transition-colors dark:text-white">
          <Fa :icon="['fal', 'users']" class="mr-1" />
          Team
        </button>
        <button type="button" @click="view = 'individual'" :class="{ 'bg-white text-primary dark:bg-black-900 dark:text-white': view === 'individual' }"
          class="px-2 py-1 h-full text-sm text-gray-700 rounded-r whitespace-nowrap transition-colors dark:text-white">
          <Fa :icon="['fal', 'user']" class="mr-1" />
          Individual
        </button>
      </div>
      <div v-if="kpis.length">
        <div class="px-3">
          <Draggable class="relative min-h-[20px]" @sorted="handleSorted" :list="kpis" :group="'kpis'"
            handleButtonTop="5px" identifier-field="okrx_id">
            <template v-slot:body="{ item }">
              <KpiDisplay class="mb-2" :kpi="item" />
            </template>
          </Draggable>
        </div>
      </div>
      <div class="p-5" v-else-if="!isLoaded">
        <LoaderPlaceholder />
      </div>
      <div v-else class="h-full flex flex-col">
        <div class="my-auto text-center">
          <VKpi :is-active="true" class="!relative mb-20" width="100" />
          <div class="dark:text-white">
            Key Performance Indicators
          </div>
          <div class="text-muted text-sm dark:text-black-400">
            Data metrics that can be measured and reported in a table or graphical format.
          </div>
          <div class="my-3">
            <Button size="sm" variant="primary" @click="createKPI"> + Add KPI </Button>
          </div>
        </div>
      </div>
      <Create ref="create" :huddle="huddle" :view="view" :kpiLength="kpiCurrentSort" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, watch, type PropType, onBeforeMount } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import VKpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import Create from './components/Create/index.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import KpiDisplay from './components/Kpi/index.vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// state
const view = ref('team')
const isLoaded = ref(false)
const create: any = ref(null)

// computed
const kpis = computed(() => {
  let kpis

  if (view.value === 'team') {
    kpis = okrxStore().entries.filter(i => i.okrxable_type === 'huddle-kpi' && i.okrxable_id === props.huddle.huddle_id) || []
  } else {
    kpis = okrxStore().entries.filter(i => i.okrxable_type === 'user-kpi' && i.okrxable_id === sessionStore().meta?.current_user_id) || []
  }

  if (kpis.length) {
    return kpis.sort((a, b) => a.order - b.order)
  } else {
    return kpis
  }
})

const kpiCurrentSort = computed(() => kpis.value.length)

let abortController: AbortController

// functions
function createKPI() {
  create.value.show()
}

function fetchIndividualKpi() {
  isLoaded.value = false

  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  okrxStore().get({
    params: {
      okrxable_type: 'user-kpi',
      okrxable_id: sessionStore().meta?.current_user_id,
      eager_loads: ['kpiDetail', 'okrxEntries', 'okrxWaypoints']
    },
    use_fetch_history: true,
    abort_controller: abortController
  })
    .then(() => {
      isLoaded.value = true
    })
}

function fetchTeamKpi() {
  isLoaded.value = false
  okrxStore().get({
    params: {
      okrxable_type: 'huddle-kpi',
      okrxable_id: props.huddle.huddle_id,
      eager_loads: ['kpiDetail', 'okrxEntries', 'okrxWaypoints']
    },
    use_fetch_history: true
  })
    .then(() => {
      isLoaded.value = true
    })
}

function handleSorted(data: Okrx[]) {
  okrxStore().sort({
    sort_data: data.map((okrx: Okrx, index: number) => ({ okrx_id: okrx.okrx_id, order: index + 1 }))
  })
}

watch(
  () => [view.value, sessionStore().meta?.current_user_id],
  () => {
    if (view.value === 'individual') {
      fetchIndividualKpi()
    }
  }
)

onBeforeMount(() => {
  fetchTeamKpi()
})
</script>
