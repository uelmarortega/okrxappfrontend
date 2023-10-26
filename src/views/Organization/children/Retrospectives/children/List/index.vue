<template>
  <div class="p-3 pt-0">
    <Table
      v-if="!noData"
      ref=""
      :query="query"
      :ajaxUrl="'retrospectives'"
      identifierField="retrospective_id"
      @initialLoaded="handleWhenLoaded"
      @loaded="mergeLoaded"
    >
      <template v-slot:header>
        <tr class="bg-gray-50 text-center th:border-r">
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Board Name
          </th>
          <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
            Facilitator
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Schedule
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Members
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Action Items
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Status
          </th>
          <th
            style="width: 170px"
            class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base"
          >
            Actions
          </th>
        </tr>
      </template>
      <template v-slot:body="row">
        <td class="border-r border-b text-base py-2 px-4">
          <div class="flex items-center">
            <img :src="retroImage(row)" class="retro-format-image" />
            <div class="ml-3 mr-auto">
              <p class="mb-0 text-primary">{{ row.name }}</p>
              <p v-if="row.retrospective_format" class="mb-0 text-gray-500">
                {{ row.retrospective_format.name }}
              </p>
            </div>
          </div>
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <MemberListView :members="row.retrospective_facilitators" :moduleType="'retrospective'" />
        </td>
        <td class="border-r border-b text-base py-2 px-4">
          <p class="whitespace-nowrap text-center" v-if="row.schedule">
            {{ useDateFormatter().formatDate(row.schedule.start_date) }}
          </p>
        </td>
        <td class="border-r border-b text-base text-center py-2 px-4">
          {{ row.retrospective_users_count }}
        </td>
        <td class="border-r border-b text-base text-center py-2 px-4">
          {{ row.retrospective_action_items_count }}
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          <p class="whitespace-nowrap text-center" v-if="row.schedule">
            <Status :status="row.schedule.status" />
          </p>
        </td>
        <td class="border-r border-b text-base py-2 px-4 text-center">
          <Action :retrospective="row" />
        </td>
      </template>
    </Table>
    <div v-else class="grow mb-20 flex flex-col justify-center items-center">
      <p class="text-center text-lg font-semibold">No Retrospectives Available.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'

// common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// relative components
import Action from './components/Action.vue'

const props = defineProps({
  filterQuery: {
    type: Object,
    required: true
  }
})

const noData = ref(false)
const query = computed(() => {
  return {
    eager_loads: [
      // 'retrospectiveUsers',
      'retrospectiveFormat',
      'retrospectiveFacilitators',
      'retrospectiveFacilitators.user',
      'retrospectiveFacilitators.user.profile',
      'authRetrospectiveUser',
      // 'retrospectiveActionItems',
      'schedule'
    ],
    eager_load_counts: ['retrospectiveUsers', 'retrospectiveActionItems'],
    ...props.filterQuery
  }
})

function handleWhenLoaded(data: any) {
  if (!data.data.length) {
    noData.value = true
  }
}

function mergeLoaded(data: any) {
  retrospectiveStore().merge(data.data)
}

function retroImage(retro: any) {
  if (retro?.retrospective_format) {
    return `/src/assets${retro.retrospective_format?.img}`
  } else {
    return '/src/assets/images/placeholder-image.png'
  }
}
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
