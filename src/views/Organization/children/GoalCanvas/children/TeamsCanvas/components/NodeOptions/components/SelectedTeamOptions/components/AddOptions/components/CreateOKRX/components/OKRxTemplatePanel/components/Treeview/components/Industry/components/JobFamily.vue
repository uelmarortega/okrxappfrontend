<template>
    <div class="relative">
        <div class="flex items-center">
            <div class="expand-btn-container">
                <button class="border py-[-2px] px-1 rounded text-sm dark:border-gray-600 dark:text-white" :class="{'px-[5px]':isExpanded}" @click="expand">
                    {{isExpanded ? '-' : '+'}}
                </button>
            </div>
            <div class="ml-4">
                <Checkbox
                    v-model="checked"
                    :value="true"
                    :label="jobFamily.name"
                    />
            </div>
        </div>    
    </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';
import { Checkbox } from 'flowbite-vue'




defineProps({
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