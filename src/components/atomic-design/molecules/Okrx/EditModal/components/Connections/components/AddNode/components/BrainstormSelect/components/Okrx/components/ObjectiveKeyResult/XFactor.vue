<template>
  <div class="relative pl-[15px] pt-2">
    <div class="p-2 border dark:border-gray-600 rounded relative x-factor-card-before">
        <Radio v-if="isSelectable" v-model="form.recipient_id" :value="String(okrx.okrx_id)">
            <div class="bg-white dark:bg-black-800 rounded border border-gray-300 dark:border-gray-600 w-[92%]">
                <div class="p-1 flex">
                  <div>
                    <XFactorIcon v-tippy="'XFactor'" class="w-[20px]" />
                  </div>
    
                  <div class="ml-2 text-sm whitespace-nowrap overflow-hidden text-ellipsis table-cell dark:text-black-400">{{ okrx.xfactor_statement ?? okrx.objective_statement }}</div>
                </div>
            </div>
        </Radio>
        <div v-else class="flex">
            <div v-if="isNotRecipientXfactor">
              <Fa :icon="['fal', 'link']" v-tippy="okrxStore().isKpi(okrx) ? 'Contributing to another KPI.' : 'Contributing to another scoreboard.'"/>
            </div>
            <div  class="p-1 flex">
              <div>
                <XFactorIcon v-tippy="'XFactor'" class="w-[20px]" />
              </div>
              <div class="ml-2 text-sm">{{ okrx.xfactor_statement ?? okrx.objective_statement }}</div>
            </div>
        </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, watch } from 'vue'
import { Radio } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
    
// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
  
//store
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard' 
import { okrxStore } from '@/stores/okrx/okrx'
  
const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  recipientScoreboard:{
    type: Object,
    required: true
  },
  isRecipient:{
    type: Boolean,
    default: false
  },
  form: {
    type: Object,
    required: true
  },
})

const emits = defineEmits(['selectedXfactor'])

// computed
const selectedScoreboard = computed(() => {
  return contributingScoreboardStore().selected_scoreboard
})

const isNotRecipientXfactor = computed(()=>{
  return props.okrx.recipient_id && props.okrx.recipient_id !== selectedScoreboard.value.okrx_id
})
  
const isSelectable = computed(() => {
  var is_selectable = props.okrx.okrx_id != selectedScoreboard.value.okrx_id
  
  if(!props.isRecipient){
    is_selectable = is_selectable && !props.okrx.recipient_id
  }

  if(selectedScoreboard.value.scoreboard_type === 'lead'){
    is_selectable = is_selectable && props.okrx.scoreboard_type !== 'lag'
  }
  
  return is_selectable
})

watch(
  () => props.form.recipient_id,
  () => {
    if (!props.isRecipient) {
        var scoreboard = okrxStore().entries.find((i:any) => {
          return i.okrx_id === Number(props.form.recipient_id)
        })
      emits('selectedXfactor', scoreboard)
    }
  }
)
</script>
<style scoped>
.x-factor-before::before{
    content: '';
    left: 0px;
    position: absolute;
    height: 100%;
    width: 1px;
    background: #d1d3e2;
  }
  
.dark .x-factor-before::before{
  background: #787E95;
}

.x-factor-card-before::before{
    position: absolute;
    content: '';
    right: 100%;
    top: 50%;
    transform: translateY(-50%);
    height: 1px;
    width: 15px;
    background: #d1d3e2;
}

.last-child::before{
    height: calc((100% - 0.5rem) / 2);
}
</style>