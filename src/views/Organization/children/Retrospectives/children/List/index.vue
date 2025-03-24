<template>
  <div>
    <div class="px-3 my-[0.55rem] flex items-center whitespace-nowrap" v-if="currentRoute == 'retrospectives.list'">
      <div class="mr-auto flex items-center">
        <h6 class="text-gray-700 font-semibold mb-0 mr-2 dark:text-white">Retrospectives</h6>
      </div>

      <!-- Filters -->
      <Filters :query="query" />

      <div class="ml-3 flex items-center">
        <RouterLink v-permission="'Retrospectives.create'" v-slot="{ href, navigate }"
          :to="{ name: 'retrospectives.create' }">
          <Button :href="href" @click="navigate" class="rounded-md py-[0.5rem] mr-3" size="xs">
            + Add
          </Button>
        </RouterLink>
        <div v-permission="'Retrospectives.delete-all|Retrospectives.delete-own'">
          <MoreOptions />
        </div>
      </div>
    </div>
    <div class="p-3 pt-0">
      <Table v-if="!noData" ref="table" :query="query" :ajaxUrl="'retrospectives'" identifierField="retrospective_id"
        @initialLoaded="handleWhenLoaded" @loaded="mergeLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Board Name
            </th>
            <th
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Facilitator
            </th>
            <th style="width: 170px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Schedule
            </th>
            <th style="width: 170px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Members
            </th>
            <th style="width: 170px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Action Items
            </th>
            <th style="width: 170px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Status
            </th>
            <th style="width: 170px"
              class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <NameLink :retrospective="row">
              <div class="flex items-center">
                <img :src="retroImage(row)" class="retro-format-image" />
                <div class="ml-3 mr-auto">
                  <p class="mb-0 text-primary dark:text-white">{{ row.name }}</p>
                  <p v-if="row.retrospective_format" class="mb-0 text-gray-500 dark:text-black-400">
                    {{ row.retrospective_format.name }}
                  </p>
                </div>
              </div>
            </NameLink>
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <MemberListView :members="row.retrospective_facilitators" :moduleType="'retrospective'" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Schedule :retrospective="row" />
          </td>
          <td
            class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
            {{ row.retrospective_users_count }}
          </td>
          <td
            class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700 dark:text-black-400">
            {{ row.retrospective_action_items_count }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Status :retrospective="row" :schedule="row.schedule" />
          </td>
          <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Action :retrospective="row" @removed="reload" @duplicated="reload" />
          </td>
        </template>
      </Table>
      <NoRetrospective v-else />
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

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// relative components
import Filters from './components/Filters/index.vue'
import Action from './components/Action/index.vue'
import Status from './components/Status.vue'
import MoreOptions from './components/MoreOptions.vue'
import NoRetrospective from './components/NoRetrospective.vue'
import NameLink from '@/components/atomic-design/molecules/Retrospective/NameLink.vue'
import Schedule from './components/Schedule.vue'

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
    'latestChild.latestSession',
  ],
  eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems'],
  is_parent_only: 1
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
  width: 40px;
  height: 40px;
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
