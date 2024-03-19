<template>
  <div>
    <div class="px-3 mt-[0.6em] mb-[0.6rem] flex items-center whitespace-nowrap"
      v-if="currentRoute == 'retrospectives.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2">Retrospectives</h6>
      </div>

      <!-- Filters -->
      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'Retrospectives.create'" v-slot="{ href, navigate }"
          :to="{ name: 'retrospectives.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem]" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div class="ml-2" v-permission="'Retrospectives.delete-all|Retrospectives.delete-own'">
          <MoreOptions />
        </div>
      </div>
    </div>
    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'retrospectives'" identifierField="retrospective_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Board Name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Facilitator
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Schedule
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Members
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Action Items
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Status
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4">
            <router-link :to="{ name: 'retrospective', params: { retrospective_id: row.retrospective_id } }">
              <div class="flex items-center">
                <img :src="retroImage(row)" class="retro-format-image" />
                <div class="ml-3 mr-auto">
                  <p class="mb-0 text-primary">{{ row.name }}</p>
                  <p v-if="row.retrospective_format" class="mb-0 text-gray-500">
                    {{ row.retrospective_format.name }}
                  </p>
                </div>
              </div>
            </router-link>
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <MemberListView :members="row.retrospective_facilitators" :moduleType="'retrospective'" />
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            <p class="whitespace-nowrap text-center" v-if="row.schedule">
              {{ useDateFormatter().formatDateTime(row.schedule.start_date + ' ' + (row.schedule.start_time || '')) }}
            </p>
            <div v-else class="text-muted">No Schedule</div>
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4">
            {{ row.retrospective_users_count }}
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4">
            {{ row.retrospective_action_items_count }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <Status :retrospective="row" :schedule="row.schedule" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center">
            <Action :retrospective="row" @removed="reload" />
          </td>
        </template>
      </Table>
      <div v-else class="grow mb-20 flex flex-col justify-center items-center">
        <p class="text-center text-lg font-semibold">No Retrospectives Available.</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { Button } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// relative components
import Filters from './components/Filters/index.vue'
import Action from './components/Action.vue'
import Status from './components/Status.vue'
import MoreOptions from './components/MoreOptions.vue'

// states
const table = ref<InstanceType<typeof Table>>()
const route = useRoute()
const router = useRouter()
const noData = ref(false)
const query = ref({
  search: null,
  status: null,
  role: null,
  order_by: null,
  order_direction: 'ASC',
  eager_loads: [
    'retrospectiveFormat',
    'retrospectiveFacilitators',
    'retrospectiveFacilitators.user',
    'retrospectiveFacilitators.user.profile',
    'authRetrospectiveUser',
    'schedule',
    'latestSession',
  ],
  eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems']
})
const currentRoute: any = computed(() => {
  return route.name
})

// functions
function reload() {
  table.value?.fetch()
}
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  retrospectiveStore().merge(data.data)
}

function retroImage(retro: any) {
  return retro.retrospective_format?.img || '/images/placeholder-image.png'
}

watch(
  query,
  () => {
    // set filter variables from $route.query
    router.replace({ query: { ...query.value } })
  },
  { immediate: false }
)
</script>

<style lang="scss" scoped>
.retro-format-image {
  width: 60px;
  height: 60px;
  border-radius: 0.35rem;
  object-fit: cover;
}

.action-options {
  .view-retrospective-btn {
    color: var(--gray-600);

    &:hover {
      color: var(--primary);
    }
  }

  .edit-retrospective-btn {
    color: var(--gray-600);

    &:hover {
      color: var(--primary);
    }
  }
}
</style>
