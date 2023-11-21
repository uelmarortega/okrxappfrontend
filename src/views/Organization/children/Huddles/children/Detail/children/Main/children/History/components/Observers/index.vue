<template>
  <div class="p-4">
    <Observer class="mb-2" v-for="observer_attendance in observerAttendances" :key="observer_attendance.session_attendance_id" :sessionAttendance="observer_attendance" />
    <div v-if="observerAttendances.length === 0" class="text-gray-500">No Observers</div>
  </div>
</template>
<script setup lang="ts">
import { computed, type PropType } from 'vue';

// types
import type { Session } from '@/types/Session/Session';

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// relative components
import Observer from './components/Observer.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// computed
const observerAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.role === 'observer' && i.session_id === props.session.session_id))
</script>