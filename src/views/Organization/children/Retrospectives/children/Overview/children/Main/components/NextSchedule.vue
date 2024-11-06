<template>
  <div class="mx-4 mb-5">
    <div class="text-md mb-3" v-if="nextSchedule">{{ isToday ? "Today's" : 'Next'}} Retrospective Schedule</div>

    <div class="bg-blue-600 text-white rounded py-4 px-6">
      <div class="flex">
        <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 ">
          <h1 class="font-weight-normal text-5xl">{{ reviewDay }}</h1>
          <p class="text-[16px]">{{ reviewMonthYear }}</p>
        </div>
        <div class="flex flex-col justify-center border-l px-4">
          <p class="text-md font-semibold">{{ retrospective.name }}</p>
          <p class="whitespace-nowrap" v-if="schedule">
            <TimeSchedule :time="schedule" />
          </p>
        </div>

        <div class="flex flex-col justify-center ml-auto">
          <button v-if="authRetrospectiveUser?.role === RetrospectiveUserRole.Facilitator" type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            Start Session
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
          <router-link v-else-if="isToday" :to="{ name: 'retrospective', params: { retrospective_id: retrospective.retrospective_id } }" type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            Proceed to Retrospective
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { format, isSameDay } from "date-fns";

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// enums
import Model from '@/enum/modules/Model'

// stores
import { scheduleStore } from '@/stores/schedule/schedule';
import { authStore } from '@/stores/auth';
import { timerStore } from '@/stores/timer';
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user';

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import getNextSchedule from '@/lib/Schedule/GetNextSchedule';
import RetrospectiveUserRole from '@/enum/modules/retrospective_user/RetrospectiveUserRole';

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
})

// computed
const authRetrospectiveUser = computed(() => retrospectiveUserStore().entries.find(i => i.retrospective_id === props.retrospective.retrospective_id && i.user_id === authStore().user_id))
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id === props.retrospective.retrospective_id && i.scheduleable_type === Model.Retrospective))
const reviewDay = computed(() => {
  return nextSchedule.value
    ? format(nextSchedule.value, "dd")
    : "";
});
const reviewMonthYear = computed(() => {
  return nextSchedule.value
    ? format(nextSchedule.value, "MMM yy")
    : "";
});
const nextSchedule = computed(() => schedule.value ? getNextSchedule(schedule.value) : null)
const isToday = computed(() => nextSchedule.value ? isSameDay(timerStore().date, nextSchedule.value) : false)
</script>