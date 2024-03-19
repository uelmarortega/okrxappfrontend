<template>
  <div v-permission="'Team Members.view-all'" possiblyRenderUnableToAccessPage>
    <div
      class="px-3 mt-[0.6em] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'members.list'"
    >
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">Team Members</h6>
      </div>

      <!-- Filters -->
      <Filters :query="query" />

      <div v-permission="'Team Members.create'" class="ml-3">
        <div>
          <!-- @vue-ignore -->
          <AddTeamMember @reloadData="query" />
        </div>
        <!-- <RouterLink v-slot="{ href, navigate }" :to="{ name: 'members.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem]" size="xs"> + Add </Button>
        </RouterLink> -->
      </div>
    </div>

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
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Position
            </th>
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
          <td class="flex border-r border-b text-base py-2 px-4">
            <UserProfile :user="row" />
            <ResendInviteBtn :user="row" />
           
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <span v-if="row.profile.role">{{ row.profile.role }}</span
            ><span v-else>Unassigned</span>
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">{{ row.huddles_count }}</td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <RateColorLabelVue :rate="getHuddleReport(row.user_id)" />
          </td>
          <!-- <td class="border-r border-b text-base py-2 px-4 text-center">undefined</td> -->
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
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed,ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'

// relative components
import Filters from './components/Filters/index.vue'
import UserProfile from './components/Profiles/index.vue'
import ResendInviteBtn from './components/ResendInviteBtn.vue'
import AddTeamMember from './components/AddTeamMember/index.vue'
import RateColorLabelVue from './components/RateColorLabel.vue'

// store
import { userStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const noData = ref(false)
const allowSearch = ref(false)
const query = ref({
  search: null,
  status: 'all',
  eager_loads: ['profile', 'currentOrganizationUser'],
  eager_load_counts: ['huddles', 'activeAssignedTasks']
})
const currentRoute: any = computed(() => {
  return route.name
})

function handleWhenLoaded(data: any) {
  allowSearch.value = true
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  userStore().merge(data.data)
}

function getHuddleReport(id:number) {
  if(allowSearch.value){
    if(!userStore().entries.find((user: any) => user.user_id === id)?.huddle_reports){
      userStore().getHuddleReport(id)
    }
    return userStore().entries.find((user: any) => user.user_id === id)?.huddle_reports
  }
}
   



watch(
  [query, query.value],
  () => {
    // set filter variables from $route.query
    router.replace({ query: { ...query.value } })
    
    if (!allowSearch.value) {
      query.value.search = null
    }
  },
  { immediate: false },

)

</script>
