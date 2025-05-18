<template>
    <div class="bg-white border-r border-l flex flex-col h-full on-top dark:border-r-gray-600 dark:border-l-gray-600 dark:bg-black-700">
        <div class="border-b flex items-center justify-between pr-2 dark:border-b-gray-600">
            <div class="py-2 px-3 dark:text-white">
                Tree View
            </div>
            <div @click="$emit('closeTreeView')" class="dark:text-black-400 dark:hover:text-white">
                <Fa :icon="['fal', 'times']"  />
            </div>
        </div>
        <div class="py-2 px-3">
            <ButtonGroup v-model="scope" :options="scopeFilter" size="sm" class="mr-3" />
        </div>
        <div ref="scrollbar"  class="grow-1 relative overflow-y-auto  h-[90%] px-4 pt-4">
           <Industry class="mb-2" v-for="industry in industries" :key="industry.industry_id" :industry="industry" />
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, ref, watch } from 'vue';
import { useInfiniteScroll } from '@vueuse/core'
//atomic component
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
//store
import {industryStore} from '@/stores/organization/industry'
import {okrxTemplateStore} from '@/stores/okrx/okrx_template'
//related component
import Industry from './components/Industry/index.vue'

const props = defineProps({
    treeView: {
        type: Boolean,
        required: true
    }
})

const scope = ref('all')
const isLoaded = ref(false)
const scopeFilter = [
  { label: 'All', value: 'all' },
  { label: 'Organization', value: 'organization' },
]

const scrollbar = ref<HTMLElement | null>(null)
const meta: any = ref({})
const abortController: any = ref(null)

const queryParams = ref({
    order_by:  'primary_name',
})

const industries = computed(() => {
  return industryStore().entries.sort((a, b) => a.primary_name.localeCompare(b.primary_name))
})

defineEmits(['closeTreeView'])

useInfiniteScroll(
  scrollbar,
  () => {
    if (isLoaded.value && (meta.value.current_page && meta.value.current_page < meta.value.last_page)) {
      fetch(meta.value.current_page + 1)
    }
  },
  { distance: 10 }
)


function fetch(page?:any) {
  isLoaded.value = false
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  industryStore()
    .get({
      params: {
        ...queryParams.value,
        page
      },
      abort_controller: abortController.value
    })
    .then((data) => {
      if(!meta.value.current_page){
            meta.value = data.meta
        }else{
            meta.value.current_page++
        }
     
      isLoaded.value = true
    })
}

watch(() => props.treeView, (newValue) => {
    if(newValue && industries.value.length === 0){
        fetch()
    }
})

watch(() => scope.value, (newValue) => {
    okrxTemplateStore().template_scope = newValue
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