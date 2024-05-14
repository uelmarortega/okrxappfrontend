<template>
    <div>
        <div class="bg-blue-600  text-white rounded-md py-6 px-6">
            <h6 class="mb-2 text-base">Next Schedule: </h6>
            <div class="flex">
                <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 ">
                    <h1 class="font-weight-normal text-5xl">{{ reviewDay }}</h1>
                    <p class="text-[16px]">{{ reviewMonthYear }}</p>
                </div>
                <div class="border-l px-4">
                    <p class="text-md font-semibold">{{ nextWinWinReport.name }}</p>
                    <p>{{ tConvert(nextWinWinReport.schedule.start_time) }}</p>
                    <div class="flex">
                        <UserAvatar :user="nextWinWinReport.facilitator" :size="30"
                            class="w-8 flex items-center justify-center" />
                        <div class="flex flex-col p-2">
                            <span class="text-[15px] font-semibold">{{ nextWinWinReport.facilitator.profile.full_name
                                }}</span>
                            <span class="text-[13px]">{{ Position.extractPositionTitle(nextWinWinReport.facilitator)
                                }}</span>
                        </div>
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
    nextWinWinReport: {
        type: Object,
        required: true
    }
})

const reviewDay = computed(() => format(parseISO(props.nextWinWinReport?.schedule?.start_date), "dd"))
const reviewMonthYear = computed(() => format(parseISO(props.nextWinWinReport?.schedule?.start_date), "MMM yy"))

function tConvert(time: any) {
    // Check correct time format and split into components
    time = time.toString().match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time];
    if (time.length > 1) { // If time format correct
        time = time.slice(1);  // Remove full string match value
        time[5] = +time[0] < 12 ? 'AM' : 'PM'; // Set AM/PM
        time[0] = +time[0] % 12 || 12; // Adjust hours
        time[3] = ' '
    }
    return time.join(''); // return adjusted time or original string
}
</script>