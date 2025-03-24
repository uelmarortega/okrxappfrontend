<template>
  <div class="flex h-full flex-col">
    <div class="bg-white dark:bg-black-900">
      <div class="panel-nav border-b flex px-2 dark:border-b-gray-800">
        <p v-for="(tab, index) in reportTabs" :key="index"
          :class="{ 'text-primary dark:text-white': tab.value === getActiveTab }" v-permission="tab.permission"
          class="cursor-pointer employment-tab mb-0 px-4 py-[0.96rem] dark:text-black-400" @click="showTab(tab.value)">
          {{ tab.label }}
        </p>
      </div>
    </div>

    <div class="grow relative">
      <CustomScrollbar class="!absolute h-full w-full pb-4 px-4 border-gray-300">
        <div v-permission="getActivePermission">
          <RouterView />
        </div>
      </CustomScrollbar>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import usePermission from '@/composables/usePermission'

// stores
import { userStore } from '@/stores/user';

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'

const route = useRoute()
const router = useRouter()

const reportTabs = ref([
  { label: 'Huddles', value: 'huddle', permission: 'Reports.view-huddle-reports' },
  { label: '1:1 Meetings', value: 'one_on_one', permission: 'Reports.view-1on1-reports' },
  { label: 'WIN:WIN Agreements', value: 'win_win', permission: 'Reports.view-win:win-reports' },
  { label: 'Retrospectives', value: 'retrospective', permission: 'Reports.view-retrospective-reports' },
  { label: 'Scoreboard Activities', value: 'scoreboard_activity', permission: 'Reports.view-scoreboard-activity-reports' }
])

const showTab = (value: any) => {
  router.push({ name: `reporting.${value}` })
}

const getActiveTab: any = computed(() => {
  let _activeTab = route.fullPath.split('/').pop()

  return _activeTab
})

const getActivePermission = computed(() => {
  const tab = reportTabs.value.find(tab => tab.value === getActiveTab.value)
  return tab ? tab.permission : ''
})

// this code is for redirection for first active permission as default
const getFirstPermissions = computed(() => {
  if (usePermission().hasPermission('Reports.view-huddle-reports')) {
    return reportTabs.value[0].value
  } else if (usePermission().hasPermission('Reports.view-1on1-reports')) {
    return reportTabs.value[1].value
  } else if (usePermission().hasPermission('Reports.view-win:win-reports')) {
    return reportTabs.value[2].value
  } else if (usePermission().hasPermission('Reports.view-retrospective-reports')) {
    return reportTabs.value[3].value
  } else if (usePermission().hasPermission('Reports.view-scoreboard-activity-reports')) {
    return reportTabs.value[4].value
  }
  return
})


function fetchUser() {
  userStore().get({
    params: {
      eager_loads: [
        'profile',
        'currentOrganizationUser',
      ],
    }
  })
}

onMounted(() => {
  fetchUser()

  setTimeout(() => {
    router.push({ name: `reporting.${getFirstPermissions.value}` })
  })
});
</script>

<style lang="scss" scoped>
.panel-nav {
  .nav-item {
    color: inherit;
    padding-top: 16.5px;
    padding-bottom: 18px;

    &.router-link-active {
      border-b: 3px solid #1560f6;
      color: #1560f6;
    }
  }
}
</style>
