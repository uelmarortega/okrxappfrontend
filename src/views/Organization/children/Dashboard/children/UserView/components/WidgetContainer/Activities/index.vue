<template>
  <div>
    <Accordion title="Upcoming Activities">
      <div class="space-y-2 bg-white rounded dark:bg-black-700">
        <div class="w-full">
          <!-- @vue-ignore -->
          <DateActivities :current_member="current_member" class="py-4" :filter="filter" />
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onBeforeMount } from 'vue';

// stores
import { scheduleStore } from '@/stores/schedule/schedule'

//type
import type { User } from '@/types/User/User'

// relative components
import DateActivities from './components/DateActivities/index.vue'
import Accordion from '../../Accordion.vue'

defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const filter = ref({
  showHuddles: true,
  showOneOnOnes: true,
  showRetrospectives: true,
  showWinWinReports: true,
  showReportOuts: true
})

onBeforeMount(() => {
  scheduleStore().listen()
  scheduleStore().entries = []
  scheduleStore().fetch_histories = []
})
</script>