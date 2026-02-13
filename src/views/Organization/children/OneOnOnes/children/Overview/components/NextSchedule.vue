<template>
  <div class="mx-4 mb-5">
    <div class="text-md mb-3 dark:text-white" v-if="nextSchedule">{{ isToday ? "Today's" : 'Next' }} 1:1 Meeting Schedule</div>

    <div class="bg-blue-600 text-white rounded py-4 px-6">
      <div class="flex">
        <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3 ">
          <h1 class="font-weight-normal text-5xl">{{ reviewDay }}</h1>
          <p class="text-[16px]">{{ reviewMonthYear }}</p>
        </div>
        <div class="flex flex-col justify-center border-l px-4 dark:border-l-gray-600">
          <p class="text-md font-semibold">{{ oneOnOne.name }}</p>
          <p class="whitespace-nowrap" v-if="oneOnOne.schedule">
            <TimeSchedule :time="oneOnOne.schedule" />
          </p>
        </div>

        <div v-if="useSubscription().hasSubscriptionTier(Tier.Advanced)" class="flex flex-col justify-center ml-auto">
          <button v-if="authOneOnOneUser?.role === OneOnOneUserRole.Member && !currentSession" @click="handleCheckIn"
            type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            Start Check-in
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
          <button v-else-if="meetingStatus === 'completed'" @click="handlePostMeetingInsights" type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            View Post-Meeting Insights
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
          <button v-else @click="handlePreMeetingInsights" type="button"
            class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            View Pre-Meeting Insights
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
        </div>
        <div v-else class="flex flex-col justify-center ml-auto">
          <!-- view 1on1 session btn -->
          <button type="button" @click="handleViewOneOnOneSession" class="px-4 py-2 text-md font-medium text-center inline-flex items-center border bg-blue text-white hover:bg-white hover:text-primary !border-white rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300">
            View 1:1 Session
            <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { format, isSameDay } from "date-fns";
import { useRouter } from 'vue-router'
import Cookies from 'js-cookie'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import Model from '@/enum/modules/Model'

// stores
import { sessionStore } from '@/stores/session/session'
import { scheduleStore } from '@/stores/schedule/schedule';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { authStore } from '@/stores/auth';
import { timerStore } from '@/stores/timer';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

// atomic components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';
import getNextSchedule from '@/lib/Schedule/GetNextSchedule';
import useSubscription from '@/composables/utils/Subscription/useSubscription';
import Tier from '@/enum/modules/subscription/Tier';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

const router = useRouter()

// computed
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.user_id === authStore().user_id))
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id === props.oneOnOne.one_on_one_id && i.scheduleable_type === Model.OneOnOne))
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

// change oneOnOneStore().currentDate to timerStore() to always show the next or upcoming not from dynamically change date from 1:1
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.sessionable_id === props.oneOnOne.one_on_one_id && i.sessionable_type === Model.OneOnOne && i.session_date === format(timerStore().date, 'yyyy-MM-dd')
  )
)

const meetingStatus = computed(() => {
  var post_meeting_status: any

  try {
    post_meeting_status = JSON.parse(currentSession.value?.pmi_status || '{}')
  } catch (err) {
    // 
  }

  return post_meeting_status?.standard_report || currentSession.value?.pmi_status
})


const nextSchedule = computed(() => schedule.value ? getNextSchedule(schedule.value) : null)
const isToday = computed(() => nextSchedule.value ? isSameDay(timerStore().date, nextSchedule.value) : false)

// functions
const handleCheckIn = () => {

  //making sure that each check-in is based from currentDate in timerStore
  //not overriding the currentDate in 1:1 store
  oneOnOneStore().setCurrentDate(timerStore().date)

  if (isToday.value) {
    //strictly redirect to insights if generated ElSE to last steps
    if (currentSession.value?.meta?.pre_meeting_insight_status) {
      router.push({ name: 'one_on_one.ai_powered.insights' });
    } else {
      router.push({
        name: 'one_on_one.ai_powered.check_in',
        query: {
          next_schedule: nextSchedule.value ? format(nextSchedule.value, 'yyyy-MM-dd') : null // Serialize the object
        }
      })
    }
  } else {
    Swal.fire({
      title: 'This is not the day of the meeting',
      text: 'Do you want to proceed?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Confirm',
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        //strictly redirect to insights if generated ElSE to last steps
        if (currentSession.value?.meta?.pre_meeting_insight_status) {
          router.push({ name: 'one_on_one.ai_powered.insights' });
        } else {
          router.push({
            name: 'one_on_one.ai_powered.check_in',
            query: {
              next_schedule: nextSchedule.value ? format(nextSchedule.value, 'yyyy-MM-dd') : null // Serialize the object
            }
          })
        }

        Swal.close()
      }
    })
  }
}

function handlePreMeetingInsights() {

  //making sure that no old session date fetch
  //due to user casually visit the old session date
  //and navigate to overview -> select existing pre-insights generated
  //they should be redirected to currrent insights
  oneOnOneStore().setCurrentDate(timerStore().date)
  //strictly redirect to insights if generated ElSE to last steps
  setTimeout(() => {
    router.push({ name: 'one_on_one.ai_powered.insights' });
  }, 100)

}

function handlePostMeetingInsights() {

  //making sure that no old session date fetch
  //due to user casually visit the old session date
  //and navigate to overview -> select existing post-insights generated
  //they should be redirected to currrent post insights
  oneOnOneStore().setCurrentDate(timerStore().date)
  setTimeout(() => {
    Cookies.set('wrap_up_from', 'overview', { expires: 365 })
    router.push({ name: 'one_on_one.ai_powered.wrap_up' });
  }, 100)
}

function handleViewOneOnOneSession() {
  router.push({ name: 'one_on_one.main', params: { one_on_one_id: props.oneOnOne.one_on_one_id } })
}

</script>