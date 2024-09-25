<template>
  <div>
    <div v-if="form.busy" class="flex">
      <div class="mx-auto">
        <Spinner />
      </div>
    </div>
    <button v-else @click="createSession" type="button"
      class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg" :class="{
      'bg-primary text-white hover:bg-blue-800': isToday,
      'bg-gray-300 text-gray-500 cursor-not-allowed border-gray-500': !isToday
    }" v-tippy="!isToday ? 'Check-in is only available on the scheduled date' : ''">
      {{ label }}
      <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
    </button>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed } from 'vue'
import { format, parseISO, isSameDay } from "date-fns";
import { Spinner } from 'flowbite-vue'
import { useRouter, useRoute } from 'vue-router'
import Form from '@/lib/Form'


// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { sessionStore } from '@/stores/session/session'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})

// states
const form = ref(
  new Form({
    sessionable_id: null,
    sessionable_type: 'one_on_one',
    status: SessionStatus.Pending,
    session_date: null
  })
)
const router = useRouter();
const route = useRoute();

const schedule = computed(() => {
  return route.query.next_schedule ? JSON.parse(route.query.next_schedule as string) : null
})

const isToday = computed(() => {
  return schedule.value
    ? isSameDay(new Date(), parseISO(schedule.value))
    : false;
});

// methods
function createSession() {
  if (isToday.value) {
    form.value.session_date = format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
    sessionStore().post(form.value)

    //redirect to step-1 after creating session
    router.push({ query: { step: '1' } })
  }
}

onMounted(() => {
  form.value.sessionable_id = props.oneOnOne.one_on_one_id
})
</script>
