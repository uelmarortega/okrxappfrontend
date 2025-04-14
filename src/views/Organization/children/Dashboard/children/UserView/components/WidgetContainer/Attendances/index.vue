<template>
  <div>
    <Accordion title="Attendances">
      <div class="space-y-2 bg-white rounded dark:bg-black-700">
        <div class="w-full">
          <AttendanceModule :current_member="current_member" :attendances="attendances" :isLoading="isLoading"
            @view="filterView" class="py-4" />
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, watch } from 'vue';
import {
  format,
  startOfWeek,
  endOfWeek,
  startOfQuarter,
  endOfQuarter,
  startOfMonth,
  endOfMonth,
} from 'date-fns'

// store
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting';
import { authStore } from '@/stores/auth';
import { scheduleStore } from '@/stores/schedule/schedule';

//type
import type { User } from '@/types/User/User'

// relative components
import AttendanceModule from './components/AttendanceModule/index.vue'
import Accordion from '../../Accordion.vue'

defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})


const isLoading = ref(false)
const attendances = ref([])
const viewType = ref('all-time')

const params: any = ref({
  user_id: authStore().user?.user_id,
})


function fetch() {
  isLoading.value = true
  dashboardSettingStore().fetchUserAttendances({ ...params.value }).then((data: any) => {
    attendances.value = data.data
    isLoading.value = false
  })
}

function filterView(view: string) {
  viewType.value = view
}

onMounted(() => {
  fetch()
})


watch([
  () => viewType.value,
], ([viewValue]) => {

  let fromDate, toDate;

  switch (viewValue) {
    case 'today':
      fromDate = scheduleStore().currentDate
      toDate = scheduleStore().currentDate
      break;
    case 'week':
      fromDate = startOfWeek(scheduleStore().startOfWeek);
      toDate = endOfWeek(scheduleStore().endOfWeek);
      break;
    case 'month':
      fromDate = startOfMonth(scheduleStore().currentMonth);
      toDate = endOfMonth(scheduleStore().currentMonth);
      break;
    case 'quarter':
      fromDate = startOfQuarter(scheduleStore().startOfQuarter);
      toDate = endOfQuarter(scheduleStore().endOfQuarter);
      break;
    case 'all-time':
      if (params.value && params.value.session_date_range) {
        delete params.value.session_date_range;
        fetch();
      }
      return;
    default:
      return;
  }

  if (viewValue) {
    params.value.session_date_range = JSON.stringify({
      "from": format(fromDate, 'yyyy-MM-dd'),
      "to": format(toDate, 'yyyy-MM-dd')
    })
    fetch()
  }
}, { deep: true, immediate: true });


</script>