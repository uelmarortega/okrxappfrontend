<template>
  <div class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600">
    <ReportOutReporterInvite :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\ReportOut\\ReportOutReporter\\ReportOutReporterCreated'"/>
    <ReportOutCollaboratorInvite :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\ReportOut\\ReportOutCollaborator\\ReportOutCollaboratorCreated'"/>
 </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { formatDistance, parseISO} from 'date-fns'
//related components
import ReportOutReporterInvite from './component/ReportOutReporterInvite.vue';
import ReportOutCollaboratorInvite from './component/ReportOutCollaboratorInvite.vue';
//type
import type { Notification } from '@/types/Notification/Notification'

const props = defineProps({
  notification:{
      type: Object as PropType<Notification>,
      required:true
  }
})

const currentDate = ref('')

onMounted(async() => {
  currentDate.value =  formatDistance(parseISO(props.notification.created_at), new Date)
      setInterval(() => {
          currentDate.value =  formatDistance(parseISO(props.notification.created_at), new Date)
      }, 10000)
})
</script>