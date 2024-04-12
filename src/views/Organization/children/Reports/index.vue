<template>
  <div class="flex h-full flex-col">
    <div class="bg-white">
      <div class="panel-nav border-b flex px-2 ml-1">
        <p v-for="(tab, index) in reportTabs" :key="index" :class="{ 'text-primary': tab.value === getActiveTab }"
          class="cursor-pointer employment-tab mb-0 px-4 py-4" @click="showTab(tab.value)">
          {{ tab.label }}
        </p>
      </div>
    </div>

    <div class="grow relative">
      <CustomScrollbar class="!absolute h-full w-full pb-4 px-4 border-gray-300">
        <RouterView />
      </CustomScrollbar>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// stores
import { userStore } from '@/stores/user';

// common components
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'

const route = useRoute()
const router = useRouter()

const reportTabs = ref([
  { label: 'Huddles', value: 'huddle' },
  { label: '1:1 Meetings', value: 'one_on_one' },
  { label: 'WIN:WIN Agreements', value: 'win_win' },
  { label: 'Retrospectives', value: 'retrospective' }
])

const showTab = (value: any) => {
  router.push({ name: `reporting.${value}` })
}

const getActiveTab: any = computed(() => {
  let _activeTab = route.fullPath.split('/').pop()

  return _activeTab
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
