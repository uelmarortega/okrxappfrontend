<template>
    <div class="relative">
        <div class="flex py-[2px]">
            <div class="expand-btn-container">
                <button class="border py-[-2px] px-1 rounded text-sm" :class="{'px-[5px]':isExpanded}" @click="expand">
                    {{isExpanded ? '-' : '+'}}
                </button>
            </div>
            <div class="flex ml-4">
                <Checkbox
                    v-model="checked"
                    :value="true"
                    :label="''"
                    />
                <span class="ml-3 text-[14px]">{{ jobFamily.name }}</span>
            </div>
        </div>    
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, watch } from 'vue';
import { Checkbox } from 'flowbite-vue'
//store
import { okrxTemplateStore } from '@/stores/okrx/okrx_template';

const props = defineProps({
    jobFamily: {
    type: Object ,
    required: true
  }
})

const isExpanded = ref(false)
const checked = ref(false)

function expand(){
    isExpanded.value = !isExpanded.value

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