<template>
    <div class="mt-7 mb-[60px]">
        <h6 class="mb-1">Next WIN:WIN Schedule</h6>
        <div class="bg-blue-600 flex h-[150px] text-white rounded-sm py-6 px-10">
            <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 ">
                <h1 class="font-weight-normal text-5xl">{{reviewDay}}</h1>
                <p class="text-[16px]">{{ reviewMonthYear }}</p>
            </div>
            <div class="border-l px-4">
                <p class="text-md font-semibold">{{ nextWinWinReport.name }}</p>
                <p>{{ nextWinWinReport.start_time }}</p>
                <div class="flex" >
                    <UserAvatar :user="nextWinWinReport.facilitator" :size="30"  class="w-8 flex items-center justify-center"/>
                    <div class="flex flex-col p-2">
                        <span class="text-[15px] font-semibold">{{ nextWinWinReport.facilitator.profile.full_name }}</span>
                        <span class="text-[13px]">{{ Position.extractPositionTitle(nextWinWinReport.facilitator) }}</span>
                    </div> 
                </div>
            </div>
          
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed } from 'vue';
import { format, parseISO } from "date-fns";

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Position from '@/lib/Position'


const props = defineProps({
    nextWinWinReport:{
        type: Object,
        required:true
    }
})

const reviewDay = computed(() =>  format(parseISO(props.nextWinWinReport?.review_date), "dd"))
const reviewMonthYear = computed(() =>  format(parseISO(props.nextWinWinReport?.review_date), "MMM yy"))
</script>