<template>
   <div class="w-full h-full overflow-y-hidden">
    <div class="border-b flex p-3">
      <span>Parking Lot</span>
    </div>
    <div class="pt-2 h-full w-full">
      <div class="flex flex-col space-y-3 px-4" v-if="isLoading">
        <div class="h-2 bg-slate-300 rounded"></div>
        <div class="grid grid-cols-3 gap-4">
          <div class="h-2 bg-slate-300 rounded col-span-2"></div>
          <div class="h-2 bg-slate-200 rounded col-span-1"></div>
        </div>
        <div class="h-2 bg-slate-300 rounded"></div>
      </div>
      <div v-else class="h-full w-full">
        <div  class="min-h-[50px]">
          <Spinner class="float-right mr-2" v-if="busy"/>
          <Draggable class="relative min-h-[50px] px-2" :list="okrxs" @sorted="handleSorted" :group="'parked-okrx'" handleButtonTop="5px" handle=".handle"
            identifier-field="okrx_id" @added="addToParked" @removed="removedToParked">
            <template v-slot:body="{ item }">
              <OkrxVue :okrx="item"/>
            </template>
          </Draggable>
        </div>
        <div v-if="okrxs.length === 0"  class="flex flex-col h-3/4 w-full items-center justify-center">
          <img class="mr-2" src="@/assets/images/icons/parked-idea.svg"/>
            <div class="text-[14px] my-3">No Parked Ideas</div>
            <div class="text-sm text-gray-500 w-full flex text-center">
                Putting your ideas in the Parking Lot means you can comeback anytime later, and put it to use.
            </div>
        </div>
      </div>
    </div>
   </div>
      
</template>
<script setup lang="ts">
//npm 
import { ref, computed, watch,onMounted, type PropType } from 'vue';
import { Spinner } from 'flowbite-vue'
// common components
import Draggable from './components/Draggable.vue'
import OkrxVue from './components/Okrx/index.vue'
//type
import type { Okrx } from '@/types/Okrx/Okrx'
//enu
import Status from '@/enum/modules/okrx/Status'
//store
import {okrxStore} from '@/stores/okrx/okrx'
//composable
import useOkrxSort from '@/composables/utils/Okrx/useOkrxSort'

const props = defineProps({
    okrxableId: {
    type: Number,
    required: true
    },
    okrxableType: {
      type: String,
      required: true
    },
    mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user' | 'xfactor' | "parked-okrx">,
    default: 'okrx'
  },
  })

const isLoading = ref(false)
const busy = ref(false)
const abortController: any = ref(null)
const isSorting = ref(false)
const form = ref(
  new Form({
    okrxable_type: null,
  })
)

const okrxs = computed(() =>
  okrxStore()
    .entries.filter((entry: Okrx) => {
      let match = entry.okrxable_id === props.okrxableId &&
        entry.okrxable_type === props.okrxableType+'-parked'

        match = match && entry.status === Status.Draft

      return match
    })
    .sort((a: any, b: any) => a.order - b.order)
)

<<<<<<< HEAD
=======

>>>>>>> feature/OKRX_Scoreboard_Macro
function fetch() {
  isLoading.value = true
  okrxStore()
    .get({
      params: {
        okrxable_id: props.okrxableId,
        okrxable_type: props.okrxableType+'-parked',
        not_paginated: true,
      },
      abort_controller: abortController.value,
      use_fetch_history: true
    })
    .then(() => {
      isLoading.value = false
    })
}

// function
async function handleSorted(data: Array<any>) {
  isSorting.value = true
  await useOkrxSort().sort(data, props.okrxableId, props.okrxableType)
  isSorting.value = false
}

<<<<<<< HEAD
// computed
const sortGroup = computed(() => {
  switch (props.mode) {
    case 'okrx':
      return 'okr'
    case 'okrx-display-team':
      return { name: 'okrx-display-team', pull: 'clone', put: false }
    case 'okrx-display-user':
      return { name: 'okrx-display-user', pull: 'clone', put: false }
    default:
      return
  }
})

function addToParked(event:any){
  busy.value = true
  form.value.okrxable_type = props.okrxableType+'-parked'
  okrxStore().patch(event.element.okrx_id,form.value).then(() => {
    busy.value = false
  })
}

=======
function addToParked(event:any){
  busy.value = true
  if(event.element.status === Status.Draft){
    let xfactors = okrxStore().entries.filter((entry: Okrx) => entry.parent_id === event.element.okrx_id)
    form.value.okrxable_type = props.okrxableType+'-parked'
    okrxStore().patch(event.element.okrx_id,form.value).then(() => {

      xfactors.forEach((xfactor: Okrx) => {
        form.value.okrxable_type = xfactor.okrxable_type+'-parked'
        okrxStore().patch(xfactor.okrx_id,form.value)
      })
      busy.value = false
    })
  }
  
}

function removedToParked(event:any){
  busy.value = true
  if(event.element.status === Status.Draft){
    form.value.okrxable_id = props.okrxableId
    form.value.okrxable_type = props.okrxableType
    okrxStore().patch(event.element.okrx_id,form.value).then(() => {
      busy.value = false
    })
  }
}


>>>>>>> feature/OKRX_Scoreboard_Macro

watch(() => [props.okrxableId, props.okrxableType], () => {
  fetch()
})

onMounted(() => {
  fetch()
})

</script>