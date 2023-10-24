<template>
  <PerfectScrollbar
    ref="scrollbar"
    :options="{ wheelPropagation: false }"
    @ps-y-reach-end="onReachEnd($event)"
    class="bg-white rounded shadow-md top-[0px] z-50"
  >
    <div v-for="(item, index) in items" :key="identifierField ? item[identifierField] : index">
      <slot name="body" v-bind="item" />
    </div>
    <div v-if="isBusy" class="animate-pulse flex space-x-4">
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
    <div v-else-if="noResult" class="text-gray-500 p-2">No Result</div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onUnmounted, ref, watch, type PropType, computed } from 'vue'

// types
import type { Store } from '@/types/Store'

const props = defineProps({
  query: {
    type: Object,
    required: true
  },
  store: {
    type: Object as PropType<Store>,
    required: true
  },
  identifierField: {
    type: String
  }
})

// state
const items: any = ref([])
const meta: any = ref({})
const abortController: any = ref(null)
const isBusy = ref(false)

// computed
const hasMore = computed(() => {
  return meta.value.current_page < meta.value.last_page
})

const noResult = computed(() => {
  return !isBusy.value && items.value.length === 0
})

// functions
function fetch() {
  if (isBusy.value) return

  isBusy.value = true
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  props.store
    .get({
      params: {
        ...props.query,
        page: meta.value.current_page + 1
      },
      abort_controller: abortController.value
    })
    .then((data) => {
      items.value = [...items.value, ...data.data]
      meta.value = data.meta
      isBusy.value = false
    })
}

function onReachEnd(event: any) {
  if(event.target.scrollTop == 0) {
    return
  }
  
  if (meta.value.current_page < meta.value.last_page) {
    fetch()
  }
}

function reset() {
  items.value = []
  meta.value = {}
  isBusy.value = false
}

onUnmounted(() => {
  if (abortController.value) {
    abortController.value.abort()
  }
})

watch(
  () => props.query,
  () => {
    reset()
    fetch()
  },
  { immediate: true }
)
</script>
