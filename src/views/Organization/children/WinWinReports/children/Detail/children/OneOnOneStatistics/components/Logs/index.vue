<template>
  <div v-if="oneOnOne">

    <div class="flex items-center justify-center">
      <ButtonGroup v-model="toggleSelected" :options="menuToggle" size="sm" class="mb-4 !w-80" />
    </div>

    <div v-if="toggleSelected == 'stat-cal'">
      <div class="content">
        <!-- @vue-ignore -->
        <Statistics class="mb-3" :oneOnOne="storedOneOnOne" />
        <!-- @vue-ignore -->
        <Calendar class="mb-3" :oneOnOne="storedOneOnOne" />
      </div>
    </div>

    <div v-else>
      <div class="content">
        <!-- @vue-ignore -->
        <MeetingLogs class="mb-3" :oneOnOne="storedOneOnOne" />
      </div>
    </div>
  </div>

  <div v-else>
    <LoaderPlaceholder />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watchEffect } from 'vue'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRoute } from 'vue-router'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import Statistics from './components/Statistics/index.vue'
import Calendar from './components/Calendar/index.vue'
import MeetingLogs from './components/Logs/index.vue'

const route = useRoute()
const oneOnOne = ref()
const toggleSelected = ref('stat-cal')
const menuToggle = computed(() => [
  { label: 'Statistics & Calendars', value: 'stat-cal' },
  { label: 'Meeting Logs', value: 'logs' },
])


const storedOneOnOne = computed<any>(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id.toString())
)

function fetchOne() {
  oneOnOneStore().find(route.params.one_on_one_id.toString(), {
    eager_loads: [
      'oneOnOneUsers.user.profile',
      'oneOnOneUsers.user.positions',
    ],
    eager_load_counts: ['completedOneOnOneSessions', 'missedOneOnOneSessions'],
  })
    .then((data: any) => {
      oneOnOne.value = data
    })
}

onMounted(() => fetchOne())

watchEffect(() => {
  if (route.params) {
    fetchOne()
  }
})

</script>