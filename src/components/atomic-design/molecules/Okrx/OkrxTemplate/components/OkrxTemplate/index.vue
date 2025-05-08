<template>
    <div  ref="scrollbar"  class="grow-1 relative overflow-y-auto h-full">
        <Brainstorm :okrxs="item"  :okrxableId="okrxableId" :okrxableType="okrxableType"/>
        <div class="flex flex-col space-y-3 px-4" v-if="isLoaded">
          <div class="h-2 bg-slate-300 rounded dark:bg-black-700"></div>
          <div class="grid grid-cols-3 gap-4">
            <div class="h-2 bg-slate-300 rounded col-span-2 dark:bg-gray-700"></div>
            <div class="h-2 bg-slate-200 rounded col-span-1 dark:bg-gray-700"></div>
          </div>
          <div class="h-2 bg-slate-300 rounded dark:bg-black-700"></div>
        </div>
    </div>

</template>
<script setup lang="ts">
//npm
import { ref,onMounted, watch, computed } from 'vue';
import { useInfiniteScroll } from '@vueuse/core'
//store 
import { okrxTemplateStore } from '@/stores/okrx/okrx_template';
//related components
import Brainstorm from './components/Brainstorm/index.vue'

const props = defineProps({
    search: {
        type: String,
        required: true
    },
    okrxableId: {
      type: [String, Number],
      required: true
    },
    okrxableType: {
      type: String,
      required: true
    },
})


const scrollbar = ref<HTMLElement | null>(null)
const meta: any = ref({})
const abortController: any = ref(null)
const item:any = ref([])
const isLoaded = ref(false)

const templateScope = computed(() => {
    return okrxTemplateStore().template_scope
})

const selectedIndustry = computed(() => {
    return okrxTemplateStore().industryIds
})

const selectedJobFamily = computed(() => {
    return okrxTemplateStore().jobFamilyIds
})

const selectedPosition = computed(() => {
    return okrxTemplateStore().positionIds
})

const query = computed(() => {
    return {
      industry_ids: selectedIndustry.value,
      job_family_ids: selectedJobFamily.value,
      position_ids: selectedPosition.value,
      template_scope: templateScope.value,
    }
})

useInfiniteScroll(
  scrollbar,
  () => {
    if(meta.value.current_page && meta.value.current_page < meta.value.last_page){
      fetch(meta.value.current_page+1)
    }
  },
  { distance: 10 }
)


function fetch(page?:any) {
    isLoaded.value = true
    okrxTemplateStore().fetchTemplate({
        params:{
          ...query.value,
          search:props.search,
          okrxable_type: 'okrx_template',
          type:'okr',
          eager_loads: ['xfactors',],
          page
      },
    abort_controller: abortController.value
  }).then((data:any) => {
          if(!meta.value.current_page){
              meta.value = data.meta
              item.value = data.data
          }else{
              item.value = [...item.value,...data.data]
              meta.value.current_page++
          }

          isLoaded.value = false
    })
}

onMounted(() => {
    fetch()
})

watch(() => [props.search, query.value], () => {
    item.value = []
    fetch()
}, {deep:true})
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