<template>
  <div>
    <Table v-if="!noData" ref="table" :query="urlQuery" :ajaxUrl="'retrospectives'" identifierField="retrospective_id"
      @initialLoaded="handleWhenLoaded">
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700" style="width: 500px">
            Board Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
            Schedule
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
            Members
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
            Action Items
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
            Status
          </th>
          <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:bg-black-700 dark:text-black-400">
            Action
          </th>
          
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <router-link :to="{ name: 'retrospective', params: { retrospective_id: row.retrospective_id } }">
            <div class="flex items-center">
              <img :src="retroImage(row)" class="retro-format-image" />
              <div class="ml-3 mr-auto">
                <p class="mb-0 text-primary dark:text-white">{{ row.name }}</p>
                <p v-if="row.retrospective_format" class="mb-0 text-gray-500 dark:text-black-400">
                  {{ row.retrospective_format.name }}
                </p>
              </div>
            </div>
          </router-link>
        </td>
        <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
          <p class="whitespace-nowrap text-center dark:text-black-400" v-if="row.schedule">
            {{ useDateFormatter().formatDate(row.schedule.start_date) }}
          </p>
        </td>
        <td class="border-r border-b text-base text-center py-2 px-4 dark:text-black-400 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ row.retrospective_users_count }}
        </td>
        <td class="border-r border-b text-base text-center py-2 px-4 dark:text-black-400 dark:border-b-gray-700 dark:border-r-gray-700">
          {{ row.retrospective_action_items_count }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <p class="whitespace-nowrap text-center" v-if="row.schedule">
            <Status :retrospective="row" />
          </p>
        </td>

        <td class=" border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
          <router-link :to="{ name: 'retrospective', params: { retrospective_id: row.retrospective_id } }">
            <Fa v-tippy="'View Details'" class="text-primary dark:text-black-400 dark:hover:text-white" :icon="['fal', 'arrow-up-right-from-square']" />
          </router-link>
        </td>
      </template>
    </Table>
    <div v-else class="grow mt-10 flex flex-col justify-center items-center">
      <p class="text-center text-md font-semibold">No Retropective's Available.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import Status from '@/views/Organization/children/Retrospectives/children/List/components/Status.vue'


const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  },
  query: {
    type: Object,
    default: () => ({})
  },
  status: {
    type: String,
  }
})

const noData = ref(false)
const urlQuery = computed(() => {
  return {
    ...props.query,
    status: props.status == 'all' ? [] : props.status,
    search: null,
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
    eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems'],
  }
})

// methods
function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
  retrospectiveStore().merge(data.data)
}

function retroImage(retro: any) {
  return retro.retrospective_format?.img || '/images/placeholder-image.png'
}
</script>

<style lang="scss" scoped>
.retro-format-image {
  width: 40px;
  height: 40px;
  border-radius: 0.35rem;
  object-fit: cover;
}
</style>