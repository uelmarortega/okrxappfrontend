<template>
  <div class="relative border dark:border-gray-700">
    <Table ref="table" :items="items" :identifierField="identifierField" class="bg-white dark:bg-black-900"
      :class="tableClass">
      <template v-slot:header>
        <slot name="header" />
      </template>
      <template v-slot:body="row">
        <slot name="body" v-bind="row" />
      </template>
    </Table>
    <div v-if="!initialLoaded && isLoading" class="flex bg-white border-b dark:bg-black-900 dark:border-b-gray-700">
      <div class="mx-auto p-4">
        <Spinner color="purple" size="10" />
      </div>
    </div>
    <div v-else-if="items.length === 0 && !isLoading"
      class="text-center p-8 text-gray-600 text-base border-b bg-white dark:text-black-400 dark:bg-black-900 dark:border-b-gray-700">
      {{ noResultMessage }}
    </div>
    <div class="flex items-center justify-between px-5 py-2 bg-white dark:bg-black-900">
      <p class="text-sm text-gray-600 dark:text-black-400">
        <span class="text-primary dark:text-white">{{ meta?.total ?? 0 }}</span> found
      </p>
      <Pagination v-if="meta" v-model="currentPage" :meta="meta" :showCount="perPage" @select="$evt => fetch($evt)" />
      <!-- <Pagination v-model="currentPage" :total-pages="meta?.last_page" show-icons></Pagination> -->
      <div>
        <span class="text-sm text-gray-700 mr-3 dark:text-black-400">Show</span>
        <select @change="fetch(1)" v-model="perPage"
          class="border-gray-300 bg-white rounded py-0 text-base mt-1 h-[32px] focus:ring-0 focus:outline-none dark:border-gray-600 dark:bg-black-600 dark:text-white">
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="15">15</option>
          <option :value="30">30</option>
          <option :value="50">50</option>
        </select>
      </div>
    </div>
    <div v-if="initialLoaded && isLoading" class="loading-indicator">
      <div class="spinner">
        <div class="h-2.5 bg-gray-600 rounded-full w-8/12 animate-pulse" />
      </div>
    </div>
  </div>
</template>
<script setup>
import axios from 'axios'
import { computed, onMounted, ref, watch, onUnmounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import Table from '@/components/atomic-design/atoms/Table.vue'
import Pagination from '@/components/atomic-design/atoms/Pagination.vue'
// import { Pagination } from 'flowbite-vue'

const props = defineProps({
  query: {
    type: Object,
    default: () => ({})
  },
  ajaxUrl: {
    type: String,
    required: true
  },
  identifierField: {
    type: String,
    default: 'id'
  },
  noResultMessage: {
    type: String,
    default: 'No results found'
  },
  tableClass: {
    type: String,
    default: ''
  },
})

const result = ref(null)
const loadedOnce = ref(false)
const isLoading = ref(false)
const perPage = ref(15)
const abortController = ref(null)
const emit = defineEmits(['loaded', 'initialLoaded'])
const table = ref(null)
const currentPage = ref(1)
const initialLoaded = ref(false)

const items = computed(() => {
  return result.value?.data || []
})

const meta = computed(() => {
  return result.value?.meta
})

/**
 * Fetch data from API
 *
 * @param {*} page
 */
const fetch = async (page = 1) => {
  if (abortController.value) {
    abortController.value.abort()
  }

  currentPage.value = page

  abortController.value = new AbortController()

  isLoading.value = true
  await axios
    .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/${props.ajaxUrl}`, {
      params: {
        ...props.query,
        page: page,
        per_page: perPage.value
      },
      signal: abortController.value.signal
    })
    .then(({ data }) => {
      isLoading.value = false
      result.value = data
      loadedOnce.value = true
      emit('loaded', data)

      scrollTop()

      if (!initialLoaded.value) {
        initialLoaded.value = true
        emit('initialLoaded', data)
      }
    })
}

function scrollTop() {
  if (table.value.$el.closest('.ps')) {
    table.value.$el.closest('.ps').scrollTop = 0
  }
}

onMounted(() => {
  fetch()
})

onUnmounted(() => {
  if (abortController.value) {
    abortController.value.abort()
  }
})

watch(() => props.query,
  () => {
    fetch()
  },
  { deep: true }
)

defineExpose({
  fetch
})
</script>
<style lang="scss" scoped>
.loading-indicator {
  position: absolute;
  backdrop-filter: blur(3px);
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  background-color: hsla(0, 0%, 100%, 0.3);

  .spinner {
    position: absolute;
    width: 300px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
