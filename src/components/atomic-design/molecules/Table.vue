<template>
  <div class="relative">
    <Table ref="table" :items="items" :identifierField="identifierField" class="border bg-white" :class="tableClass">
      <template v-slot:header>
        <slot name="header" />
      </template>
      <template v-slot:body="row">
        <slot name="body" v-bind="row" />
      </template>
    </Table>
    <div v-if="items.length === 0" class="text-center p-8 text-gray-600 text-base border bg-white">
      {{ noResultMessage }}
    </div>
    <div class="flex items-center justify-between px-5 py-2 border-x border-b bg-white">
      <p class="text-sm text-gray-600">
        <span class="text-primary">{{ meta?.total ?? 0 }}</span> found
      </p>
      <Pagination v-if="meta" v-model="currentPage" :meta="meta" :showCount="perPage" />
      <!-- <Pagination v-model="currentPage" :total-pages="meta?.last_page" show-icons></Pagination> -->
      <div>
        <span class="text-sm text-gray-700 mr-3">Show</span>
        <select
          v-model="perPage"
          class="border-gray-300 bg-white rounded py-0 text-base mt-1 h-[32px] focus:ring-0 focus:outline-none"
        >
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
    <table v-else-if="isLoading" class="absolute w-full top-0 bg-white">
      <thead class="border-b bg-[#F9FAFC]">
        <th v-for="i in 5" :key="i" class="p-5 border">
          <div class="h-2.5 bg-gray-200 rounded-full w-8/12 animate-pulse" />
        </th>
      </thead>
      <tbody>
        <tr v-for="i in 3" :key="i" class="border">
          <td v-for="i in 5" :key="i" class="border px-5 py-8">
            <div class="h-2.5 bg-gray-200 rounded-full w-9/12 animate-pulse" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import axios from 'axios'
import { computed, onMounted, ref, watch, onUnmounted } from 'vue'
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

  abortController.value = new AbortController()

  isLoading.value = true
  await axios
    .get(import.meta.env.VITE_BACKEND_URL + `/api/${props.ajaxUrl}`, {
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

watch(
  [currentPage, perPage, () => props.query],
  () => {
    fetch(currentPage.value)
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
