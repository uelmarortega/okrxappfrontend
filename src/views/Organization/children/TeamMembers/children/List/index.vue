<template>
  <div class="p-3 pt-0">
    <Table
      v-if="!noData"
      ref=""
      :query="query"
      :ajaxUrl="'users'"
      identifierField="user_id"
      @initialLoaded="handleWhenLoaded"
      @loaded="mergeLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Name</th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Position</th>
          <th
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base whitespace-nowrap"
            style="width: 350px"
          >
            Number of Huddles
          </th>
          <th
            style="width: 350px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Overall Attendance Rate
          </th>
          <th
            style="width: 350px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Total Active Tasks
          </th>
          <th
            style="width: 200px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Status
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="flex border-r text-base py-2 px-4">
          <router-link :to="{ name: 'member', params: { member_id: row.user_id } }">
            <UserProfile :user="row" />
          </router-link>
          <ResendInviteBtn :user="row"/>
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <span v-if="row.profile.role">{{ row.profile.role }}</span
          ><span v-else>Unassigned</span>
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">{{ row.huddles_count }}</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">undefined</td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          {{ row.active_assigned_tasks_count }}
        </td>
        <td class="border-r border-b text-base py-2 px-12 text-center">
          <Status
            v-if="row.current_organization_user"
            :status="row.current_organization_user.status"
          />
        </td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Users Available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'

// relative components
import UserProfile from './components/Profiles/index.vue'
import ResendInviteBtn from './components/ResendInviteBtn.vue'

// store
import { userStore } from '@/stores/user'

const props = defineProps({
  filterQuery: {
    type: Object,
    required: true
  }
})

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: ['profile', 'currentOrganizationUser'],
    eager_load_counts: ['huddles', 'activeAssignedTasks'],
    ...props.filterQuery
  }
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  userStore().merge(data.data)
}
</script>
