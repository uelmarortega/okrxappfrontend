<template>
    <div class="h-full relative z-0 overflow-y-hidden" >
        <div class="border-b flex h-10 w-full items-center p-3">
            <Fa :icon="['fal', 'comment']" class="mr-2 text-gray-700"/>
            <span class="text-gray-700">Comments</span>
        </div>
        <div>
            <CustomScrollbar class="!absolute w-full pr-[5px] border-gray-300 pb-10">
                <div v-if="!isLoading">
                  <div v-if="okrxs.length > 0">
                    <Okrx v-for="okrx in okrxs" :key="okrx.okrx_id" :okrx="okrx" class="pb-3 px-2 hover:bg-gray-100 pt-3"  @openChats="handleOpenChats"/>
                  </div>
                  <div v-else class="flex py-5 w-full justify-center">
                    <span class="text-gray-500">No Item</span>
                  </div>
                </div>
                <div v-else class="animate-pulse flex space-x-4">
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
    
            </CustomScrollbar>
        </div>

    </div>
</template>
<script setup lang="ts">
//  npm dependencies
import { computed, ref } from 'vue'
// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'
import Okrx from './components/Okrx/index.vue'
//store
import { okrxStore } from '@/stores/okrx/okrx'

//enum
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
    okrxableId: {
    type: [String, Number],
    required: true
    },
    okrxableType: {
      type: String,
      required: true
    },
  })

const emits = defineEmits(['openChats'])
const isLoading = ref(false)
const okrxs = computed(() =>
  okrxStore()
    .entries.filter((entry: any) => {
      let match = entry.okrxable_id === props.okrxableId &&
        entry.okrxable_type === props.okrxableType

        match = match && entry.status !== Status.Retired

      return match
    })
    .sort((a: any, b: any) => a.order - b.order)
)


function handleOpenChats(okrxId: string | number) {
  emits('openChats', okrxId)
  console.log(okrxId + ' opened')

}


</script>