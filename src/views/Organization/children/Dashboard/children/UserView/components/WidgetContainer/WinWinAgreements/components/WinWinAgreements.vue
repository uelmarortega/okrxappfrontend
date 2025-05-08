<template>
    <div>
        <div class="bg-blue-600  text-white rounded-md py-6 px-6 dark:bg-black-900">
            <h6 class="mb-2 text-base">Next Schedule: </h6>
            <div class="flex">
                <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3">
                    <h1 class="font-weight-normal text-5xl">{{ reviewDay }}</h1>
                    <p class="text-[16px]">{{ reviewMonthYear }}</p>
                </div>
                <div class="border-l px-4 dark:border-l-gray-600">
                    <p class="text-md font-semibold">{{ nextWinWinReport.name }}</p>
                    <p>{{ tConvert(nextWinWinReport.schedule.start_time) }}</p>
                    <div class="w-full flex items-center mt-1">
                        <UserAvatar :user="nextWinWinReport.facilitator" />
                        <div class="font-medium grow text-ellipsis whitespace-nowrap overflow-hidden ml-2"
                            v-tippy="{ content: `${nextWinWinReport.facilitator.profile.full_name}`, placement: 'top' }">
                            {{ nextWinWinReport.facilitator.profile.full_name }}
                            <div class="grow text-[.7rem] relative text-ellipsis whitespace-nowrap overflow-hidden"
                                v-tippy="{ content: `${Position.extractPositionTitle(nextWinWinReport.facilitator) || 'Unassigned'}`, placement: 'top' }">
                                {{ Position.extractPositionTitle(nextWinWinReport.facilitator) || 'Unassigned' }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="text-right mt-2">
                <RouterLink
                    :to="{ name: 'win_win_report.huddle_statistics', params: { win_win_report_id: nextWinWinReport.win_win_report_id } }"
                    class="whitespace-nowrap text-white px-3 py-1 text-base" target="_blank">
                    <Fa class="mr-1" :icon="['fal', 'arrow-right']" /> <span class="underline">View Details</span>
                </RouterLink>
            </div>
        </div>

        <div class="text-left mt-3">
            <button class="whitespace-nowrap text-primary py-1 text-base font-medium dark:text-white"
                @click="viewHistory = true" v-if="!viewHistory">
                <Fa class="mr-1" :icon="['fal', 'arrow-right']" /> View WIN:WIN History
            </button>
            <button class="whitespace-nowrap text-primary py-1 text-base font-medium dark:text-white" @click="viewHistory = false"
                v-else>
                <Fa class="mr-1" :icon="['fal', 'arrow-left']" /> Back
            </button>
        </div>

        <div v-if="viewHistory">
            <PreviousWinWinSchedule :current_member="current_member" />
        </div>
    </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';
import { format, parseISO } from "date-fns";

//type
import type { User } from '@/types/User/User'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Position from '@/lib/Position'

// relative components
import PreviousWinWinSchedule from './PreviousWinWinSchedule.vue'

const props = defineProps({
    nextWinWinReport: {
        type: Object,
        required: true
    },
    current_member: {
        type: Object as PropType<User>,
        default: null
    }
})

const viewHistory = ref(false)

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