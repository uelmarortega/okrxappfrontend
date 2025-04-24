<template>
  <div class="relative">
      <div class="flex py-[2px] items-center">
          <div class="expand-btn-container">
              <button class="border py-[-2px] px-1 rounded text-sm dark:border-gray-600 dark:text-white" :class="{'px-[5px]':isExpanded}" @click="expand">
                  {{isExpanded ? '-' : '+'}}
              </button>
          </div>
          <div class="flex ml-5">
              <Checkbox
                  v-model="checked"
                  :value="true"
                  :label="''"
                  />
              <span class="ml-3 text-[14px] dark:text-black-400">{{ jobFamily.name }}</span>
          </div>
      </div>    
      <div class="positions-list" v-if="isExpanded">
        <div class="py-1 item" :class="index == positions.length - 1 ? 'last-child' : ''" v-for="(position, index) in positions" :key="index">
                <PositionVue :position="position"  />
              </div>
        </div>  
  </div>
</template>
<script setup lang="ts">
//npm
import {ref, watch, type PropType } from 'vue';
import { Checkbox } from 'flowbite-vue'
//store
import { okrxTemplateStore } from '@/stores/okrx/okrx_template';
import { positionStore } from '@/stores/organization/position';
//related components
import PositionVue from './components/Position.vue';
//type
import type { JobFamily } from '@/types/JobFamily/JobFamily';
import type { Industry } from '@/types/Industry/Industry';
import type { Position } from '@/types/Position/Position';

const props = defineProps({
  jobFamily: {
    type: Object as PropType<JobFamily>,
    required: true
  },
  industry: {
    type: Object as PropType<Industry>,
    required: true
  }
})

const isExpanded = ref(false)
const checked = ref(false)
const isLoaded = ref(false)
const meta: any = ref({})
const abortController: any = ref(null)
const positions = ref<Position[]>([])

function expand(){
  isExpanded.value = !isExpanded.value
  if(isExpanded.value && !isLoaded.value){
      fetch()
  }

}

function fetch(page?:any) {
  isLoaded.value = false
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  positionStore()
    .get({
      params: {
        job_family_id: props.jobFamily.job_family_id,
        industry_id:props.industry.industry_id,
        page
      },
      abort_controller: abortController.value
    })
    .then((data) => {
      if(!meta.value.current_page){
            meta.value = data.meta
            positions.value = data.data
            positions.value.sort((a, b) => a.title.localeCompare(b.title))
        }else{
            meta.value.current_page++
            positions.value = [...positions.value, ...data.data]
            positions.value.sort((a, b) => a.title.localeCompare(b.title))
        }
     
      isLoaded.value = true
    })
}

watch(() => checked.value, (newValue) => {
  if(newValue){
      okrxTemplateStore().jobFamilyIds.push(props.jobFamily.job_family_id)
  }else{
      okrxTemplateStore().jobFamilyIds = okrxTemplateStore().jobFamilyIds.filter((id) => id !== props.jobFamily.job_family_id)
  }
})


</script>
<style lang="scss" scoped>
.positions-list {
  position: relative;
  .item {
      position: relative;
      padding-left: 35px;
      &::before {
          content: '';
          position: absolute;
          height: 100%;
          border-left: 1px dashed #cdcdcd;
          top: 0px;
          left: 8px;
      }

      &::after {
          content: '';
          position: absolute;
          width:25px;
          border-bottom: 1px dashed #cdcdcd;
          top: 15px;
          left: 8px;
      }

      &.last-child {
          &::before {
              height: 15px;
          }
      }
  }
}

.expand-btn-container {
  position: relative;
  .btn {
      position: relative;
      line-height: 0px;
      width: 18px;
      height: 18px;
      background: white;
  }

  &::before {
      content: "";
      position: absolute;
      border-bottom: 1px dashed #cdcdcd;
      width: 20px;
      left: 15px;
      top: 11px;
  }
}
</style>