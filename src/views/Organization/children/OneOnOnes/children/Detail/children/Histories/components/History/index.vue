<template>
  <div>
    <div class="flex justify-end w-full p-2">
      <ButtonGroup v-model="initialSelection" :options="selections" size="sm" class="h-[30px]" />
    </div>
    <div class="mt-3">

      <!-- @vue-ignore -->
      <Session :session="session" v-for="session in computedOneOnOneSessions" :key="session" :one-on-one="oneOnOne"
        @removed="handleRemoved" />
      <div v-if="currentPage < lastPage" class="text-center" v-tippy="'Note: Show more includes all statuses'">
        <button v-if="!busy" class="text-muted text-gray-500 underline dark:text-black-400" @click="loadMore()">{{ leftToLoad }}
          more</button>
      </div>
      <LoaderPlaceholder v-if="busy" />
      <div v-else-if="computedOneOnOneSessions.length == 0" class="text-gray-400 text-center my-5 dark:text-black-400">
        No sessions found
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
import { parseISO } from 'date-fns';


// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import { sessionStore } from '@/stores/session/session';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import Session from './components/Session/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// state
const busy = ref(false)
const currentDate = ref(new Date())
const meta = ref({})
const oneOnOneSessions = ref([])
const initialSelection = ref('all')

const selections = [
  { label: 'All', value: 'all' },
  { label: 'Conducted', value: 'conducted' },
  { label: 'Missed', value: 'missed' },
]

// computed
const computedOneOnOneSessions = computed(() => {
  let filteredSessions = [...oneOnOneSessions.value];

  // Filter sessions based on the active selection
  if (initialSelection.value === 'conducted') {
    // @ts-ignore
    filteredSessions = filteredSessions.filter(session => session.status === 'completed');
  } else if (initialSelection.value === 'missed') {
    // @ts-ignore
    filteredSessions = filteredSessions.filter(session => session.status === 'missed');
  } else {
    // @ts-ignore
    filteredSessions;
  }
  // @ts-ignore
  return filteredSessions.sort((a, b) => parseISO(b.session_date).getTime() - parseISO(a.session_date).getTime());
});

// methods
function fetch(page = 1) {
  busy.value = true
  sessionStore().get({
    params: {
      page: page,
      sessionable_id: props.oneOnOne.one_on_one_id,
      sessionable_type: 'one_on_one',
      eager_loads: ['attendances.user.profile', 'timers'],
      order_by: 'session_date',
      order_direction: 'desc',
    }
  }).then((data => {
    busy.value = false
    meta.value = data.meta

    const now = new Date();
    // Filter out 'pending' sessions where the date is greater than the current date
    // ts-ignore
    const filteredSessions = data.data.filter((session: any) => !(session.status === 'pending' && parseISO(session.session_date) > now));

    // @ts-ignore
    oneOnOneSessions.value = [
      ...oneOnOneSessions.value,
      ...filteredSessions
    ]
  }))
}

//@ts-ignore
const currentPage = computed(() => meta.value?.current_page)
//@ts-ignore
const lastPage = computed(() => meta.value?.last_page)
//@ts-ignore
const leftToLoad = computed(() => meta.value.total - meta.value?.to)

// functions
function loadMore() {
  fetch(currentPage.value + 1)
}
function handleRemoved() {
  oneOnOneSessions.value = []
  fetch()
}

watch(() => currentDate.value, () => {
  fetch()
}, { immediate: true })

</script>
