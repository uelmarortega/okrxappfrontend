<template>
  <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false }" @ps-scroll-y="handleScroll">
    <div v-for="(item, index) in items" :key="identifierField ? item[identifierField] : index">
      <slot name="body" v-bind="item" />
    </div>
    <div v-if="isBusy" class="animate-pulse flex space-x-4" :class="loaderClass">
      <div class="flex-1 p-3">
        <div class="space-y-3">
          <div class="h-2 bg-slate-300 rounded dark:bg-gray-700"></div>
          <div class="grid grid-cols-3 gap-4">
            <div class="h-2 bg-slate-300 rounded col-span-2 dark:bg-gray-700"></div>
            <div class="h-2 bg-slate-200 rounded col-span-1 dark:bg-gray-700"></div>
          </div>
          <div class="h-2 bg-slate-300 rounded dark:bg-gray-700"></div>
        </div>
      </div>
    </div>
    <div v-else-if="noResult">
      <!-- this can accept a custom slot design for no result -->
      <!-- check scoreboard log activity for future reference -->
      <slot name="noResult">
        <div class="text-gray-500 p-2 dark:text-black-400">No Result</div> <!-- if no custom slot then use default content -->
      </slot>
    </div>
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
    default: () => ({})
  },
  store: {
    type: Object as PropType<Store>,
    required: true
  },
  identifierField: {
    type: String
  },
  containerClass: {
    type: String,
    default: ''
  },
  loaderClass: {
    type: String
  }
})

// state
const items: any = ref([])
const meta = ref<any>({})
const abortController: any = ref(null)
const isBusy = ref(false)
const scrollbar = ref<typeof PerfectScrollbar>()

// computed
// const hasMore = computed(() => {
//   return meta.value.current_page < meta.value.last_page
// })

const noResult = computed(() => {
  return !isBusy.value && items.value.length === 0
})

// methods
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

function handleScroll() {
  if (scrollbar.value?.$el && meta.value.current_page < meta.value.last_page) {
    if (scrollbar.value?.$el.scrollHeight - 100 < scrollbar.value?.$el.offsetHeight + scrollbar.value?.$el.scrollTop) {
      fetch()
    }
  }
}

function reset() {
  items.value = []
  meta.value = {}
  if (scrollbar.value?.$el) {
    scrollbar.value.$el.scrollTop = 0
  }
}

onUnmounted(() => {
  if (abortController.value) {
    abortController.value.abort()
  }
})

defineExpose({
  fetch,
  reset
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
