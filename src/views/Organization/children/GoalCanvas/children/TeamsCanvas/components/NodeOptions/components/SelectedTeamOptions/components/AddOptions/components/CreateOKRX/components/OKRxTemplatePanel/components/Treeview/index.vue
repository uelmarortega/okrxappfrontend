<template>
    <div class="bg-white border-r border-l flex flex-col h-full on-top dark:border-r-gray-600 dark:border-l-gray-600 dark:bg-black-700">
        <div class="border-b flex items-center justify-between pr-2 dark:border-b-gray-600">
            <div class="py-2 px-3 dark:text-white">
              Tree View
          </div>
        </div>
        <div class="py-2 px-3">
            <ButtonGroup v-model="status" :options="statusFilter" size="sm" class="mr-3" />
        </div>
        <div ref="scrollbar"  class="grow-1 relative overflow-y-auto  h-[90%]">
           <Industry class="mb-2" v-for="industry in industries" :key="industry.industry_id" :industry="industry" />
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, ref, onMounted } from 'vue';
import { useInfiniteScroll } from '@vueuse/core'
//atomic component
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
//store
import {industryStore} from '@/stores/organization/industry'
//related component
import Industry from './components/Industry/index.vue'

const status = ref('all')
const isLoaded = ref(false)

const statusFilter = [
  { label: 'All', value: 'all' },
  { label: 'Organization', value: 'organization' },
]

const scrollbar = ref<HTMLElement | null>(null)
const meta: any = ref({})
const abortController: any = ref(null)

const queryParams = ref({})

const industries = computed(() => {
  return industryStore().entries
})

useInfiniteScroll(
  scrollbar,
  () => {
    if (isLoaded.value) {
      fetch()
    }
  },
  { distance: 10 }
)


function fetch() {


  isLoaded.value = false
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  industryStore()
    .get({
      params: {
        ...queryParams.value,
        page: meta.value.current_page + 1
      },
      abort_controller: abortController.value
    })
    .then((data) => {
      meta.value = data.meta
      isLoaded.value = true
    })
}

onMounted(() => {
    fetch()
})

</script>
<style lang="scss" scoped>
.on-top{
    z-index: 9999;
}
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