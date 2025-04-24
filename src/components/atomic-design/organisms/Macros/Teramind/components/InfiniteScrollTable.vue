<template>
  <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false }" @ps-scroll-y="handleScroll">
    <table ref="table" class="table-auto w-full">
      <thead class="border-b border-t bg-[#F9FAFC]">
        <slot name="header" />
      </thead>
      <tbody>
        <tr v-for="(item, index) in items" :key="identifierField ? item[identifierField] : index"
          class="border-b hover:bg-gray-100 relative">
          <slot name="body" v-bind="item" />
        </tr>
      </tbody>
    </table>
    <div v-if="isBusy" class="animate-pulse p-3 mx-auto flex items-center justify-center">
      <div class="mx-auto p-4">
        <span>
          <Spinner color="purple" size="10" class="inline-block mr-2" />
        </span>
        Loading...
      </div>
    </div>
    <div v-else-if="noResult" class="text-gray-500 pt-4 flex items-center justify-center">
      <div class="mx-auto p-4">
        No results found
      </div>
    </div>
  </PerfectScrollbar>
</template>

<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onUnmounted, ref, watch, type PropType, computed } from 'vue'
import { Spinner } from 'flowbite-vue'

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
  activities: {
    type: Object,
    required: true
  }
})

// state
const items: any = ref([])
const metaCurrentPage = ref(1)
const metaLastPage = ref(1)
// Initialize current_page to 1 and last_page to a reasonable value
const abortController: any = ref(null)
const isBusy = ref(false)
const scrollbar = ref<typeof PerfectScrollbar>()

// computed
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

  const currentPage = metaCurrentPage.value || 1 // Ensure current_page is 1 if undefined

  props.store
    .get({
      params: {
        ...props.query,
        page: currentPage
      },
      abort_controller: abortController.value
    })
    .then((data) => {
      items.value = [...items.value, ...data.data]
      metaCurrentPage.value += 1
      isBusy.value = false
    })
    .catch(() => {
      isBusy.value = false
    })
}

function handleScroll() {
  if (scrollbar.value?.$el) {
    if (scrollbar.value?.$el.scrollHeight - 100 < scrollbar.value?.$el.offsetHeight + scrollbar.value?.$el.scrollTop) {
      fetch()
    }
  }
}

function reset() {
  items.value = []
  metaCurrentPage.value = 1
  metaLastPage.value = 1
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
  () => props.activities,
  () => {
    reset()
    fetch()
  },
  { immediate: true }
)
</script>
