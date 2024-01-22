<template>
   <div :id="`add-contributor-${okrx.okrx_id}`" class="dont-drag node relative border shadow flex flex-col mb-3 p-1 rounded">
      <div class="node-header border-b flex">
        <div class="p-2">
            Add {{ isRecipient ? 'Recipient' : 'Contributing' }} Scoreboard
        </div>
        <div class="ml-auto px-[2px]">
            <button @click="cancel">
                <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
            </button>
        </div>
      </div>
      <div class="flex w-full p-2">
        <div class="flex justify-center w-full">
          <ButtonGroup v-model="initialSelection" :options="selections" size="sm" class="w-[120px] h-[30px]" />
        </div>
      </div>
      <div class="p-3">
        <IndividualGoalForm v-if="initialSelection == 'individual'" :form="form" :isRecipient="isRecipient" :okrx="okrx" @selected="setLocalSelectScoreboard"/>
        <TeamGoalForm v-else-if="initialSelection == 'team'" :form="form" :isRecipient="isRecipient" :okrx="okrx" @selected="setLocalSelectScoreboard"/>
      </div>
      <div class="p-3 flex">
        <div class="ml-auto">
            <Button :disabled="isDisableSubmitButton" class="bg-white border border-blue-700 ">
              <Spinner v-if="form.busy" class="inline mr-2" />
             <span class="text-blue-700" :class="{' hover:text-white':!isDisableSubmitButton}" @click="sumbit"> Confirm</span>
            </Button>
        </div>
      </div>
   </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, nextTick, computed} from 'vue';
import { Button, Spinner } from 'flowbite-vue'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import IndividualGoalForm from './components/IndividualGoalForm.vue'
import TeamGoalForm from './components/TeamGoallForm.vue'
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard';
import { okrxStore } from '@/stores/okrx/okrx';


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  isRecipient:{
     type:Boolean,
     default:false
  }
})
const form = ref(
  new Form({
    recipient_id: null,
    with_counts: ['contributors', 'recipient']
  })
)

const initialSelection = ref('team')
const localSelectedscoreboard = ref(null)

const selectedscoreboard = computed(() => {
  return contributingScoreboardStore().selected_scoreboard
})

const isDisableSubmitButton = computed(() => {
  return form.value.recipient_id === null || localSelectedscoreboard.value === null
})

const unickZoom = computed(() => {
  return contributingScoreboardStore().unick_zoom
})
const selections = [
  { label: 'Team', value: 'team' },
  { label: 'Individual', value: 'individual' },
]

function cancel(){
  contributingScoreboardStore().adding_contributor = null
  contributingScoreboardStore().adding_recipient = null

  nextTick(() => {
    contributingScoreboardStore().unick_zoom.toCenter(`#scoreboard-node-${selectedscoreboard.value.okrx_id}`)
    contributingScoreboardStore().unick_zoom.highlight()
  })
}

function sumbit(){
  var scoreboard = !props.isRecipient ? localSelectedscoreboard.value : props.okrx
  if(!props.isRecipient){
    form.value.recipient_id = props.okrx.okrx_id
  }
   contributingScoreboardStore().busy = true
   okrxStore().patch(Number(scoreboard?.okrx_id), form.value).then((data:any) => {
      
      contributingScoreboardStore().adding_contributor = null
      setTimeout(() => {
        refreshContributingScoreboardValues(data)
      }, 1000);
      
      if(props.isRecipient){
        nextTick(() => {
              contributingScoreboardStore().selected_scoreboard = localSelectedscoreboard.value
              unickZoom.value.toCenter(`#scoreboard-node-${data.recipient_id}`, false, 100)
              unickZoom.value.highlight()
            })
      }else{
        contributingScoreboardStore().canvas_starting_point.contributors_count++
        nextTick(() => {
          contributingScoreboardStore().selected_scoreboard = data
          unickZoom.value.toCenter(`#scoreboard-node-${data.okrx_id}`, false, 100)
          unickZoom.value.highlight()
        })
      }

      contributingScoreboardStore().adding_contributor = null
      contributingScoreboardStore().adding_recipient = null
      contributingScoreboardStore().busy = false
   })

}

function setLocalSelectScoreboard(okrx: any){
  localSelectedscoreboard.value = okrx
}

function refreshContributingScoreboardValues(value:any){
  contributingScoreboardStore().fetchHierarchy({
          eager_load: ['user.profile','okrxWaypoints', 'okrxEntries'],
          with_counts: ['contributors','recipient'],
          okrx_ids:[Number(form.value.recipient_id)],
          include_parents:true
        }).then(() => {
   
            contributingScoreboardStore().canvas_starting_point = okrxStore().entries.find((i:any) => i.okrx_id === Number(value.recipient_id))
            contributingScoreboardStore().canvas_starting_point['expanded'] = true
            nextTick(() => {
              contributingScoreboardStore().selected_scoreboard = localSelectedscoreboard.value
              unickZoom.value.toCenter(`#scoreboard-node-${value.recipient_id}`, false, 100)
              unickZoom.value.highlight()
            })
        })

}
</script>
<style scoped>

.node {
    width: 400px!important;
    background: white;
    overflow: auto;
}

.highlight-connection {
    border: 1px solid blue;
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
}


</style>
