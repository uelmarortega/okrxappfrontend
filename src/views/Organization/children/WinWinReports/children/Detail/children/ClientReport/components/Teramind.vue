<template>
  <div class="w-full h-full bg-white rounded border flex flex-col" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3">
      <div class="font-semibold text-lg">Teramind Activity</div>
    </div>

    <div class="relative grow">
      <PerfectScrollbar class="w-full h-full p-3" :class="{ '!absolute': !isExport }">
        <div class="flex flex-col space-y-5">
          <div class="flex items-center justify-between text-center">
            <div class="relative ">
              <div class="absolute left-3 top-[20%]">
                <Fa :icon="['fal', 'calendar']" size="lg" />
              </div>
              <div>
                <div id="date-string"
                  class="flex items-center w-full text-base border rounded-md pl-[40px] pr-[10px] text-gray-900 font-semibold h-[34px]">
                  {{ dateFormatString }}
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-col xl:space-x-5 xl:flex-row">
            <StatisticOverview label='Hours Worked' subInfo='worked' :activities="activities"
              :isLoading="isLoading.activities" />
            <StatisticOverview label='Idle Time' subInfo='idle' :activities="activities"
              :isLoading="isLoading.activities" />
            <StatisticOverview label='Activity' subInfo='activity' :activities="activities"
              :isLoading="isLoading.activities" />
          </div>

          <div>
            <h3 class="text-md font-semibold mb-3">App Usage</h3>
            <div v-if="isLoading.app_usage" class="animate-pulse p-3 mx-auto flex items-center justify-center">
              <div class="mx-auto p-4">
                Initializing Applications...
              </div>
            </div>
            <div v-else>
              <h3 v-if="!app_usage.length" class="text-center">
                No Application Used
              </h3>

              <table v-else class="w-full">
                <thead>
                  <tr class="bg-gray-50 text-left border">
                    <th class="px-4 py-2 text-gray-700 text-left border-r border-l font-bold text-base">
                      App name
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">
                      Date and Time Accessed
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">Duration</th>
                    <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">Process</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="app in app_usage" :key="app.id">
                    <td class="border-r border-b text-base py-2 px-4 border-l">
                      <div class="flex items-center">
                        <div>
                          <img class="activity-icon mr-3 w-[32px]" :src="`data:image/png;base64,${app.app_icon}`" />
                        </div>
                        <div class="text-ellipsis overflow-hidden whitespace-nowrap">{{ app.app_name }}</div>
                      </div>
                    </td>
                    <td class="border-r border-b text-base py-2 px-4">
                      {{ app.datetime }}
                    </td>
                    <td class="border-r border-b text-base py-2 px-4">
                      {{ app.duration }}
                    </td>
                    <td class="border-r border-b text-base py-2 px-4">
                      {{ app.process }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="macro">
            <h3 class="text-md font-semibold mb-3">Website Activity</h3>
            <div v-if="isLoading.web_activities" class="animate-pulse p-3 mx-auto flex items-center justify-center">
              <div class="mx-auto p-4">
                Initializing Website Activities...
              </div>
            </div>
            
            <div v-else>
              <h3 v-if="!website_activities.length" class="text-center">
                No Website Used
              </h3>

              <table v-else class="w-full">
                <thead>
                  <tr class="bg-gray-50 text-left border">
                    <th class="px-4 py-2 text-gray-700 text-left border-r border-l font-bold text-base">
                      Website
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">
                      Date and Time Accessed
                    </th>
                    <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">Duration</th>
                    <th class="px-4 py-2 text-gray-700 text-left border-r font-bold text-base">URL</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="web_activity in website_activities" :key="web_activity.id">
                    <td class="border-r border-b text-base py-2 px-4 border-l">
                      <div class="flex items-center">
                        <div>
                          <img class="activity-icon mr-3 w-[32px]"
                            :src="`data:image/png;base64,${web_activity.app_icon}`" />
                        </div>
                        <div class="text-ellipsis overflow-hidden whitespace-nowrap">{{ web_activity.website }}</div>
                      </div>
                    </td>
                    <td class="border-r border-b text-base py-2 px-4">
                      {{ web_activity.datetime }}
                    </td>
                    <td class="border-r border-b text-base py-2 px-4">
                      {{ web_activity.duration }}
                    </td>
                    <td class="border-r border-b text-base py-2 px-4">
                      {{ web_activity.url }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { format } from 'date-fns';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Application } from '@/types/Teramind/Application';
import type { Website } from '@/types/Teramind/Website';

// store
import { productivityStore } from '@/stores/teramind/productivity';
import { websiteStore } from '@/stores/teramind/website';
import { applicationStore } from '@/stores/teramind/application';

// common components
import StatisticOverview from '@/components/atomic-design/organisms/Macros/Teramind/components/StatisticOverview.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

const isLoading = ref({
  activities: false,
  app_usage: false,
  web_activities: false
})
const activities = ref({})
const app_usage = ref<Application[]>([])
const website_activities = ref<Website[]>([])
const query = computed(() => {
  return {
    from: props.winWinReport.period_end_date,
    to: props.winWinReport.period_end_date,
    user_id: props.winWinReport.user_id
  }
})

const dateFormatString = computed(() => {
  return `${format(new Date(props.winWinReport.period_start_date), 'd MMMM yyyy')} - ${format(new Date(props.winWinReport.period_end_date), 'd MMMM yyyy')}`;
});

function fetchProductivity() {
  isLoading.value.activities = true
  productivityStore()
    .fetchUserProductivities({ ...query.value }).then((data: any) => {
      activities.value = data.data
    })
    .finally(() => isLoading.value.activities = false)
}

function fetchAppUsage() {
  isLoading.value.app_usage = true
  applicationStore()
    .get({
      params: {
        ...query.value,
        page: 1
      }
    })
    .then((data: any) => {
      app_usage.value = data.data.slice(0, 6)
    })
    .finally(() => isLoading.value.app_usage = false)
}

function fetchWebsiteActivities() {
  isLoading.value.web_activities = true
  websiteStore()
    .get({ params: { ...query.value, page: 1 } })
    .then((data: any) => {
      website_activities.value = data.data.slice(0, 6)
    })
    .finally(() => isLoading.value.web_activities = false)
}

onMounted(() => {
  fetchProductivity()
  fetchAppUsage()
  fetchWebsiteActivities()
})
</script>