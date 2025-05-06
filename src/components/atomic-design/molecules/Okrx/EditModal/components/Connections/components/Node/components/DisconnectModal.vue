<template>
    <Teleport to="body">
        <div class="absolute w-full h-full z-[1001] top-0 left-0 bg-black bg-opacity-30" v-if="modal" 
        @click="hide">
            <div class="mt-[16%] ml-[40%] h-[200px] w-[500px] bg-white dark:bg-black-700 rounded-md" ref="target">
                <div class="flex items-center px-6 py-4 text-md">
                    <p class="font-semibold dark:text-white">
                            Remove Contribution
                    </p>
                    <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide"/>
                </div>
                <div class="px-6 italic text-gray-500 dark:text-black-400">
                    Disconnect the contribution of this goal from it's recipient goal which means that the recipient goal will no longer receive contribution from this goal.
                </div>
                <div class="w-full flex justify-end px-4 h-[60px] items-end">
                    <div>
                        <button class="mr-2 px-3 py-2 border border-red-500 rounded-full text-red-500" @click="remove">Remove</button>
                        <button class="px-3 py-2 border border-black rounded-full text-black dark:text-white" @click="hide">Cancel</button>
                    </div>
                   
                </div>
            </div>
        </div>
    </Teleport>
 </template>
<script setup lang="ts">
//npm
import { computed, nextTick, ref, type PropType } from 'vue';

//type
import type { Okrx } from '@/types/Okrx/Okrx';

//store
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard';
import { okrxStore } from '@/stores/okrx/okrx';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

 
 // state
 const modal = ref(false)
 const target = ref()
 
 const emits = defineEmits(['closeDisconnectModal'])
 
const form = ref(
  new Form({
    recipient_id: null,
    with_counts: ['contributors', 'recipient']
  })
)

const recipient = computed(() => {
  return okrxStore().entries.find((i:any) => i.okrx_id === props.okrx.recipient_id)
})
const unickZoom = computed(() => {
  return contributingScoreboardStore().unick_zoom
})

 // methods
 function show() {
   modal.value =true
 }
 
 function hide() {
   modal.value =false
   emits('closeDisconnectModal')
 }

 async function remove(){
   contributingScoreboardStore().busy = true
   recipient.value!.contributors_count--
   let recipientId = recipient.value?.okrx_id
   await okrxStore().updateRecipient(props.okrx.okrx_id, form.value)
   contributingScoreboardStore().busy = false
    contributingScoreboardStore().fetchHierarchy({
          eager_load: ['user.profile','okrxWaypoints', 'okrxEntries'],
          with_counts: ['contributors','recipient'],
          okrx_ids:[Number(recipientId)],
          include_parents:true
        }).then((data) => {
          chooseAndFocus(data)
        })
   
 }

function chooseAndFocus(value:any){
  nextTick(() => {
    unickZoom.value.positionNode(`#scoreboard-node-${value.okrx_id}`, 100, 200, false, true)
  })
}

ref
 
 defineExpose({
   show,
   hide
 })
 </script>