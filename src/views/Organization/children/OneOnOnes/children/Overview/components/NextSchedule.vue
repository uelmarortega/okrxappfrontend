<template>
  <div class="mx-4 mb-5">
    <div class="text-md mb-3">Next 1:1 Meeting Schedule</div>

    <div class="bg-blue-600 text-white rounded py-4 px-6">
      <div class="flex">
        <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 ">
          <h1 class="font-weight-normal text-5xl">{{ reviewDay }}</h1>
          <p class="text-[16px]">{{ reviewMonthYear }}</p>
        </div>
        <div class="flex flex-col justify-center border-l px-4">
          <p class="text-md font-semibold">{{ oneOnOne.name }}</p>
          <p class="whitespace-nowrap" v-if="oneOnOne.schedule">
            <TimeSchedule :time="oneOnOne.schedule" />
          </p>
        </div>

        <div class="flex flex-col justify-center ml-auto">
          <button v-if="authOneOnOneUser?.role === OneOnOneUserRole.Member" @click="handleCheckIn" type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            Start Check-in
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
          <router-link v-else :to="{ name: 'one_on_one.ai_powered.insights' }" type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            View Pre-Meeting Insights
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
import { format, parseISO, isSameDay } from "date-fns";
import { useRouter } from 'vue-router'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { authStore } from '@/stores/auth';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

const router = useRouter()

// computed
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.user_id === authStore().user_id))
const isToday = computed(() => {
  return props.oneOnOne?.schedule?.next_schedule
    ? isSameDay(new Date(), parseISO(props.oneOnOne.schedule.next_schedule))
    : false;
});
const reviewDay = computed(() => {
  return props.oneOnOne?.schedule?.next_schedule
    ? format(parseISO(props.oneOnOne.schedule.next_schedule), "dd")
    : "";
});
const reviewMonthYear = computed(() => {
  return props.oneOnOne?.schedule?.next_schedule
    ? format(parseISO(props.oneOnOne.schedule.next_schedule), "MMM yy")
    : "";
});

// functions
const handleCheckIn = () => {
  if (isToday.value) {
    router.push({
      name: 'one_on_one.ai_powered.check_in',
      query: {
        next_schedule: JSON.stringify(props.oneOnOne.schedule?.next_schedule) // Serialize the object
      }
    })
  } else {
    Swal.fire({
      title: 'This is not the day of the meeting',
      text: 'Do you want to proceed?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Confirm',
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        router.push({
          name: 'one_on_one.ai_powered.check_in',
          query: {
            next_schedule: JSON.stringify(props.oneOnOne.schedule?.next_schedule) // Serialize the object
          }
        })
        Swal.close()
      }
    })
  }
}
</script>