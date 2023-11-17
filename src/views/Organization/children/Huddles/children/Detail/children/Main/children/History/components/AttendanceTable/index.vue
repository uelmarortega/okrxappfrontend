<template>
  <div class="bg-white rounded hover:shadow">
    <div class="p-3">
      <div class="text-sm text-gray-500">
        Conducted at
      </div>
      <div>
        {{ useDateFormatter().formatDate(session.started_at, 'h:mm	a dd MMMM yyyy') }}
      </div>
    </div>
    <Table ref="table" :items="sessionAttendances" identifierField="session_attendance_id" class="border bg-white">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Team Member
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <Participant :sessionAttendance="row"/>
        </td>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// types
import type { Session } from '@/types/Session/Session';

// common components
import Table from '@/components/atomic-design/atoms/Table.vue'

// relative components
import Participant from './components/Participant.vue'
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// computed
const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role != 'observer'))
</script>