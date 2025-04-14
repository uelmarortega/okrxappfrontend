<template>
    <div class="relative">
        <div class="flex py-[2px] items-center">
            <div class="mr-3 expand-btn-container">
                <button class="border py-[-2px] px-1 rounded text-sm dark:border-gray-600 dark:text-white" :class="{'px-[5px]':isExpanded}" @click="expand">
                    {{isExpanded ? '-' : '+'}}
                </button>
            </div>
            <div class="ml-3 flex items-center">
                <Checkbox
                    v-model="checked"
                    :value="true"
                    :label="''"
                    />
                <span class="ml-3 text-[14px] dark:text-black-400">{{ industry.primary_name }}</span>
            </div>
        </div>  
        <div class="job-family-list" v-if="isExpanded">
            <div class="py-1 item" :class="index == jobFamilies.length - 1 ? 'last-child' : ''" v-for="(job_family, index) in jobFamilies" :key="index">
                <JobFamily :job-family="job_family" :industry="industry" />
              </div>
        </div>  
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted, computed, watch } from 'vue';
import { Checkbox } from 'flowbite-vue'
//type
import type { Industry } from '@/types/Industry/Industry'
//related components
import JobFamily from './components/JobFamily/index.vue';
//store
import { jobFamilyStore } from '@/stores/organization/job_family'
import { okrxTemplateStore } from '@/stores/okrx/okrx_template';


const props = defineProps({
  industry: {
    type: Object as PropType<Industry>,
    required: true
  }
})

const isExpanded = ref(false)
const checked = ref(false)
const jobFamilies = computed(() => {
    return jobFamilyStore().entries.sort((a, b) => a.name.localeCompare(b.name))
})
function expand(){
    isExpanded.value = !isExpanded.value

}

function fetch(){
     jobFamilyStore().get({
        params: {
            not_paginated: true,
        }
     })
}

onMounted(() => {
    if(jobFamilies.value.length === 0){
        fetch()
    }
})

watch(() => checked.value, (newValue) => {
    if(newValue){
        okrxTemplateStore().industryIds.push(props.industry.industry_id)
    }else{
        okrxTemplateStore().industryIds = okrxTemplateStore().industryIds.filter((id) => id !== props.industry.industry_id)
    }
})
</script>
<style lang="scss" scoped>
.job-family-list {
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
        z-index: 1;
    }
    
    &::before {
        content: "";
        position: absolute;
        border-left: 1px dashed #cdcdcd;
        top: 3px;
        left: 8px;
    }

    &::after {
        content: "";
        position: absolute;
        border-bottom: 1px dashed #cdcdcd;
        width: 19px;
        left: 20px;
        top: 11px;
    }
}
</style>