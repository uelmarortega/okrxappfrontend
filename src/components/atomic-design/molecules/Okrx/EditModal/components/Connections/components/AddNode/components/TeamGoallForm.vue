<template>
  <div>
    <div class="border-b dark:border-gray-600 p-3">
      <label class="mb-1 text-gray-600">Select Huddle</label>
      <HuddleSearchSelect ref="huddleSelect" id="client" @selectedItem="handleSelectedItem"
        @clearItem="removeSelectedItem" useSlot>
        <template v-slot:default="item">
          <div class="block space-y-1">
            <p>{{ item.name }}<span class="text-gray-400 text-sm italic"> ({{ item.team_name }})</span></p>
          </div>
        </template>
      </HuddleSearchSelect>
    </div>
    <div v-if="currentHuddle" class="p-3">
      <label class="text-gray-600">Select from {{ currentHuddle.name }}'s {{ okrxStore().isKpi(props.okrx) ? 'KPI' : 'Scoreboard' }}</label>
      <BrainstormSelect ref="huddleBrainstorm" :okrxable-id="currentHuddle.huddle_id" :okrxable-type="okrxableType" class="mt-4"
        :form="form" :isRecipient="isRecipient" :okrx="okrx"  @selected="selectedOkrxFinal"/>
    </div>
    <div v-else class="p-3 text-muted text-center">
      <div class="p-2 border-dashed rounded bg-light dark:bg-gray-800 dark:text-white">
        Please select a huddle
      </div>
    </div>
  </div>
</template> 
<script setup lang="ts">
//npm dependencies
import { computed, ref , type PropType} from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
  
//common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import BrainstormSelect from './BrainstormSelect/index.vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'
  
const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  isRecipient:{
     type:Boolean,
     default:false
    },
})

const emits = defineEmits(['selected'])
const currentHuddle: any = ref(null)

const okrxableType = computed(() => {
  if (okrxStore().isKpi(props.okrx)) {
    return 'huddle-kpi'
  } else {
    return 'huddle'
  }
})

function handleSelectedItem(data: any) {
  currentHuddle.value = data
}
  
function removeSelectedItem() {
  currentHuddle.value = null
}

function selectedOkrxFinal(value:any){
  emits('selected', value)
}  
</script>