<template>
    <div  ref="scrollbar"  class="grow-1 relative overflow-y-auto h-full">
        <Brainstorm :okrxs="item"/>
    </div>
    <div class="flex flex-col space-y-3" v-if="isLoaded">
          <div class="h-2 bg-slate-300 rounded dark:bg-black-700"></div>
          <div class="grid grid-cols-3 gap-4">
            <div class="h-2 bg-slate-300 rounded col-span-2 dark:bg-gray-700"></div>
            <div class="h-2 bg-slate-200 rounded col-span-1 dark:bg-gray-700"></div>
          </div>
      <div class="h-2 bg-slate-300 rounded dark:bg-black-700"></div>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref,onMounted, watch } from 'vue';
import { useInfiniteScroll } from '@vueuse/core'
//store 
import { okrxStore } from '@/stores/okrx/okrx'
//related components
import Brainstorm from './components/Brainstorm/index.vue'

const props = defineProps({
    search: {
        type: String,
        required: true
    }
})

const query = ref({
    search: '',
    industry_ids: [],
    position_ids:[],
    template_scope: '',
})

const scrollbar = ref<HTMLElement | null>(null)
const meta: any = ref({})
const abortController: any = ref(null)
const item:any = ref([])
const isLoaded = ref(false)

useInfiniteScroll(
  scrollbar,
  () => {
    if(meta.value.current_page < meta.value.last_page){
      fetch(meta.value.current_page + 1)
    }
  },
  { distance: 10 }
)


function fetch(page?:any) {
    isLoaded.value = false
    okrxStore().get({
        params:{
        ...query.value,
        okrxable_type: 'okrx_template',
        eager_loads: ['children'],
        page
    },
    abort_controller: abortController.value
}).then((data) => {
        if(!meta.value.current_page){
            meta.value = data.meta
            item.value = data.data
        }else{
            item.value = [...item.value,...data.data]
            meta.value.current_page++
        }
   
    })
}

onMounted(() => {
    fetch()
})

watch(() => props.search, (value) => {
    query.value.search = value
    fetch()
})
</script>
<style lang="scss" scoped>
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