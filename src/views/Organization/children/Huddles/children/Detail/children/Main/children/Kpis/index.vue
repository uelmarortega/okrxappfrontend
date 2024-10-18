<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full pb-[300px]">
      <div v-if="kpiCurrentSort > 0">
        <div class="flex p-3">
          <div class="text-lg">
            Key Performance Indicators
          </div>
          <div class="ml-auto">
            <Button size="sm" variant="primary" @click="createKPI"> + Add KPI </Button>
          </div>
        </div>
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
          <div>
            Key Performance Indicators
          </div>
          <div class="text-muted text-sm">
            Data metrics that can be measured and reported in a table or graphical format.
          </div>
          <div class="my-3">
            <Button size="sm" variant="primary" @click="createKPI"> + Add KPI </Button>
          </div>
        </div>
      </div>
      <Create ref="create" :huddle="huddle" :kpiLength="kpiCurrentSort" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">

//npm dependencies
import { ref, computed, onMounted, watch, type PropType } from 'vue'

//types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { Huddle } from '@/types/Huddle/Huddle'

//common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import VKpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import Create from './components/Create/index.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

//relative components
import KpiDisplay from './components/Kpi/index.vue'

//store
import { okrxStore } from '@/stores/okrx/okrx'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
})

// state
const isLoaded = ref(false)
const create: any = ref(null)

// computed
const kpis = computed(() => okrxStore().entries.filter(i => i.okrxable_type === 'user-kpi' && i.okrxable_id === props.userId).sort((a, b) => a.order - b.order))
const kpiCurrentSort = computed(() => kpis.value.length)

let abortController: AbortController

// functions
function createKPI() {
  create.value.show()
}
function fetch() {
  isLoaded.value = false

  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  okrxStore().get({
    params: {
      okrxable_type: 'user-kpi',
      okrxable_id: props.userId,
      eager_loads: ['kpiDetail', 'okrxEntries', 'okrxWaypoints']
    },
    use_fetch_history: true,
    abort_controller: abortController
  })
    .then(() => {
      isLoaded.value = true
    })
}

function handleSorted(data: Okrx[]) {
  okrxStore().sort({
    sort_data: data.map((i: any, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 }))
  })
}

onMounted(() => {
  fetch()
})

watch(() => [props.huddle.huddle_id, props.userId], () => {
  fetch()
})
</script>
